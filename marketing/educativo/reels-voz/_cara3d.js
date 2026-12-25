// Kit de caras para objetos en los Reels en 3D (23-dic-2026). Lo estrenan extenso-gasolina-es.js (las dos mangueras y los coches) y extenso-patinete-es.js (el patinete).
// Ojo de dibujo, boca viva (lengua, dientes, garganta y campanilla), cejas, coloretes, guantes, zapatillas, chanclas con calcetín, gotas y una línea de poses propia.
// Se apoya en _paquete3d.js (W3.X) y _familia3d.js (W3.F) sin tocarlos. Se usa: scriptExtra: PAQUETE.SCRIPT + FAMILIA.SCRIPT + CARA.SCRIPT + mundo propio + escenas; en la escena, K = W.K.
// K.empieza() al principio y K.acaba() al final de cada fotograma. Todo es función del tiempo (motor rápido).
//
// Campos de la cara (los entienden ojo, ceja y boca; las medidas de la boca, en metros del personaje):
//   abre mx my pup enf ojoG guina risa biz prieto feliz   párpado (1 abierto), mirada (−1..1), pupila, ceño, tamaño del ojo, guiño (>0 izquierda de la pantalla, <0 derecha),
//                                                         sonrisa del párpado, bizco, «> <» y «^ ^»
//   cejaA cejaT                                           altura y giro de las cejas (T > 0 enfado, T < 0 pena)
//   bw bu bd bc bt bb bl bo bx by lab camp                boca: medio ancho, labio de arriba, labio de abajo, curva (> 0 sonríe), dientes de arriba y de abajo, lengua, onda, sitio, grosor y campanilla

const CARA = function () {
  const W = W3, X = W.X, F = W.F, { T, PI, lienzo, placa, pieza, grupo, mat, pulido, sueltos } = X, { tubo } = F;
  const V3 = (x, y, z) => new T.Vector3(x, y, z), gB = new T.SphereGeometry(1, 28, 20), sinS = (o) => { o.castShadow = false; return o; }, mDob = { side: T.DoubleSide };

  // ——— línea de poses: guion(s, base, [[t, dura, { campos }, 's'|'g'|'r'|'b'|'l'], …]) ———
  const DEF = { abre: 1, mx: 0, my: 0, pup: 1, enf: 0, ojoG: 1, guina: 0, risa: 0, biz: 0, prieto: 0, feliz: 0, cejaA: 0, cejaT: 0, bw: 0.07, bu: 0.006, bd: 0.006, bc: 0.02, bt: 0, bb: 0, bl: 0, bo: 0, bx: 0, by: 0, lab: 1, camp: 0, x: 0, y: 0, z: 0, ry: 0, esc: 1, aplasta: 1, incl: 0, lado: 0, giro: 0 };
  const facil = { s: suave, g: sale, r: rebote, l: (x) => x, b: (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2) };
  function guion(s, base, L) {
    const p = Object.assign({}, DEF, base);
    for (const [t, d, q, e] of L) { if (s <= t) continue; const u = facil[e || 's'](Math.min(1, (s - t) / Math.max(0.001, d))); for (const k in q) { const a = p[k], b = q[k]; p[k] = Array.isArray(b) ? b.map((v, i) => (a ? a[i] : 0) + (v - (a ? a[i] : 0)) * u) : typeof b === 'number' ? (a == null ? 0 : a) + (b - (a == null ? 0 : a)) * u : b; } }
    return p;
  }
  const parpadea = (t, f) => { const q = (t + (f || 0)) % 2.7; return q < 0.16 ? Math.abs(q - 0.08) / 0.08 : 1; };

  // ——— ojo de dibujo ———
  const casq = (a, r) => { const q = new T.SphereGeometry(r, 28, 14, 0, 2 * PI, 0, a); q.rotateX(PI / 2); return q; };
  const G62 = casq(0.62, 1.012), G38 = casq(0.4, 1.026), G15 = casq(0.18, 1.05), G08 = casq(0.09, 1.05), GAR = new T.SphereGeometry(1.08, 28, 14, 0, 2 * PI, 0, PI / 2), GAB = new T.SphereGeometry(1.07, 28, 14, 0, 2 * PI, PI / 2, PI / 2), GRA = new T.TorusGeometry(1.085, 0.06, 8, 30, PI);
  const mBl = pulido(0xfdfdff, { roughness: 0.18, envMapIntensity: 0.22, emissive: 0xffffff, emissiveIntensity: 0.24 }), mPu = mat(0x0a0608, { roughness: 0.15 }), mLu = new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), mRay = mat(0x101418, { roughness: 0.7 });
  const encoge = (m, an, R, v) => { const xe = R * Math.sin(an) * v, q = (R - Math.sqrt(R * R - xe * xe)) / (R - R * Math.cos(an)); m.scale.set(v, v, q); m.position.z = R - R * q; };
  // ojo(padre, k, x, y, z, w, h, d, iris, mPar, mRaya): k = −1 izquierda de la pantalla, +1 derecha
  function ojo(padre, k, x, y, z, w, h, d, iris, mPar, mRaya) {
    const e = new T.Group(); e.position.set(x, y, z); padre.add(e); const s = new T.Group(), mR = mRaya || mRay; e.add(s); sinS(pieza(s, gB, mBl)); const mir = new T.Group(); s.add(mir);
    const ir = sinS(pieza(mir, G62, mat(iris, { roughness: 0.3, emissive: iris, emissiveIntensity: 0.22 }))), pu = sinS(pieza(mir, G38, mPu)), lu = sinS(pieza(mir, G15, mLu)), lu2 = sinS(pieza(mir, G08, mLu)), giro = new T.Group(); s.add(giro); const arr = new T.Group(), aba = new T.Group(); giro.add(arr); giro.add(aba); pieza(arr, GAR, mPar); pieza(aba, GAB, mPar); const ra = pieza(arr, GRA, mR); ra.rotation.x = PI / 2;
    const raya = (P, r) => { const g = new T.Group(); g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q => V3(...q)), false, 'catmullrom', 0.35), 40, r, 10), mR)); [P[0], P[P.length - 1]].forEach(q => { const b = new T.Mesh(gB, mR); b.scale.setScalar(r); b.position.set(...q); g.add(b); }); g.visible = false; e.add(g); return g; }, R = w * 0.13, zr = d * 0.42;
    const gPri = raya([[k * 0.78 * w, 0.6 * h, zr], [k * 0.1 * w, 0.26 * h, zr + 0.01], [-k * 0.55 * w, 0.0, zr + 0.015], [k * 0.1 * w, -0.26 * h, zr + 0.01], [k * 0.78 * w, -0.54 * h, zr]], R), gFel = raya([[-0.82 * w, -0.22 * h, zr], [-0.52 * w, 0.24 * h, zr + 0.01], [0, 0.46 * h, zr + 0.015], [0.52 * w, 0.24 * h, zr + 0.01], [0.82 * w, -0.22 * h, zr]], R);
    return { e, s, k, pon(p) {
      const gu = k < 0 ? Math.max(0, p.guina || 0) : Math.max(0, -(p.guina || 0)), cer = (p.prieto || 0) > 0.5 ? 1 : (p.feliz || 0) > 0.5 || gu > 0.5 ? 2 : 0; s.visible = !cer; gPri.visible = cer === 1; gFel.visible = cer === 2;
      const G = (p.ojoG || 1) * (k < 0 ? p.gA || 1 : p.gB || 1), ab = Math.max(0, Math.min(1.3, (p.abre == null ? 1 : p.abre) * (1 - gu))), pp = p.pup == null ? 1 : p.pup, v = Math.min(1.25, 0.45 + 0.55 * pp); s.scale.set(w * (0.4 + 0.6 * G), h * G, d * (0.4 + 0.6 * G));
      mir.rotation.set(-0.55 * (p.my || 0), 0.6 * (p.mx || 0) + k * (p.biz || 0) * -0.5, 0); encoge(ir, 0.62, 1.012, v); encoge(pu, 0.4, 1.026, Math.min(1.35, pp)); lu.rotation.set(-0.3 * v, 0.27 * v, 0); lu2.rotation.set(0.27 * v, -0.22 * v, 0); const b = Math.max(0.6, Math.min(1.3, v)); encoge(lu, 0.18, 1.05, b); encoge(lu2, 0.09, 1.05, b);
      giro.rotation.z = k * 0.42 * (p.enf || 0); arr.visible = ab < 1.13; arr.rotation.x = 0.62 - 1.78 * ab; aba.rotation.x = 0.62 + 0.76 * Math.min(1, ab) - 0.42 * (p.risa || 0); } };
  }

  // ——— ceja gruesa: ceja(padre, k, largo, r, m).pon(x, y, z, giro, esc) ———
  function ceja(padre, k, l, r, m) {
    const c = new T.Group(); padre.add(c); const P = [V3(-l / 2, -0.12 * l, 0), V3(-0.2 * l, 0.07 * l, 0.012), V3(0.2 * l, 0.07 * l, 0.012), V3(l / 2, -0.12 * l, 0)], t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P), 24, r, 12), m); t.castShadow = true; c.add(t); [P[0], P[3]].forEach(q => { const b = new T.Mesh(gB, m); b.scale.setScalar(r); b.position.copy(q); c.add(b); });
    return { c, k, pon(x, y, z, rz, esc) { c.position.set(x, y, z); c.rotation.z = rz; c.scale.setScalar(esc || 1); } };
  }

  // ——— boca viva pegada a la superficie z = zc(x, y): boca(padre, zc, y0, { labio, r }) → f(pose) ———
  const NB = 28, NF = 8, mHue = mat(0x5a0f1c, Object.assign({ roughness: 0.9, emissive: 0x3a0610, emissiveIntensity: 0.6 }, mDob)), mGar = new T.MeshBasicMaterial(Object.assign({ color: 0x1c0206 }, mDob)), mLen = mat(0xf0607a, Object.assign({ roughness: 0.45, emissive: 0x9a1c34, emissiveIntensity: 0.45 }, mDob)), mDie = mat(0xffffff, Object.assign({ roughness: 0.25, emissive: 0xffffff, emissiveIntensity: 0.32 }, mDob)), mCam = pulido(0xff7a90, { roughness: 0.35, emissive: 0xa02040, emissiveIntensity: 0.45 });
  function boca(padre, zc, by, o) {
    o = o || {}; const tira = (m) => { const P = new Float32Array((NB + 1) * (NF + 1) * 3), I = []; for (let i = 0; i < NB; i++) for (let j = 0; j < NF; j++) { const a = i * (NF + 1) + j, b = a + NF + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(P, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: (NB + 1) * (NF + 1) }, () => [0, 0, 1]).flat(), 3)); q.setIndex(I); const t = new T.Mesh(q, m); t.frustumCulled = false; padre.add(t); return { t, P, q }; };
    const hue = tira(mHue), gar = tira(mGar), len = tira(mLen), die = tira(mDie), die2 = tira(mDie), R = o.r || 0.012, lab = tubo(padre, mat(o.labio || 0x0d5a2c, { roughness: 0.45, emissive: o.labio || 0x0d5a2c, emissiveIntensity: 0.12 }), 52, 9), cam = pieza(padre, gB, mCam); cam.castShadow = false;
    return (p) => {
      const w = Math.max(0.008, p.bw), y0 = by + (p.by || 0), x0 = p.bx || 0, on = p.bo || 0, env = (s) => Math.pow(Math.max(0, 1 - s * s), 0.42), med = (s) => y0 + p.bc * (s * s - 0.4) + on * Math.sin(s * 9), yT = (s) => med(s) + p.bu * env(s), yB = (s) => med(s) - p.bd * env(s), al = p.bu + p.bd;
      const llena = (t, a, b, dz, vis, k) => { t.t.visible = vis; if (!vis) return; for (let i = 0; i <= NB; i++) { const s = (-1 + 2 * i / NB) * (k || 1), x = x0 + w * s, A = a(s), B = b(s); for (let j = 0; j <= NF; j++) { const y = A + (B - A) * j / NF, q = (i * (NF + 1) + j) * 3; t.P[q] = x; t.P[q + 1] = y; t.P[q + 2] = zc(x, y) + dz; } } t.q.attributes.position.needsUpdate = true; };
      const ab = al > R * 0.4, bt = p.bt || 0, bb = p.bb || 0, gr = al > R * 3; llena(hue, yT, yB, 0.003, ab); llena(gar, (s) => yT(s * 0.72) - 0.16 * al * env(s), (s) => yT(s * 0.72) - (0.2 + 0.42 * env(s / 0.6)) * al, 0.0042, gr, 0.6); llena(die, yT, (s) => Math.max(yB(s), yT(s) - bt * al), 0.0085, ab && bt > 0.02); llena(die2, (s) => Math.min(yT(s), yB(s) + bb * al), yB, 0.009, ab && bb > 0.02); llena(len, (s) => Math.min(yT(s), yB(s) + (p.bl || 0) * al * env(s / 0.76)), yB, 0.0062, ab && (p.bl || 0) > 0.02, 0.76);
      const c = p.camp || 0; cam.visible = gr && c > 0.05; if (cam.visible) { const y = yT(0) - (0.13 + 0.12 * c) * al; cam.position.set(x0 + 0.06 * w * Math.sin(c * 40), y, zc(x0, y) + 0.004); cam.scale.set(0.085 * w * (0.7 + 0.3 * c), 0.15 * al * c, 0.012); }
      lab.sigue((u, v) => { const a = 2 * PI * u, s = -Math.cos(a), x = x0 + w * s, y = a < PI ? yT(s) : yB(s); return v.set(x, y, zc(x, y) + 0.005); }, () => R * (p.lab == null ? 1 : p.lab));
    };
  }

  // ——— coloretes, guantes, zapatillas y chanclas con calcetín ———
  const mGua = mat(0xffffff, { roughness: 0.55, emissive: 0xffffff, emissiveIntensity: 0.2 });
  const txMof = lienzo(256, 256, (x) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 126); g.addColorStop(0, 'rgba(255,84,96,.95)'); g.addColorStop(0.5, 'rgba(255,92,102,.65)'); g.addColorStop(1, 'rgba(255,100,110,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }).tx;
  const moflete = (padre, r) => { const q = new T.PlaneGeometry(2 * r, 2 * r, 12, 12), b = q.attributes.position.array.slice(), m = new T.Mesh(q, new T.MeshBasicMaterial({ map: txMof, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); m.renderOrder = 2; m.frustumCulled = false; padre.add(m); return { m, pon(zc, x, y, op, k) { m.visible = op > 0.01; if (!m.visible) return; m.material.opacity = Math.min(1, op); const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const a = x + b[i * 3] * (k || 1), c = y + b[i * 3 + 1] * (k || 1); p.setXYZ(i, a, c, zc(a, c) + 0.004); } p.needsUpdate = true; } }; };
  const suela = (k, m, g, y) => { const q = new T.Shape(); q.absellipse(0, 0, 0.066 * k, 0.118 * k, 0, 2 * PI); const e = new T.ExtrudeGeometry(q, { depth: 0.022 * k, bevelEnabled: true, bevelSize: 0.006 * k, bevelThickness: 0.006 * k, bevelSegments: 2, curveSegments: 20 }); e.rotateX(PI / 2); return pieza(g, e, m, 0, y * k, 0.032 * k); };
  function zapa(padre, col, k) { const g = new T.Group(); g.rotation.order = 'YXZ'; padre.add(g); const m = pulido(col, { roughness: 0.4, envMapIntensity: 0.4, emissive: col, emissiveIntensity: 0.14 }), b = mat(0xffffff, { roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0.16 }); pieza(g, gB, m, 0, 0.052 * k, 0.03 * k).scale.set(0.062 * k, 0.052 * k, 0.105 * k); pieza(g, gB, m, 0, 0.09 * k, -0.02 * k).scale.set(0.05 * k, 0.06 * k, 0.055 * k); suela(k, b, g, 0.028); pieza(g, gB, b, 0, 0.055 * k, 0.115 * k).scale.set(0.045 * k, 0.034 * k, 0.03 * k); return g; }
  // chancla: calcetín blanco con dos rayas y chancla de dedo
  function chancla(padre, col, k) {
    const g = new T.Group(); g.rotation.order = 'YXZ'; padre.add(g); const m = pulido(col, { roughness: 0.4, emissive: col, emissiveIntensity: 0.22 }), b = mat(0xffffff, { roughness: 0.85, emissive: 0xffffff, emissiveIntensity: 0.18 }); pieza(g, gB, b, 0, 0.066 * k, 0.036 * k).scale.set(0.056 * k, 0.046 * k, 0.1 * k); pieza(g, new T.CylinderGeometry(0.042 * k, 0.046 * k, 0.11 * k, 20), b, 0, 0.115 * k, -0.02 * k);
    [0.13, 0.152].forEach(y => { const a = pieza(g, new T.TorusGeometry(0.0425 * k, 0.0055 * k, 8, 22), m, 0, y * k, -0.02 * k, PI / 2); a.castShadow = false; }); const s = suela(k * 1.12, m, g, 0.024); s.position.z = 0.03 * k; [-1, 1].forEach(q => { const c = new T.CatmullRomCurve3([V3(0, 0.1 * k, 0.1 * k), V3(q * 0.036 * k, 0.106 * k, 0.05 * k), V3(q * 0.062 * k, 0.05 * k, -0.005 * k)]); pieza(g, new T.TubeGeometry(c, 14, 0.011 * k, 8), m); }); return g;
  }

  // ——— gotas (instancias): gota(K.VER | K.ORO | K.AGU, x, y, z, { esc, rx, ry, rz, sx, sy }); de punta hacia +Y ———
  const gGo = (() => { const P = []; for (let i = 0; i <= 22; i++) { const a = -PI / 2 + PI * i / 22, y = Math.sin(a), r = Math.cos(a); P.push(new T.Vector2(Math.max(0.0001, r * (y > 0 ? Math.pow(1 - y * 0.98, 0.42) : 1)), y > 0 ? y * 1.75 : y)); } return new T.LatheGeometry(P, 20); })();
  const nube = (n, geo, m, som) => { const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; o.visible = false; o.castShadow = !!som; o.receiveShadow = !!som; W.S.add(o); sueltos.push(o); const N = { o, n, k: 0 }; NUB.push(N); return N; }, NUB = [], oE = new T.Object3D(); oE.rotation.order = 'YXZ';
  const mGo = (c, e) => pulido(c, { roughness: 0.08, envMapIntensity: 0.9, emissive: e, emissiveIntensity: 0.75 }), VER = nube(150, gGo, mGo(0x2fe06a, 0x0c9a3a), true), ORO = nube(90, gGo, mGo(0xffb52e, 0xb86400), true), AGU = nube(70, gGo, mGo(0x9fe4ff, 0x2f8fd0), false);
  function mete(N, x, y, z, o) { if (N.k >= N.n) return false; o = o || {}; const e = o.esc == null ? 1 : o.esc; oE.position.set(x, y, z); oE.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); oE.scale.set(Math.max(0.0001, e * (o.sx || 1)), Math.max(0.0001, e * (o.sy || 1)), Math.max(0.0001, e * (o.sz || o.sx || 1))); oE.updateMatrix(); N.o.setMatrixAt(N.k++, oE.matrix); return true; }
  const gota = (N, x, y, z, o) => mete(N, x, y, z, Object.assign({}, o, { esc: 0.02 * (o && o.esc != null ? o.esc : 1) }));
  const rd = (i, k) => { const x = Math.sin(i * 91.7 + (k || 0) * 263.3 + 2.1) * 43758.5453; return x - Math.floor(x); };   // azar fijo 0..1
  // surtidor de gotas en arco: chorro(N, s, t0, t1, { P, V, aV, g, n (gotas por segundo), dura, esc, sem })
  function chorro(N, s, t0, t1, o) {
    const v = o.n || 20, D = o.dura || 0.8, G = o.g == null ? 5 : o.g, i0 = Math.max(0, Math.ceil((s - D - t0) * v)), i1 = Math.floor((Math.min(s, t1) - t0) * v);
    for (let i = i0; i <= i1; i++) { const a = s - t0 - i / v, j = i + (o.sem || 0) * 37; if (a < 0 || a > D) continue; const q = (k) => 2 * rd(j, k) - 1, av = o.aV || [0.4, 0.4, 0.3], V = [0, 1, 2].map(k => o.V[k] + av[k] * q(k + 1)), x = o.P[0] + V[0] * a, y = o.P[1] + V[1] * a - G * a * a / 2, z = o.P[2] + V[2] * a, vy = V[1] - G * a, an = Math.atan2(V[0], -vy); if (o.suelo != null && y < o.suelo) continue; gota(N, x, y, z, { esc: (o.esc || 1) * (0.7 + 0.6 * rd(j, 7)) * Math.min(1, a * 14), rz: an }); }
  }
  // letrero pegado a una superficie: pegatina(padre, zc, x, y, w, h, tx)
  function pegatina(padre, zc, x, y, w, h, m, dz) { const q = new T.PlaneGeometry(w, h, 18, 8), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const a = x + p.getX(i), b = y + p.getY(i); p.setXYZ(i, a, b, zc(a, b) + (dz || 0.004)); } q.computeVertexNormals(); const o = new T.Mesh(q, m); o.receiveShadow = true; padre.add(o); return o; }

  const empieza = () => { NUB.forEach(N => { N.k = 0; }); }, acaba = () => { NUB.forEach(N => { N.o.count = N.k; N.o.visible = N.k > 0; N.o.instanceMatrix.needsUpdate = true; }); };
  return { DEF, guion, parpadea, ojo, ceja, boca, moflete, mGua, zapa, chancla, gota, chorro, mete, nube, VER, ORO, AGU, gGo, rd, pegatina, empieza, acaba, V3, gB, sinS, mBl, mPu, mLu, mRay };
};

module.exports = { CARA, SCRIPT: '\nW3.K = (' + CARA.toString() + ')();' };
