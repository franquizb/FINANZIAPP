# Transcribe un audio o vídeo. Uso: venv-whisper/bin/python transcribir.py <archivo> [es|en] [small|medium]
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
lang = sys.argv[2] if len(sys.argv) > 2 else 'es'; size = sys.argv[3] if len(sys.argv) > 3 else 'small'
pcm = subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
a = np.frombuffer(pcm, np.int16).astype(np.float32)/32768
segs, _ = WhisperModel(size, device='cpu', compute_type='int8').transcribe(a, language=lang, vad_filter=True)
for s in segs: print(f"[{s.start:5.1f}–{s.end:5.1f}] {s.text.strip()}")
