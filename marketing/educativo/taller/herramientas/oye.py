# Transcribe el sonido de un vídeo: python oye.py <vídeo> [es|en]
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
m = WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
print(' '.join(s.text.strip() for s in m.transcribe(a,language=(sys.argv[2:] or ['es'])[0],beam_size=3)[0]))
