#!/usr/bin/env python3
"""Genera las firmas base (sprite + nombre + frase, sin estrellas) y las miniaturas del selector.

Las firmas se dibujan con el mismo código de canvas que usa sprites.html (modo ?render=),
así que la imagen del BBCode y la vista previa salen idénticas. Hace falta:
  - Google Chrome (lo usa en modo headless para hacer la captura)
  - Pillow (pip install pillow), para comprobar tamaños y hacer las miniaturas

Uso, desde la raíz del repo:
  python3 tools/gen-firmas.py            # todo
  python3 tools/gen-firmas.py robert     # solo esos concursantes

Salida:
  firmas/<id>-a.png  banner 500×200
  firmas/<id>-b.png  cuerpo entero 500×200
  firmas/<id>-c.png  compacta 300×120
  sprites/miniaturas/<id>.png  busto para la lista de concursantes
"""
import functools
import http.server
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
TAM = {"a": (500, 200), "b": (500, 200), "c": (300, 120)}
ARCHIVO = {"maximilian": "max"}
ADULTO = 1266          # alto de un adulto en el sprite original (misma escala para todos)
BUSTO, AIRE = 0.32, 0.035
MINI = (132, 164)      # miniatura a 2x de 66×82

CHROME = [
    os.environ.get("CHROME", ""),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    shutil.which("google-chrome") or "",
    shutil.which("chromium") or "",
]


def chrome():
    for c in CHROME:
        if c and Path(c).exists():
            return c
    sys.exit("No encuentro Chrome. Indica la ruta con CHROME=/ruta/a/chrome")


def servidor():
    class Silencioso(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Silencioso, directory=str(RAIZ))
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s


def captura(exe, url, w, h, salida, perfil):
    subprocess.run([exe, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
                    "--force-device-scale-factor=1", "--default-background-color=00000000",
                    f"--user-data-dir={perfil}", f"--window-size={w},{h}",
                    "--virtual-time-budget=10000", f"--screenshot={salida}", url],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
    im = Image.open(salida)
    if im.size != (w, h):
        raise SystemExit(f"{salida}: mide {im.size}, esperaba {(w, h)}")
    if im.convert("RGBA").getextrema()[3][1] == 0:
        raise SystemExit(f"{salida}: salió vacía")


def miniatura(pid):
    im = Image.open(RAIZ / "sprites/concursantes" / f"{ARCHIVO.get(pid, pid)}.png").convert("RGBA")
    W, H = im.size
    # centro de la cabeza: media de las columnas opacas en la franja de arriba (igual que en sprites.html)
    alfa = im.getchannel("A").load()
    top = next((j for j in range(H) if any(alfa[i, j] > 40 for i in range(W))), 0)
    xs = [i for j in range(top, min(H, top + round(ADULTO * 0.14))) for i in range(W) if alfa[i, j] > 40]
    cx = sum(xs) / len(xs) if xs else W / 2
    vh = ADULTO * BUSTO                        # misma ventana que el busto de la firma
    vw = vh * MINI[0] / MINI[1]
    top = -ADULTO * AIRE
    caja = (round(cx - vw / 2), round(top), round(cx + vw / 2), round(top + vh))
    lienzo = Image.new("RGBA", (caja[2] - caja[0], caja[3] - caja[1]), (0, 0, 0, 0))
    lienzo.paste(im, (-caja[0], -caja[1]), im)
    lienzo.resize(MINI, Image.NEAREST).save(RAIZ / "sprites/miniaturas" / f"{pid}.png", optimize=True)


def main():
    datos = json.loads((RAIZ / "insignias/insignias.json").read_text(encoding="utf-8"))
    ids = sys.argv[1:] or list(datos["concursantes"])
    (RAIZ / "firmas").mkdir(exist_ok=True)
    (RAIZ / "sprites/miniaturas").mkdir(parents=True, exist_ok=True)
    exe, srv = chrome(), servidor()
    base = f"http://127.0.0.1:{srv.server_address[1]}/sprites.html"
    with tempfile.TemporaryDirectory() as perfil:
        for pid in ids:
            if pid not in datos["concursantes"]:
                sys.exit(f"No conozco a «{pid}»")
            miniatura(pid)
            for d, (w, h) in TAM.items():
                salida = RAIZ / "firmas" / f"{pid}-{d}.png"
                captura(exe, f"{base}?render={d}&pj={pid}", w, h, salida, perfil)
                Image.open(salida).save(salida, optimize=True)
            print("listo:", pid)
    srv.shutdown()


if __name__ == "__main__":
    main()
