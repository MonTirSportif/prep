"""Activité des sites MonTirSportif : lit Google Analytics (GA4) et écrit data/activite.json.
Lancé chaque nuit par .github/workflows/activite.yml. La clé du compte de service est
dans le secret GitHub GA_SA_KEY ; elle n'est jamais écrite dans le dépôt."""
import json, os, datetime
from google.oauth2 import service_account
from google.auth.transport.requests import AuthorizedSession

PROPRIETE = os.environ.get("GA_PROPERTY", "565356596")
# Villes de centres de données : visites surtout faites par des robots, écartées du compte.
VILLES_ROBOTS = ["Ashburn", "Boardman", "Council Bluffs", "The Dalles", "Moses Lake", "Weihai", "Lanzhou"]
# Sites affichés, dans l'ordre ; d'autres adresses peuvent être rattachées à un site.
SITES = ["pistol", "prep", "sq", "rifle", "edt", "tar", "actu", "thot", "club", "handi"]
ALIAS = {"handy": "handi"}

cles = json.loads(os.environ["GA_SA_KEY"])
cred = service_account.Credentials.from_service_account_info(
    cles, scopes=["https://www.googleapis.com/auth/analytics.readonly"])
s = AuthorizedSession(cred)
corps = {
    "dateRanges": [{"startDate": "30daysAgo", "endDate": "yesterday", "name": "cur"},
                   {"startDate": "60daysAgo", "endDate": "31daysAgo", "name": "prev"}],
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
sortie = {
    "maj": datetime.date.today().isoformat(),
    "jours": 30,
    "sites": [dict(site=k, adresse=f"https://{k}.montirsportif.com/", **data[k]) for k in SITES],
}
with open("data/activite.json", "w", encoding="utf-8") as f:
    json.dump(sortie, f, ensure_ascii=False, indent=1)
print(json.dumps(sortie, ensure_ascii=False))
