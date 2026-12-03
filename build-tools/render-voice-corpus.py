"""Render the authored curriculum using local, unauthenticated speech engines."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import os
import shutil
import subprocess
import sys
import tempfile
import wave

entries = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

def package_paths(name):
    return subprocess.check_output(["dpkg", "-L", name], text=True).splitlines()

dictionary = next(str(Path(file).parent) for file in package_paths("open-jtalk-mecab-naist-jdic")
                  if file.endswith("/sys.dic"))
voice = next(file for file in package_paths("hts-voice-nitech-jp-atr503-m001")
             if file.endswith(".htsvoice"))

def render(entry):
    locale, text, key = entry["locale"], entry["text"], entry["key"]
    with tempfile.TemporaryDirectory() as scratch:
        scratch = Path(scratch)
        source = scratch / "text.txt"
        source.write_text(text, encoding="utf-8")
        wav = scratch / "speech.wav"
        if locale == "ja-JP":
            command = ["open_jtalk", "-x", dictionary, "-m", voice, "-ow", str(wav), str(source)]
        else:
            speaker = {"kn-IN": "kn", "ta-IN": "ta", "en-IN": "en-gb"}[locale]
            command = ["espeak-ng", "-v", speaker, "-w", str(wav), "-f", str(source)]
        subprocess.run(command, check=True, stdout=subprocess.DEVNULL)
        with wave.open(str(wav), "rb") as check:
            if check.getnframes() < check.getframerate() / 30 or not any(check.readframes(check.getnframes())):
                raise RuntimeError(f"Synthesis produced invalid audio for {locale} ({key})")
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(wav),
                        "-ac", "1", "-ar", "24000", "-b:a", "32k", str(out / (key + ".mp3"))],
                       check=True)

with ThreadPoolExecutor(max_workers=min(os.cpu_count() or 2, 6)) as pool:
    for _ in pool.map(render, entries):
        pass

(out / "index.json").write_text(json.dumps([entry["key"] for entry in entries]), encoding="utf-8")
for package in ("open-jtalk", "open-jtalk-mecab-naist-jdic", "hts-voice-nitech-jp-atr503-m001", "espeak-ng"):
    license_file = Path("/usr/share/doc") / package / "copyright"
    if license_file.is_file():
        shutil.copyfile(license_file, out / (package + "-copyright.txt"))
print(f"Rendered and validated {len(entries)} bundled audio clips.")
