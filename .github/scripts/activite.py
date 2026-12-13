"""Activité des sites MonTirSportif : lit Google Analytics (GA4) et écrit data/activite.json.
Lancé chaque nuit par .github/workflows/activite.yml. L'accès (lecture seule) vient du
secret GitHub GA_CREDENTIALS, jamais écrit dans le dépôt.

Pour chaque site : visiteurs et pages vues sur 30, 120 et 365 jours (avec la période précédente
de même durée), pages vues par langue, les 10 pages les plus lues, et les pages vues des
12 derniers mois complets. Les champs « à plat » (visiteurs, vues, langues…) restent ceux des
120 jours, pour les pages qui utilisent encore l'ancien affichage."""
import json, os, re, datetime
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import AuthorizedSession

PROPRIETE = os.environ.get("GA_PROPERTY", "565356596")
PERIODES = [30, 120, 365]  # périodes proposées (en jours)
DEFAUT = 120               # période des champs « à plat »
TOP = 10                   # pages les plus lues gardées par site et par période
# Villes de centres de données : visites surtout faites par des robots, écartées du compte.
VILLES_ROBOTS = ["Ashburn", "Boardman", "Council Bluffs", "The Dalles", "Moses Lake", "Weihai", "Lanzhou"]
# Sites affichés, dans l'ordre ; d'autres adresses peuvent être rattachées à un site.
SITES = ["pistol", "prep", "sq", "rifle", "edt", "tar", "actu", "thot", "club", "handi", "guide"]
ALIAS = {"handy": "handi"}
# Sites historiques (montirsportif.fr, montirsportif.com, entrainement.montirsportif.fr), mesurés dans
# leurs propres propriétés Google Analytics. La propriété est retrouvée d'elle-même à partir de
# l'identifiant de mesure (G-…) par l'API Admin ; les variables GA_PROPERTY_FR / _COM / _ENTR
# permettent de l'imposer. Ces lignes portent "groupe": "historique" et ne s'affichent que là où
# on les demande (attribut data-historiques, pour l'instant seulement sur la page À propos du guide).
HISTORIQUES = [
    {"site": "mtsfr", "adresse": "https://www.montirsportif.fr/", "mesure": "G-BDJG4Y29HM",
     "env": "GA_PROPERTY_FR", "domaine": "montirsportif.fr"},
    {"site": "mtscom", "adresse": "https://www.montirsportif.com/", "mesure": "G-PMY2GKDRB4",
     "env": "GA_PROPERTY_COM", "domaine": "montirsportif.com"},
    {"site": "mtsentr", "adresse": "https://entrainement.montirsportif.fr/", "mesure": "G-XR74FZ87YC",
     "env": "GA_PROPERTY_ENTR", "domaine": "entrainement.montirsportif.fr"},
]
LANGUES = ["fr", "en", "de", "es", "it", "pt"]

brut = os.environ.get("GA_CREDENTIALS", "")
# Tolère les erreurs de copier-coller : bloc ``` autour, guillemets typographiques, espaces.
txt = brut.strip().lstrip("﻿")
txt = re.sub(r"^```[a-zA-Z]*\s*|\s*```$", "", txt).strip()
txt = txt.replace("“", '"').replace("”", '"').replace("«", '"').replace("»", '"')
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

FILTRE = {"notExpression": {"filter": {"fieldName": "city", "inListFilter": {"values": VILLES_ROBOTS}}}}
aujourdhui = datetime.date.today()
# 12 derniers mois complets : du 1er du mois il y a 12 mois à la fin du mois dernier.
fin_mois = aujourdhui.replace(day=1) - datetime.timedelta(days=1)
debut_mois = fin_mois.replace(day=1)
for _ in range(11):
    debut_mois = (debut_mois - datetime.timedelta(days=1)).replace(day=1)
MOIS = []
d = debut_mois
while d <= fin_mois:
    MOIS.append(d.strftime("%Y%m"))
    d = (d.replace(day=28) + datetime.timedelta(days=4)).replace(day=1)


def rapport(prop, corps):
    corps = dict(corps, dimensionFilter=FILTRE)
    r = s.post(f"https://analyticsdata.googleapis.com/v1beta/properties/{prop}:runReport", json=corps, timeout=180)
    r.raise_for_status()
    return r.json().get("rows", [])


def plage(nom, debut, fin):
    return {"startDate": debut, "endDate": fin, "name": nom}


def langue_de(chemin):
    seg = chemin.strip("/").split("/")[0].lower()
    return seg if seg in LANGUES[1:] else "fr"


def vide():
    return {"periodes": {str(p): {"visiteurs": 0, "vues": 0, "visiteurs_prec": 0, "vues_prec": 0,
                                  "langues": {l: 0 for l in LANGUES}, "pages": {}} for p in PERIODES},
            "mois": {m: 0 for m in MOIS}}


def releve(prop, site_de):
    """Relève une propriété ; site_de(hote) donne la clé du site d'un nom d'hôte, ou None pour l'écarter."""
    res = {}

    def cle(hote):
        k = site_de(hote.lower())
        if k and k not in res:
            res[k] = vide()
        return k

    # 1) Visiteurs et pages vues, période et période précédente (4 plages au plus par requête).
    plages = []
    for p in PERIODES:
        plages += [plage(f"c{p}", f"{p}daysAgo", "yesterday"), plage(f"p{p}", f"{2 * p}daysAgo", f"{p + 1}daysAgo")]
    for i in range(0, len(plages), 4):
        lignes = rapport(prop, {"dateRanges": plages[i:i + 4], "dimensions": [{"name": "hostName"}],
                                "metrics": [{"name": "activeUsers"}, {"name": "screenPageViews"}], "limit": 10000})
        for ligne in lignes:
            hote, nom = (x["value"] for x in ligne["dimensionValues"])
            k = cle(hote)
            if not k:
                continue
            u, v = (int(m["value"]) for m in ligne["metricValues"])
            per = res[k]["periodes"][nom[1:]]
            suf = "" if nom[0] == "c" else "_prec"
            per["visiteurs" + suf] += u  # alias additionnés : approximation négligeable
            per["vues" + suf] += v
    # 2) Pages : vues par langue (début de l'adresse : /en/, /de/… ; sinon français) et pages les plus lues.
    lignes = rapport(prop, {"dateRanges": [plage(f"c{p}", f"{p}daysAgo", "yesterday") for p in PERIODES],
                            "dimensions": [{"name": "hostName"}, {"name": "pagePath"}, {"name": "pageTitle"}],
                            "metrics": [{"name": "screenPageViews"}], "limit": 250000})
    for ligne in lignes:
        hote, chemin, titre, nom = (x["value"] for x in ligne["dimensionValues"])
        k = cle(hote)
        if not k:
            continue
        v = int(ligne["metricValues"][0]["value"])
        per = res[k]["periodes"][nom[1:]]
        per["langues"][langue_de(chemin)] += v
        pg = per["pages"].setdefault((hote.lower(), chemin), {"v": 0, "titres": {}})
        pg["v"] += v
        pg["titres"][titre] = pg["titres"].get(titre, 0) + v
    # 3) Pages vues par mois sur les 12 derniers mois complets.
    lignes = rapport(prop, {"dateRanges": [plage("m", debut_mois.isoformat(), fin_mois.isoformat())],
                            "dimensions": [{"name": "hostName"}, {"name": "yearMonth"}],
                            "metrics": [{"name": "screenPageViews"}], "limit": 10000})
    for ligne in lignes:
        vals = [x["value"] for x in ligne["dimensionValues"]]
        hote, mois = vals[0], vals[1]
        k = cle(hote)
        if k and mois in res[k]["mois"]:
            res[k]["mois"][mois] += int(ligne["metricValues"][0]["value"])
    return res


def finir(cle_site, adresse, r, groupe=None):
    """Met en forme un site pour le JSON (champs à plat de la période par défaut + détail par période)."""
    r = r or vide()
    periodes = {}
    for p, per in r["periodes"].items():
        pages = sorted(per.pop("pages").items(), key=lambda kv: -kv[1]["v"])[:TOP]
        per["top"] = [{"h": h, "p": ch, "t": max(pg["titres"], key=pg["titres"].get).strip(), "v": pg["v"]}
                      for (h, ch), pg in pages]
        periodes[p] = per
    base = periodes[str(DEFAUT)]
    sortie = dict(site=cle_site, adresse=adresse)
    if groupe:
        sortie["groupe"] = groupe
    sortie.update({k: base[k] for k in ("visiteurs", "vues", "visiteurs_prec", "vues_prec", "langues")})
    sortie["periodes"] = periodes
    sortie["mois"] = [r["mois"][m] for m in MOIS]
    return sortie


def site_principal(hote):
    nom = ALIAS.get(hote.split(".")[0], hote.split(".")[0])
    return nom if nom in SITES and hote.endswith("montirsportif.com") else None


principal = releve(PROPRIETE, site_principal)
sites = [finir(k, f"https://{k}.montirsportif.com/", principal.get(k)) for k in SITES]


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


mesures = None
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
    if prop == PROPRIETE:
        site_de = lambda hote, noms=noms, k=h["site"]: k if hote in noms else None
    else:
        site_de = lambda hote, k=h["site"]: k
    try:
        sites.append(finir(h["site"], h["adresse"], releve(prop, site_de).get(h["site"]), "historique"))
        print(f"{h['adresse']} : propriété {prop}.")
    except Exception as e:
        print(f"{h['adresse']} : lecture de la propriété {prop} impossible ({e}).")

sortie = {
    "maj": aujourdhui.isoformat(),
    "jours": DEFAUT,
    "periodes": PERIODES,
    "mois": [f"{m[:4]}-{m[4:]}" for m in MOIS],
    "sites": sites,
}
with open("data/activite.json", "w", encoding="utf-8") as f:
    json.dump(sortie, f, ensure_ascii=False, indent=1)
print(f"{len(sites)} sites écrits ; mois {sortie['mois'][0]} → {sortie['mois'][-1]}.")
