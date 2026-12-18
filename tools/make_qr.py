"""Generate the leaflet QR codes. Usage: python tools/make_qr.py https://<user>.github.io/<repo>/"""
import sys, segno
base = sys.argv[1].rstrip("/") + "/"
for lang, url in (("en", base + "?lang=en"), ("nl", base + "?lang=nl")):
    q = segno.make(url, error="q")
    q.save(f"assets/qr-{lang}.svg", scale=10, border=2, dark="#1d2340", light="#ffffff")
    print(lang, url, q.designator)
