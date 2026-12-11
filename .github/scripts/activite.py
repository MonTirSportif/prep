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

sortie = {
    "maj": datetime.date.today().isoformat(),
    "jours": JOURS,
    "sites": [dict(site=k, adresse=f"https://{k}.montirsportif.com/", **data[k]) for k in SITES],
}
with open("data/activite.json", "w", encoding="utf-8") as f:
    json.dump(sortie, f, ensure_ascii=False, indent=1)
print(json.dumps(sortie, ensure_ascii=False))
