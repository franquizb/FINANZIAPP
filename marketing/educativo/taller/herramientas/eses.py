# ¿Cambia el acento de una toma a otra? Compara las eses de cada frase: la ese de España (apical) suena más grave que la latinoamericana.
# python eses.py <tomas.json>   (la lista que da tomas.cjs)
import sys, json, subprocess, numpy as np
SR = 44100; N = 1024; H = 256
L = json.load(open(sys.argv[1])); ven = np.hanning(N); fr = np.fft.rfftfreq(N, 1/SR)
for i, x in enumerate(L):
    a = np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-i',x['f'],'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout, np.int16).astype(float)/32768
    F = np.lib.stride_tricks.sliding_window_view(a, N)[::H] * ven; P = np.abs(np.fft.rfft(F, axis=1))**2
    tot = P[:, (fr > 80)].sum(1); alta = P[:, (fr > 2500)].sum(1); grave = P[:, (fr > 80) & (fr < 900)].sum(1)
    e = tot / (np.percentile(tot, 95) + 1e-12); m = (alta/(tot+1e-12) > .8) & (grave/(tot+1e-12) < .1) & (e > .01)   # tramos sordos y agudos: s
    if m.sum() < 5: print(i, 'pocas eses'); continue
    b = (fr > 1500) & (fr < 12000); Q = P[m][:, b]; c = (Q*fr[b]).sum(1)/Q.sum(1); pico = fr[b][Q.argmax(1)]
    f0 = []
    for k in range(0, len(F), 4):
        s = F[k]
        if e[k] < .15: continue
        r = np.correlate(s, s, 'full')[N-1:]; lo, hi = SR//300, SR//65; j = lo + r[lo:hi].argmax()
        if r[j] > .4*r[0]: f0.append(SR/j)
    print(f"{i} | tramos de ese {m.sum():3d} | centro {np.median(c):5.0f} Hz (cuartiles {np.percentile(c,25):.0f}-{np.percentile(c,75):.0f}) | pico {np.median(pico):5.0f} Hz | tono {np.median(f0):.0f} Hz | {x['t'][:60]}")
