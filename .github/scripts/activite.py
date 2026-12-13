"""Activité des sites MonTirSportif : lit Google Analytics (GA4) et écrit data/activite.json.
Lancé chaque nuit par .github/workflows/activite.yml. L'accès (lecture seule) vient du
secret GitHub GA_CREDENTIALS, jamais écrit dans le dépôt."""
import json, os, re, datetime
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import AuthorizedSession

PROPRIETE = os.environ.get("GA_PROPERTY", "565356596")
JOURS = 120  # période affichée (en jours)
# Villes de centres de données : visites surtout faites par des robots, écartées du compte.
VILLES_ROBOTS = ["Ashburn", "Boardman", "Council Bluffs", "The Dalles", "Moses Lake", "Weihai", "Lanzhou"]
# Sites affichés, dans l'ordre ; d'autres adresses peuvent être rattachées à un site.
SITES = ["pistol", "prep", "sq", "rifle", "edt", "tar", "actu", "thot", "club", "handi", "guide"]
ALIAS = {"handy": "handi"}
# Sites historiques (montirsportif.fr et montirsportif.com), mesurés dans leurs propres propriétés
# Google Analytics. La propriété est retrouvée d'elle-même à partir de l'identifiant de mesure (G-…)
# par l'API Admin ; les variables GA_PROPERTY_FR / GA_PROPERTY_COM permettent de l'imposer.
# Ces lignes portent "groupe": "historique" et ne s'affichent que là où on les demande
# (attribut data-historiques, pour l'instant seulement sur la page À propos du guide).
HISTORIQUES = [
    {"site": "mtsfr", "adresse": "https://www.montirsportif.fr/", "mesure": "G-BDJG4Y29HM",
     "env": "GA_PROPERTY_FR", "domaine": "montirsportif.fr"},
    {"site": "mtscom", "adresse": "https://www.montirsportif.com/", "mesure": "G-PMY2GKDRB4",
     "env": "GA_PROPERTY_COM", "domaine": "montirsportif.com"},
]

brut = os.environ.get("GA_CREDENTIALS", "")
# Tolère les erreurs de copier-coller : bloc ``` autour, guillemets typographiques, espaces.
txt = brut.strip().lstrip("\ufeff")
txt = re.sub(r"^```[a-zA-Z]*\s*|\s*```$", "", txt).strip()
txt = txt.replace("\u201c", '"').replace("\u201d", '"').replace("\u00ab", '"').replace("\u00bb", '"')
try:
    info = json.loads(txt)
except ValueError:
    # Diagnostic sans rien révéler : longueur et nature du premier caractère.
    c = txt[:1]
    nature = "vide" if not c else ("accolade" if c == "{" else ("lettre" if c.isalpha() else repr(c) if not c.isalnum() else "chiffre"))
    raise SystemExit(f"GA_CREDENTIALS n'est pas un JSON valide (longueur {len(txt)}, premier caractère : {nature}).")
manque = [k for k in ("client_id", "client_secret", "refresh_token") if not info.get(k)]
if manque:
    raise SystemExit("GA_CREDENTIALS : champ(s) manquant(s) : " + ", ".join(manque))
cred = Credentials.from_authorized_user_info(info, scopes=["https://www.googleapis.com/auth/analytics.readonly"])
s = AuthorizedSession(cred)
corps = {
    "dateRanges": [{"startDate": f"{JOURS}daysAgo", "endDate": "yesterday", "name": "cur"},
                   {"startDate": f"{2*JOURS}daysAgo", "endDate": f"{JOURS+1}daysAgo", "name": "prev"}],
    "dimensions": [{"name": "hostName"}],
    "metrics": [{"name": "activeUsers"}, {"name": "screenPageViews"}],
    "dimensionFilter": {"notExpression": {"filter": {"fieldName": "city",
                        "inListFilter": {"values": VILLES_ROBOTS}}}},
    "limit": 1000,
}
r = s.post(f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPRIETE}:runReport", json=corps, timeout=60)
r.raise_for_status()
data = {k: {"visiteurs": 0, "vues": 0, "visiteurs_prec": 0, "vues_prec": 0} for k in SITES}
for ligne in r.json().get("rows", []):
    hote, periode = (d["value"] for d in ligne["dimensionValues"])
    nom = hote.split(".")[0].lower()
    nom = ALIAS.get(nom, nom)
    if nom not in data or not hote.endswith("montirsportif.com"):
        continue
    u, v = (int(m["value"]) for m in ligne["metricValues"])
    suf = "" if periode == "cur" else "_prec"
    data[nom]["visiteurs" + suf] += u  # alias additionnés : approximation négligeable
    data[nom]["vues" + suf] += v
# Pages vues par langue : la langue se lit au début de l'adresse (/en/, /de/…) ; sinon français.
LANGUES = ["fr", "en", "de", "es", "it", "pt"]
for k in data:
    data[k]["langues"] = {l: 0 for l in LANGUES}
corps2 = {
    "dateRanges": [{"startDate": f"{JOURS}daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "hostName"}, {"name": "pagePath"}],
    "metrics": [{"name": "screenPageViews"}],
    "dimensionFilter": corps["dimensionFilter"],
    "limit": 100000,
}
r2 = s.post(f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPRIETE}:runReport", json=corps2, timeout=120)
r2.raise_for_status()
for ligne in r2.json().get("rows", []):
    hote, chemin = (d["value"] for d in ligne["dimensionValues"])
    nom = ALIAS.get(hote.split(".")[0].lower(), hote.split(".")[0].lower())
    if nom not in data or not hote.endswith("montirsportif.com"):
        continue
    seg = chemin.strip("/").split("/")[0].lower()
    langue = seg if seg in LANGUES[1:] else "fr"
    data[nom]["langues"][langue] += int(ligne["metricValues"][0]["value"])



def langue_de(chemin):
    seg = chemin.strip("/").split("/")[0].lower()
    return seg if seg in LANGUES[1:] else "fr"


def mesurer(prop, garder):
    """Visiteurs, pages vues (période et période précédente) et vues par langue d'une propriété,
    en ne gardant que les noms d'hôte acceptés par garder(hote)."""
    d = {"visiteurs": 0, "vues": 0, "visiteurs_prec": 0, "vues_prec": 0, "langues": {l: 0 for l in LANGUES}}
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{prop}:runReport"
    ra = s.post(url, json=corps, timeout=60)
    ra.raise_for_status()
    for ligne in ra.json().get("rows", []):
        hote, periode = (x["value"] for x in ligne["dimensionValues"])
        if not garder(hote.lower()):
            continue
        u, v = (int(m["value"]) for m in ligne["metricValues"])
        suf = "" if periode == "cur" else "_prec"
        d["visiteurs" + suf] += u
        d["vues" + suf] += v
    rb = s.post(url, json=corps2, timeout=120)
    rb.raise_for_status()
    for ligne in rb.json().get("rows", []):
        hote, chemin = (x["value"] for x in ligne["dimensionValues"])
        if garder(hote.lower()):
            d["langues"][langue_de(chemin)] += int(ligne["metricValues"][0]["value"])
    return d


def proprietes_par_mesure():
    """Identifiant de mesure (G-…) -> numéro de propriété, pour toutes les propriétés accessibles."""
    trouve, jeton = {}, None
    while True:
        params = {"pageSize": 200}
        if jeton:
            params["pageToken"] = jeton
        r = s.get("https://analyticsadmin.googleapis.com/v1beta/accountSummaries", params=params, timeout=60)
        r.raise_for_status()
        j = r.json()
        for compte in j.get("accountSummaries", []):
            print(f"Compte Analytics visible : {compte.get('displayName', '?')} "
                  f"({len(compte.get('propertySummaries', []))} propriété(s))")
            for p in compte.get("propertySummaries", []):
                pid = p["property"].split("/")[-1]
                rf = s.get(f"https://analyticsadmin.googleapis.com/v1beta/properties/{pid}/dataStreams",
                           params={"pageSize": 200}, timeout=60)
                if not rf.ok:
                    continue
                for flux in rf.json().get("dataStreams", []):
                    m = (flux.get("webStreamData") or {}).get("measurementId")
                    if m:
                        trouve[m] = pid
        jeton = j.get("nextPageToken")
        if not jeton:
            return trouve


# Diagnostic : adresse du compte Google de GA_CREDENTIALS, masquée en partie (journaux publics).
try:
    ti = s.get("https://oauth2.googleapis.com/tokeninfo", params={"access_token": cred.token}, timeout=30).json()
    mel = ti.get("email", "")
    if mel:
        nom, _, dom = mel.partition("@")
        print(f"Compte Google utilisé : {nom[:3]}{'*' * max(1, len(nom) - 3)}@{dom}")
    else:
        print("Compte Google utilisé : adresse non communiquée (droit « email » absent du jeton).")
except Exception as e:
    print(f"Compte Google utilisé : inconnu ({e}).")

historiques, mesures = [], None
for h in HISTORIQUES:
    prop = os.environ.get(h["env"], "").strip()
    if not prop:
        if mesures is None:
            try:
                mesures = proprietes_par_mesure()
            except Exception as e:  # API Admin non activée ou accès refusé : on continue sans
                print(f"Sites historiques : API Admin indisponible ({e}).")
                mesures = {}
        prop = mesures.get(h["mesure"], "")
    if not prop:
        print(f"{h['adresse']} : propriété Google Analytics introuvable pour {h['mesure']} ; "
              f"renseigner la variable {h['env']} du dépôt (numéro de propriété).")
        continue
    noms = (h["domaine"], "www." + h["domaine"])
    # Propriété propre au site : tout compte ; propriété partagée : seulement ses noms d'hôte.
    garder = (lambda hote, noms=noms: hote in noms) if prop == PROPRIETE else (lambda hote: True)
    try:
        historiques.append(dict(site=h["site"], adresse=h["adresse"], groupe="historique", **mesurer(prop, garder)))
        print(f"{h['adresse']} : propriété {prop}.")
    except Exception as e:
        print(f"{h['adresse']} : lecture de la propriété {prop} impossible ({e}).")

sortie = {
    "maj": datetime.date.today().isoformat(),
    "jours": JOURS,
    "sites": [dict(site=k, adresse=f"https://{k}.montirsportif.com/", **data[k]) for k in SITES] + historiques,
}
with open("data/activite.json", "w", encoding="utf-8") as f:
    json.dump(sortie, f, ensure_ascii=False, indent=1)
print(json.dumps(sortie, ensure_ascii=False))
