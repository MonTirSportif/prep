"""Activité des sites MonTirSportif : lit Google Analytics (GA4) et écrit data/activite.json.
Lancé chaque nuit par .github/workflows/activite.yml. L'accès (lecture seule) vient du
secret GitHub GA_CREDENTIALS, jamais écrit dans le dépôt.

Pour chaque site : visiteurs et pages vues sur 7, 30, 120 et 365 jours (avec la période précédente
de même durée), pages vues par langue et les pages vues des
12 derniers mois complets. Les champs « à plat » (visiteurs, vues, langues…) restent ceux des
120 jours, pour les pages qui utilisent encore l'ancien affichage."""
import json, os, re, datetime
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import AuthorizedSession

PROPRIETE = os.environ.get("GA_PROPERTY", "565356596")
PERIODES = [7, 30, 120, 365]  # périodes relevées (en jours) ; 4 au plus, limite de Google Analytics par requête
DEFAUT = 120               # période des champs « à plat »
# Villes de centres de données : visites surtout faites par des robots, écartées du compte.
VILLES_ROBOTS = ["Ashburn", "Boardman", "Council Bluffs", "The Dalles", "Moses Lake", "Weihai", "Lanzhou"]
# Pays écartés aussi (décision du 24 décembre 2026) : visites presque toutes faites par des robots.
PAYS_ROBOTS = ["CN", "SG"]
# Sites affichés, dans l'ordre ; d'autres adresses peuvent être rattachées à un site.
SITES = ["pistol", "prep", "sq", "rifle", "edt", "tar", "actu", "thot", "club", "handi", "juge", "qcm", "secu", "iau", "mlaic", "prov", "tsa", "guide"]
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

FILTRE = {"notExpression": {"orGroup": {"expressions": [
    {"filter": {"fieldName": "city", "inListFilter": {"values": VILLES_ROBOTS}}},
    {"filter": {"fieldName": "countryId", "inListFilter": {"values": PAYS_ROBOTS}}}]}}}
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
                                  "langues": {l: 0 for l in LANGUES}} for p in PERIODES},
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
    # 2) Pages vues par langue (début de l'adresse : /en/, /de/… ; sinon français).
    lignes = rapport(prop, {"dateRanges": [plage(f"c{p}", f"{p}daysAgo", "yesterday") for p in PERIODES],
                            "dimensions": [{"name": "hostName"}, {"name": "pagePath"}],
                            "metrics": [{"name": "screenPageViews"}], "limit": 250000})
    for ligne in lignes:
        hote, chemin, nom = (x["value"] for x in ligne["dimensionValues"])
        k = cle(hote)
        if not k:
            continue
        v = int(ligne["metricValues"][0]["value"])
        per = res[k]["periodes"][nom[1:]]
        per["langues"][langue_de(chemin)] += v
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
    periodes = r["periodes"]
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


PROPS_HIST = []  # propriétés historiques lues avec succès : (site, propriété, noms d'hôte)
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
        PROPS_HIST.append((h["site"], prop, noms))
    except Exception as e:
        print(f"{h['adresse']} : lecture de la propriété {prop} impossible ({e}).")

sortie = {
    "maj": aujourdhui.isoformat(),
    "jours": DEFAUT,
    "periodes": [p for p in PERIODES if p != 7],  # liste lue par l'ancien affichage (js/activite.js), qui ne connaît pas les 7 jours
    "mois": [f"{m[:4]}-{m[4:]}" for m in MOIS],
    "sites": sites,
}
with open("data/activite.json", "w", encoding="utf-8") as f:
    json.dump(sortie, f, ensure_ascii=False, indent=1)
print(f"{len(sites)} sites écrits ; mois {sortie['mois'][0]} → {sortie['mois'][-1]}.")


# ---------- QCM : questions justes, fausses ou sans réponse (événements anonymes du site qcm) ----------
# js/qcm.js du site qcm envoie, au premier calcul du score de chaque visite, un événement par question
# (qcm_fftir_q04_faux, …_juste, …_vide) et un pour le résultat (qcm_fftir_reussi / _echec).
# On compte ces événements sur 30 jours et 12 mois, et on écrit data/qcm.json. Une erreur ici
# n'empêche jamais l'écriture de data/activite.json (déjà faite au-dessus).
try:
    qcm = {"maj": aujourdhui.isoformat(), "periodes": {}}
    for jours in (30, 365):
        debut = (aujourdhui - datetime.timedelta(days=jours)).isoformat()
        corps = {"dateRanges": [{"startDate": debut, "endDate": "yesterday"}],
                 "dimensions": [{"name": "eventName"}], "metrics": [{"name": "eventCount"}],
                 "dimensionFilter": {"andGroup": {"expressions": [FILTRE, {"filter": {"fieldName": "eventName",
                     "stringFilter": {"matchType": "BEGINS_WITH", "value": "qcm_"}}}]}}, "limit": 1000}
        r = s.post(f"https://analyticsdata.googleapis.com/v1beta/properties/{PROPRIETE}:runReport", json=corps, timeout=180)
        r.raise_for_status()
        per = {}
        for row in r.json().get("rows", []):
            nom = row["dimensionValues"][0]["value"]; n = int(row["metricValues"][0]["value"])
            m = re.fullmatch(r"qcm_([a-z0-9]+)_(?:q(\d+)_(juste|faux|vide)|(reussi|echec))", nom)
            if not m: continue
            q = per.setdefault(m.group(1), {"questions": {}, "reussi": 0, "echec": 0})
            if m.group(2):
                q["questions"].setdefault(str(int(m.group(2))), {"juste": 0, "faux": 0, "vide": 0})[m.group(3)] += n
            else:
                q[m.group(4)] += n
        qcm["periodes"][str(jours)] = per
    with open("data/qcm.json", "w", encoding="utf-8") as f:
        json.dump(qcm, f, ensure_ascii=False, indent=1)
    print("QCM :", {j: sum(v["reussi"] + v["echec"] for v in p.values()) for j, p in qcm["periodes"].items()}, "essais.")
except Exception as e:  # noqa: BLE001
    print("QCM : statistiques non lues (" + type(e).__name__ + ")")


# ---------- Détail pour la page guide.montirsportif.com/activite.html : data/activite-detail.json ----------
# Pages et outils les plus lus, provenance, pays, appareils, jours et heures, mois en cours, début de mesure.
# Chiffres regroupés seulement : une page, un pays n'apparaissent qu'à partir de MINI visiteurs.
# Une erreur ici n'empêche jamais l'écriture de data/activite.json (déjà faite plus haut).
# Chaque nombre a sa valeur de la période précédente de même durée (« …_prec ») : la page en tire les variations.
MINI = 5
DEPUIS = "2020-01-01"   # recherche de la première visite mesurée de chaque site
URL_PAGES = "https://guide.montirsportif.com/data/pages-fr.json"
RE_OUTIL = re.compile(r"/(timer|minuterie|chrono|carnet|feuille-de-ma|test-reactivite|simulateur-|reglage-clics|sequence|lecteur-scatt"
                      r"|analyser-seance|mon-plan-de-saison|plan-de-saison|ma-progression|annonce\.html|gripdoctor|ras-le-cut|mes-scores"
                      r"|reglages\.html|controle-avant-match|commandements|qcm-fftir\.html|quiz-|platine-detente|fiche-)")


def detail():
    import requests
    from collections import defaultdict
    noms_fr = {}
    for p in requests.get(URL_PAGES, timeout=60).json()["pages"]:
        m = re.match(r"https://([a-z]+)\.montirsportif\.com/([^?#]*)$", p["u"])
        if m:
            noms_fr[(m.group(1), m.group(2) or "index.html")] = p["t"]
    hotes = [f"{k}.montirsportif.com" for k in SITES] + [f"{k}.montirsportif.com" for k in ALIAS]
    props = [("actuels", None, PROPRIETE, hotes)] + [("historiques", k, prop, list(noms)) for k, prop, noms in PROPS_HIST]

    def lire(prop, hs, plages, dims, mesures_, limite=100000):
        """Lignes [valeurs des dimensions…, nom de la plage, nombres…]."""
        r = s.post(f"https://analyticsdata.googleapis.com/v1beta/properties/{prop}:runReport", timeout=180, json={
            "dateRanges": plages, "dimensions": [{"name": d} for d in dims], "metrics": [{"name": m} for m in mesures_],
            "dimensionFilter": {"andGroup": {"expressions": [FILTRE, {"filter": {"fieldName": "hostName", "inListFilter": {"values": hs}}}]}},
            "limit": limite})
        r.raise_for_status()
        j = r.json()
        fuseaux.add(j.get("metadata", {}).get("timeZone", "?"))
        for x in j.get("rows", []):
            v = [d["value"] for d in x.get("dimensionValues", [])]
            if len(plages) == 1:
                v.append(plages[0]["name"])
            yield v, [int(float(m["value"])) for m in x["metricValues"]]

    fuseaux = set()
    P3 = [plage(str(p), f"{p}daysAgo", "yesterday") for p in PERIODES]
    PP = [plage(str(p), f"{2 * p}daysAgo", f"{p + 1}daysAgo") for p in PERIODES]   # périodes précédentes
    neuf = lambda: {str(p): {"visiteurs": {}, "sources": defaultdict(int), "pays": defaultdict(int), "appareils": defaultdict(int),
                    "heures": [[0] * 24 for _ in range(7)]} for p in PERIODES}
    per, avant = neuf(), neuf()
    # Provenance, pays et appareils site par site : par_site[période][site][rubrique][valeur]
    par_site, par_site_av = ({str(p): defaultdict(lambda: defaultdict(lambda: defaultdict(int))) for p in PERIODES} for _ in range(2))
    heures_site = {str(p): defaultdict(lambda: [[0] * 24 for _ in range(7)]) for p in PERIODES}   # jours et heures, site par site
    RUBRIQUES = [("sources", "sessionDefaultChannelGroup", "sessions"), ("pays", "countryId", "activeUsers"), ("appareils", "deviceCategory", "activeUsers")]
    encours = {"mois": aujourdhui.strftime("%Y-%m"), "jusquau": (aujourdhui - datetime.timedelta(days=1)).isoformat(),
               "actuels": 0, "historiques": 0}
    # (site, chemin français) -> [visiteurs, vues], période en cours puis précédente
    pages, pages_av = ({str(p): defaultdict(lambda: [0, 0]) for p in PERIODES} for _ in range(2))
    anciennes, anciennes_av = ({str(p): defaultdict(lambda: [0, 0, "", 0]) for p in PERIODES} for _ in range(2))
    quinz = {"c": defaultdict(int), "p": defaultdict(int)}
    debuts = {}

    def page_fr(hote, chemin):
        k = hote.split(".")[0]
        k = ALIAS.get(k, k)
        c = re.sub(r"^(en|de|es|it|pt)/", "", chemin.lstrip("/"))
        c = c + "index.html" if c == "" or c.endswith("/") else c
        return (k, c) if (k, c) in noms_fr else None

    for groupe, site, prop, hs in props:
        for plages, x in ((P3, per), (PP, avant)):
            for (q,), (u,) in lire(prop, hs, plages, [], ["activeUsers"]):
                x[q]["visiteurs"][site or "actuels"] = u
            y = par_site if x is per else par_site_av
            for rub, dim, mes in RUBRIQUES:
                for (c, q), (n,) in lire(prop, hs, plages, [dim], [mes]):
                    x[q][rub][c] += n
                    if site:                       # site historique : une propriété à lui seul
                        y[q][site][rub][c] += n
                if not site:                       # sites actuels : une seule propriété, on sépare par adresse
                    for (h, c, q), (n,) in lire(prop, hs, plages, ["hostName", dim], [mes]):
                        k = h.split(".")[0]
                        y[q][ALIAS.get(k, k)][rub][c] += n
        for (j, h, q), (n,) in lire(prop, hs, P3, ["dayOfWeek", "hour"], ["sessions"]):
            if j.isdigit() and h.isdigit() and int(h) < 24:
                per[q]["heures"][(int(j) + 6) % 7][int(h)] += n   # lundi = 0
                if site:
                    heures_site[q][site][(int(j) + 6) % 7][int(h)] += n
        if not site:
            for (a, j, h, q), (n,) in lire(prop, hs, P3, ["hostName", "dayOfWeek", "hour"], ["sessions"]):
                if j.isdigit() and h.isdigit() and int(h) < 24:
                    k = a.split(".")[0]
                    heures_site[q][ALIAS.get(k, k)][(int(j) + 6) % 7][int(h)] += n
        if aujourdhui.day > 1:
            for _, (n,) in lire(prop, hs, [plage("m", aujourdhui.replace(day=1).isoformat(), "yesterday")], [], ["screenPageViews"]):
                encours[groupe] += n
        if groupe == "actuels":
            for plages, x in ((P3, pages), (PP, pages_av)):
                for (h, c, q), (u, v) in lire(prop, hs, plages, ["hostName", "pagePath"], ["activeUsers", "screenPageViews"], 250000):
                    k = page_fr(h, c)
                    if k:
                        x[q][k][0] += u
                        x[q][k][1] += v
            for (h, c, q), (u,) in lire(prop, hs, [plage("c", "14daysAgo", "yesterday"), plage("p", "28daysAgo", "15daysAgo")],
                                        ["hostName", "pagePath"], ["activeUsers"], 250000):
                k = page_fr(h, c)
                if k:
                    quinz[q][k] += u
            for (h, j, q), (v,) in lire(prop, hs, [plage("d", DEPUIS, "yesterday")], ["hostName", "date"], ["screenPageViews"]):
                k = ALIAS.get(h.split(".")[0], h.split(".")[0])
                j = f"{j[:4]}-{j[4:6]}-{j[6:]}"
                if v and (k not in debuts or j < debuts[k]):
                    debuts[k] = j
        else:
            for plages, sortie_ in ((P3, anciennes), (PP, anciennes_av)):
                for (c, t, q), (u, v) in lire(prop, hs, plages, ["pagePath", "pageTitle"], ["activeUsers", "screenPageViews"], 250000):
                    if c in ("", "/") or not re.fullmatch(r"/[\w\-/.%]*", c) or re.search(r"wp-|/feed|/page/|/category/|/tag/", c):
                        continue
                    if not t or t == "(not set)" or re.search(r"404|non trouv|introuvable|not found", t, re.I):
                        continue
                    x = sortie_[q][(site, c)]
                    x[0] += u
                    x[1] += v
                    if v > x[3]:
                        x[2], x[3] = t, v
            for (j, q), (v,) in lire(prop, hs, [plage("d", DEPUIS, "yesterday")], ["date"], ["screenPageViews"]):
                j = f"{j[:4]}-{j[4:6]}-{j[6:]}"
                if v and (site not in debuts or j < debuts[site]):
                    debuts[site] = j

    def precedent(av, k):
        """Chiffres de la même page sur la période précédente ; rien en dessous de MINI visiteurs."""
        x = av.get(k)
        return {"visiteurs_prec": x[0], "vues_prec": x[1]} if x and x[0] >= MINI else {}

    def liste(d, av, n=10):
        return [{"s": k[0], "u": f"https://{k[0]}.montirsportif.com/{k[1]}", "t": noms_fr[k], "visiteurs": x[0], "vues": x[1], **precedent(av, k)}
                for k, x in sorted(d.items(), key=lambda kv: (-kv[1][0], -kv[1][1])) if x[0] >= MINI][:n]

    def titre_ancien(chemin, t):
        """Titre d'une page historique sans le nom du site ; à défaut, le dernier mot de l'adresse."""
        t = re.sub(r"^(?:mon ?tir ?sportif|mts entra[iî]nement)\s*[-–|:]\s*|\s+[-–|]\s+mon ?tir ?sportif.*$", "", t.strip(), flags=re.I).strip()
        if not t or re.fullmatch(r"mon ?tir ?sportif.*|mts entra[iî]nement", t, re.I):
            t = chemin.strip("/").split("/")[-1].replace("cest-", "c’est-").replace("daffichage", "d’affichage").replace("-", " ")
        return (t[:1].upper() + t[1:])[:120]

    def liste_ancienne(d, av, n=10, site=None):
        """Pages historiques les plus lues : tous les sites réunis, ou un seul (sans sa page /accueil)."""
        return [{"s": k[0], "u": adresses[k[0]] + k[1], "t": titre_ancien(k[1], v[2]), "visiteurs": v[0], "vues": v[1], **precedent(av, k)}
                for k, v in sorted(d.items(), key=lambda kv: (-kv[1][0], -kv[1][1]))
                if v[0] >= MINI and (site is None or (k[0] == site and k[1].strip("/") != "accueil"))][:n]

    adresses = {h["site"]: h["adresse"].rstrip("/") for h in HISTORIQUES}
    res = {"maj": aujourdhui.isoformat(), "mini": MINI, "fuseaux": sorted(fuseaux), "mois_en_cours": encours, "debuts": debuts, "nb_pages": len(noms_fr), "periodes": {}}

    def origine(x, av):
        """Provenance, pays (à partir de MINI visiteurs, 8 au plus) et appareils, avec la période précédente."""
        gros = {c: n for c, n in x["pays"].items() if n >= MINI and re.fullmatch("[A-Z]{2}", c)}
        tete = sorted(gros.items(), key=lambda kv: -kv[1])[:8]
        return {
            "sources": dict(sorted(x["sources"].items(), key=lambda kv: -kv[1])),
            "pays": [[c, n] for c, n in tete], "pays_autres": sum(x["pays"].values()) - sum(n for _, n in tete),
            "appareils": dict(sorted(x["appareils"].items(), key=lambda kv: -kv[1])),
            "prec": {"sources": dict(av["sources"]), "appareils": dict(av["appareils"]),
                     "pays": {c: av["pays"].get(c, 0) for c, _ in tete},
                     "pays_autres": sum(av["pays"].values()) - sum(av["pays"].get(c, 0) for c, _ in tete)},
        }

    for q, x in per.items():
        o = origine(x, avant[q])
        o["prec"]["visiteurs"] = avant[q]["visiteurs"]
        res["periodes"][q] = {
            "visiteurs": x["visiteurs"],
            **o,
            "heures": x["heures"],
            "par_site": {k: {**origine(z, par_site_av[q][k]), "heures": heures_site[q][k]} for k, z in par_site[q].items() if sum(z["appareils"].values()) >= MINI},
            "pages": liste({k: v for k, v in pages[q].items() if k[1] != "index.html"}, pages_av[q]),
            "outils": liste({k: v for k, v in pages[q].items() if RE_OUTIL.search("/" + k[1])}, pages_av[q]),
            "anciennes": liste_ancienne(anciennes[q], anciennes_av[q]),
            # Tableau « Les 30 pages les plus lues des anciens sites » : les trois sites réunis, sans les pages /accueil.
            "historiques": liste_ancienne({k: v for k, v in anciennes[q].items() if k[1].strip("/") != "accueil"}, anciennes_av[q], 30),
            "entrainement": liste_ancienne(anciennes[q], anciennes_av[q], 20, "mtsentr"),   # ce site seul : aide à choisir les pages à migrer
        }
    hausse = [(k, n, quinz["p"].get(k, 0)) for k, n in quinz["c"].items()
              if k[1] != "index.html" and quinz["p"].get(k, 0) >= MINI and n > quinz["p"][k]]
    hausse.sort(key=lambda x: -(x[1] - x[2]))
    res["hausse"] = [{"s": k[0], "u": f"https://{k[0]}.montirsportif.com/{k[1]}", "t": noms_fr[k], "visiteurs": n, "avant": a}
                     for k, n, a in hausse[:5]]
    with open("data/activite-detail.json", "w", encoding="utf-8") as f:
        json.dump(res, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Détail : {len(res['periodes']['120']['pages'])} pages, {len(res['periodes']['120']['outils'])} outils, "
          f"{len(res['hausse'])} pages en hausse, fuseaux {res['fuseaux']}.")


try:
    detail()
except Exception as e:  # noqa: BLE001
    print(f"::warning::Détail de l'activité non mis à jour ({type(e).__name__} : {str(e)[:200]})")
