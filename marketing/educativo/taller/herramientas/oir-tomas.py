# Oye las tomas limpias de un Reel y las compara con el guion. Rápido: todas juntas con «small» (silencios en medio);
# solo repite con «medium» las que no coinciden. Los números se comparan a ojo: se marcan con #.
# Uso: python oir-tomas.py <tomas.json> <es|en>     (tomas.json = salida de datos/tomas.cjs sin las @@)
import sys, json, subprocess, re, unicodedata, numpy as np
from faster_whisper import WhisperModel
L = json.load(open(sys.argv[1])); L = L if isinstance(L, list) else (L.get('tomas') or list(L.values())); lang = sys.argv[2]
NUM = set('cero uno una un dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte veintiuno veintidos veintitres veinticuatro veinticinco veintiseis veintisiete veintiocho veintinueve treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos doscientas trescientos trescientas cuatrocientos quinientos seiscientos setecientos ochocientos novecientos mil millon millones coma por euros euro '
          'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion and dollars dollar percent bucks a point'.split())
def n(s):
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('ñ', '\x00')) if unicodedata.category(c) != 'Mn').replace('\x00', 'ñ').replace("'", '')
    return [w for w in re.sub(r'[^a-z0-9ñ ]', ' ', s).split() if w not in NUM and not w.isdigit()]
junto = lambda s: ''.join(n(s)).replace('h', '')            # «a devolver» y «ha de volver» suenan igual
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout, np.int16).astype(np.float32)/32768
A = [pcm(x['f']) for x in L]
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
def oye(mod, a): return ' '.join(k.text.strip() for k in mod.transcribe(a, language=lang, beam_size=3)[0])
R = [oye(m, a) for a in A]; mal = [i for i, x in enumerate(L) if junto(x['t']) != junto(R[i])]
if mal:
    g = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4)
    for i in mal: R[i] = oye(g, A[i])
for i, x in enumerate(L):
    ok = junto(x['t']) == junto(R[i]); num = '#' if re.search(r'\d', R[i]) else ' '
    print(i, '✓' if ok else '≠', num, R[i] if ok else f"\n   guion: {x['t']}\n   oído:  {R[i]}")
