# Ritmo de voz de un vídeo: palabras/s (Whisper con marcas por palabra) y pausas > 0,3 s.
# Uso: venv-whisper/bin/python ritmo.py <video> [es|en]
import sys, subprocess, numpy as np, os
from faster_whisper import WhisperModel
v = sys.argv[1]; lang = sys.argv[2] if len(sys.argv) > 2 else ('en' if '/en/' in v else 'es')
pcm = subprocess.run(['ffmpeg','-loglevel','error','-i',v,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32)/32768
m = WhisperModel('small', device='cpu', compute_type='int8')
segs,_ = m.transcribe(a, language=lang, word_timestamps=True, vad_filter=True)
w = [x for s in segs for x in (s.words or [])]
if not w: print('sin palabras'); sys.exit()
dur = w[-1].end - w[0].start
p = [w[i+1].start - w[i].end for i in range(len(w)-1) if w[i+1].start - w[i].end > 0.3]
print(f"{os.path.basename(v):32} {lang} · {len(w)/dur:.2f} palabras/s · pausas >0,3 s: {len(p)} · media pausa {np.mean(p) if p else 0:.2f} s")
