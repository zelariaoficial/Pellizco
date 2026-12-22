# Robot del directo de Pellizco: lee El Español cada ~30 s y actualiza resultados.json.
# Un número solo se publica cuando aparece igual en dos lecturas seguidas. Nunca borra números.
import json, re, subprocess, time, urllib.request, datetime, os, sys
URL = "https://www.elespanol.com/resultados/loterias/loteria-navidad/"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
LIVE_AT = datetime.datetime(2026, 12, 22, 7, 58, tzinfo=datetime.timezone.utc)   # 8:58 en Madrid
STOP_AT = datetime.datetime(2026, 12, 22, 13, 15, tzinfo=datetime.timezone.utc)  # 14:15 en Madrid
SNAP = ["https://www.elespanol.com/resultados/loterias/loteria-navidad/", "https://api.elpais.com/ws/LoteriaNavidadPremiados?n=resumen", "https://api.elpais.com/ws/LoteriaNavidadPremiados?n=79432", "https://www.elespanol.com/loterias/20261221/loteria-navidad-hoy-directo-sorteo-gordo-puedo-comprar-decimo-lista-premios/1003744501994_10.html", "https://www.rtve.es/loterias/loteria-navidad/",
        "https://www.que.es/loteria-de-navidad/", "https://okdiario.com/loteria-navidad/comprobar-numeros/",
        "https://rtvc.es/loteria-navidad/comprobar-numeros/"]
KEYS = [("gordo", "primero"), ("2", "segundo"), ("3", "tercero"), ("4", "cuartos"), ("5", "quintos")]
now = lambda: datetime.datetime.now(datetime.timezone.utc)
def get(u):
    r = urllib.request.Request(u, headers={"User-Agent": UA, "Accept-Language": "es-ES,es;q=0.9", "Cache-Control": "no-cache"})
    return urllib.request.urlopen(r, timeout=20).read().decode("utf-8", "ignore")
def parse(h):
    i = h.find('id="lottery_winner_numbers"')
    if i < 0: return None
    seg = h[i:i + 20000]; out = {"primero": "", "segundo": "", "tercero": "", "cuartos": [], "quintos": []}
    for blk in re.split(r'<div class="winner__numbers-block">', seg)[1:]:
        m = re.search(r"<h4>([^<]+)</h4>", blk)
        if not m: continue
        lab = m.group(1).lower(); key = None
        for k, v in KEYS:
            if lab.startswith(k) or (k == "gordo" and "gordo" in lab): key = v; break
        if not key: continue
        nums = re.findall(r'<p(?![^>]*data-empty="true")[^>]*>\s*(\d{2}\.?\d{3})\s*</p>', blk.split("winner__numbers-numbers", 1)[-1])
        nums = [n.replace(".", "") for n in nums]
        if key in ("cuartos", "quintos"): out[key] = nums[:2 if key == "cuartos" else 8]
        elif nums: out[key] = nums[0]
    return out
ELPAIS = "https://api.elpais.com/ws/LoteriaNavidadPremiados?n=resumen"
def parse_elpais(t):
    m = re.search(r"\{.*\}", t, re.S)
    if not m: return None
    try: d = json.loads(m.group(0))
    except Exception: return None
    if "numero1" not in d: return None
    g = lambda k: (str(int(d.get(k, -1))).zfill(5) if str(d.get(k, -1)).lstrip("-").isdigit() and int(d.get(k, -1)) >= 0 else "")
    return {"primero": g("numero1"), "segundo": g("numero2"), "tercero": g("numero3"),
            "cuartos": [x for x in (g("numero4"), g("numero5")) if x], "quintos": [x for x in (g(f"numero{i}") for i in range(6, 14)) if x]}
def merge(a, b):
    # junta dos fuentes; si discrepan en un premio único, ese premio se deja vacío (no se publica)
    if not a: return b
    if not b: return a
    out = {}
    for k in ("primero", "segundo", "tercero"):
        out[k] = a[k] if (a[k] and (not b[k] or a[k] == b[k])) else (b[k] if (b[k] and not a[k]) else "")
        if a[k] and b[k] and a[k] != b[k]: print("DISCREPANCIA", k, a[k], b[k], file=sys.stderr)
    for k in ("cuartos", "quintos"): out[k] = list(dict.fromkeys(a[k] + b[k]))
    return out
def sh(*a): return subprocess.run(a, capture_output=True, text=True)
def push(msg, files):
    for t in range(4):
        sh("git", "add", *files); c = sh("git", "commit", "-qm", msg)
        if "nothing to commit" in c.stdout + c.stderr: return True
        if sh("git", "push", "-q").returncode == 0: return True
        sh("git", "pull", "-q", "--rebase", "-X", "theirs")
    return False
def load():
    sh("git", "pull", "-q", "--rebase", "-X", "theirs")
    try: return json.load(open("resultados.json"))
    except Exception: return {"status": "pre", "updatedAt": None, "primero": "", "segundo": "", "tercero": "", "cuartos": [], "quintos": [], "pedrea": []}
prev = None; last_snap = 0; fails = 0
SMOKE = now() < LIVE_AT - datetime.timedelta(minutes=40)   # prueba: una lectura y una foto de las fuentes, sin tocar resultados
if SMOKE:
    print("prueba, lectura:", parse(get(URL)))
    try: print("prueba, El País:", get(ELPAIS)[:200])
    except Exception as e: print("El País falla", e)
    STOP_AT = now() + datetime.timedelta(seconds=40); LIVE_AT = now() + datetime.timedelta(minutes=10)
while now() < STOP_AT:
    t0 = time.time()
    try:
        cur = parse(get(URL)); fails = 0
    except Exception as e:
        cur = None; fails += 1; print("fallo El Español", e, file=sys.stderr)
    try: cur = merge(cur, parse_elpais(get(ELPAIS)))
    except Exception as e: print("fallo El País", e, file=sys.stderr)
    R = load(); changed = []
    if now() >= LIVE_AT and R.get("status") == "pre": R["status"] = "live"; changed.append("directo")
    if cur and prev:
        for k in ("primero", "segundo", "tercero"):
            if cur[k] and cur[k] == prev[k] and not R.get(k): R[k] = cur[k]; changed.append(k + " " + cur[k])
        for k in ("cuartos", "quintos"):
            for n in cur[k]:
                if n in prev[k] and n not in R.get(k, []) and len(R.get(k, [])) < (2 if k == "cuartos" else 8):
                    R.setdefault(k, []).append(n); changed.append(k[:-1] + " " + n)
    prev = cur or prev
    if changed and not SMOKE:
        R["updatedAt"] = now().astimezone(datetime.timezone(datetime.timedelta(hours=1))).isoformat(timespec="seconds")
        json.dump(R, open("resultados.json", "w"), ensure_ascii=False)
        print("publica:", changed); push("Directo: " + ", ".join(changed), ["resultados.json"])
    if time.time() - last_snap > 240 and (SMOKE or now() >= LIVE_AT - datetime.timedelta(minutes=10)):
        last_snap = time.time(); os.makedirs("snap", exist_ok=True)
        for i, u in enumerate(SNAP):
            try: open(f"snap/{i}.html", "w").write(get(u))
            except Exception as e: open(f"snap/{i}.err", "w").write(str(e))
        sh("git", "stash", "-q"); b = sh("git", "rev-parse", "HEAD").stdout.strip()
        r = sh("bash", "-c", "cd snap && rm -rf .git && git init -q && git checkout -q -b snap && git add . && git -c user.name=pellizco-bot -c user.email=bot@users.noreply.github.com commit -qm snap && git push -fq \"$REPO_URL\" snap")
        sh("git", "stash", "pop", "-q")
    time.sleep(max(5, 30 - (time.time() - t0)))
