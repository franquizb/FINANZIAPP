# Aparta la música y los efectos de la voz SOLO en las frecuencias en que se está hablando, y solo mientras se habla.
# Los graves (golpes) y los brillos no se tocan. margen: dB que la voz queda por encima; tope: lo máximo que baja el fondo.
import numpy as np
def despeja(voz, fondo, SR=44100, margen=12.0, tope=20.0):
    N, H = 2048, 512; w = np.sqrt(np.hanning(N + 1)[:N]); n = len(voz); p = np.zeros(N)
    V = np.concatenate([p, voz, p]); F = np.concatenate([p, fondo, p]); T = (len(V) - N) // H + 1
    ix = np.arange(N)[None, :] + H * np.arange(T)[:, None]
    fv = np.fft.rfft(V[ix] * w, axis=1); ff = np.fft.rfft(F[ix] * w, axis=1); hz = np.fft.rfftfreq(N, 1 / SR)
    c = 250 * 2 ** (np.arange(16) / 3.0)                                 # tercios de octava, de 250 a 8.000 Hz
    B = np.array([((hz >= q / 2 ** (1 / 6)) & (hz < q * 2 ** (1 / 6))).astype(float) for q in c])
    bv = (np.abs(fv) ** 2) @ B.T; bf = (np.abs(ff) ** 2) @ B.T
    def maxi(x, a, d):                                                    # máximo en una ventana de a cuadros antes y d después
        y = x.copy()
        for k in range(1, a + 1): y[k:] = np.maximum(y[k:], x[:-k])
        for k in range(1, d + 1): y[:-k] = np.maximum(y[:-k], x[k:])
        return y
    def media(x, k): 
        q = np.pad(x, ((k, k), (0, 0)), mode='edge'); s = np.cumsum(np.vstack([np.zeros(x.shape[1]), q]), 0); return (s[2 * k + 1:] - s[:-2 * k - 1]) / (2 * k + 1)
    tot = maxi(bv.sum(1, keepdims=True), 10, 3); alto = np.percentile(tot[tot > 1e-9], 80) if (tot > 1e-9).any() else 1
    habla = np.clip((10 * np.log10(tot / alto + 1e-12) + 32) / 8, 0, 1)   # 0 en silencio, 1 hablando
    ev = media(maxi(bv, 8, 3), 2)                                         # la voz «ocupa» su sitio 90 ms más, para no bombear entre sílabas
    ev = np.maximum(ev, 0.12 * media(ev, 14)); g = np.sqrt((ev + 1e-12) / (media(bf, 1) + 1e-12)) * 10 ** (-margen / 20)
    g = np.clip(g, 10 ** (-tope / 20), 1); g = 1 - habla * (1 - g)
    g = media(-maxi(-g, 2, 2), 3)                                         # baja un poco antes y se mueve suave
    lg = np.log2(np.maximum(hz, 1) / 250) * 3; G = np.empty((T, len(hz)))
    for t in range(T): G[t] = np.interp(lg, np.arange(-1, 18), np.concatenate([[1, g[t][0]][:1], g[t], [(g[t][-1] + 1) / 2, 1]]))
    out = np.zeros(len(V)); nor = np.zeros(len(V)); y = np.fft.irfft(ff * G, N, axis=1) * w
    for t in range(T): out[t * H:t * H + N] += y[t]; nor[t * H:t * H + N] += w ** 2
    return (out / np.maximum(nor, 1e-3))[N:N + n], g
