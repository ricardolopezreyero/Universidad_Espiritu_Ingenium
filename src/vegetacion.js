// RLR · árboles, palmas, arbustos y pasto con hojas. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';

export function vegetacion({ azar, nivel }) {
  const alto = nivel === 2, TAU = Math.PI * 2;
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
  const rnd = (a, b) => a + (b - a) * azar();
  const elegir = a => a[Math.floor(azar() * a.length) % a.length];
  const reloj = { value: 0 };
  const lotes = new Map(), modelos = new Map();
  const arriba = V(0, 1, 0);

  // Atlas individual de racimos, con ramillas y nervaduras.
  function textura(tipo) {
    const N = (alto ? 512 : 256) / (tipo === 'pasto' ? 2 : 1);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = N;
    const c = canvas.getContext('2d');
    c.scale(N / 512, N / 512);
    const gris = k => `rgb(${k},${k},${k})`;
    function linea(x, y, X, Y, w, color) {
      c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
    }
    function hoja(x, y, a, l, w, k) {
      c.save(); c.translate(x, y); c.rotate(a);
      c.fillStyle = gris(k);
      c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(w * .9, -l * .24, w * .62, -l * .72, 0, -l);
      c.bezierCurveTo(-w * .59, -l * .7, -w * .8, -l * .26, 0, 0);
      c.fill();
      linea(0, 0, 0, -l * .86, Math.max(.8, w * .052), gris(Math.min(255, k + 19)));
      c.restore();
    }
    if (tipo === 'pasto') {
      for (let i = 0; i < 74; i++) {
        const x = rnd(155, 357), X = x + rnd(-146, 146);
        const y = rnd(28, 358), w = rnd(4, 13), k = Math.floor(rnd(142, 252));
        const g = c.createLinearGradient(x, 508, X, y);
        g.addColorStop(0, gris(Math.floor(k * .48))); g.addColorStop(1, gris(k));
        c.fillStyle = g; c.beginPath(); c.moveTo(x - w, 512);
        c.quadraticCurveTo(x, y + 65, X, y);
        c.quadraticCurveTo(x + w, y + 94, x + w, 512); c.fill();
        if (i % 9 === 0) hoja(X, y + 10, (X - x) * .003, 24, 5, k);
      }
    } else if (tipo === 'abanico') {
      linea(256, 508, 256, 290, 12, gris(177));
      for (let i = 0; i < 58; i++) {
        const a = (i / 57 - .5) * 2.8 + rnd(-.013, .013);
        const l = rnd(203, 243) + 28 * Math.cos(a);
        const k = Math.floor(rnd(159, 249));
        c.save(); c.translate(256, 289); c.rotate(a);
        c.fillStyle = gris(k); c.beginPath(); c.moveTo(-3, 8);
        c.lineTo(-8, -l * .61); c.lineTo(rnd(-8, 8), -l);
        c.lineTo(8, -l * .59); c.lineTo(3, 8); c.fill();
        linea(0, 0, 0, -l * .91, 1.5, gris(Math.min(255, k + 16)));
        c.restore();
      }
    } else {
      const fino = tipo === 'pirul', largo = tipo === 'eucalipto';
      const n = fino ? 15 : largo ? 10 : 12;
      for (let i = 0; i < n; i++) {
        const a = rnd(-1.05, 1.05), x = rnd(212, 300), y = rnd(325, 455);
        const X = 256 + Math.sin(a) * rnd(130, 230);
        const Y = rnd(65, 213) + Math.abs(a) * 83;
        linea(x, y, X, Y, rnd(3, 6), '#99917a');
        const m = fino ? 12 : largo ? 6 : 8;
        for (let j = 0; j < m; j++) {
          const f = (j + rnd(.2, 1)) / m, lado = j % 2 ? 1 : -1;
          const u = x + (X - x) * f, v = y + (Y - y) * f;
          const ang = a * .6 + lado * rnd(.43, 1.39);
          hoja(u, v, ang, rnd(43, 83) * (largo ? 1.35 : 1),
            rnd(23, 43) * (fino ? .38 : largo ? .57 : 1), Math.floor(rnd(165, 253)));
        }
        hoja(X, Y, a, rnd(41, 71), fino ? 13 : largo ? 17 : 32, 235);
      }
    }
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.magFilter = T.LinearFilter;
    tex.anisotropy = alto ? 4 : 2;
    return tex;
  }

  const madera = new T.MeshStandardMaterial({ vertexColors: true, roughness: .96 });
  const materiales = {};
  function follaje(tipo) {
    if (materiales[tipo]) return materiales[tipo];
    const map = textura(tipo), alphaTest = tipo === 'pasto' ? .24 : .29;
    const mat = new T.MeshStandardMaterial({
      map, alphaTest, vertexColors: true, side: T.DoubleSide,
      roughness: .89, metalness: 0, alphaToCoverage: alto
    });
    const depth = new T.MeshDepthMaterial({
      map, alphaTest, side: T.DoubleSide, depthPacking: T.RGBADepthPacking
    });
    mat.onBeforeCompile = shader => {
      shader.uniforms.uTiempoVeg = reloj;
      shader.vertexShader = 'uniform float uTiempoVeg;\nattribute float aViento;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', `
          #include <begin_vertex>
          vec3 vpVeg = (instanceMatrix * vec4(position, 1.0)).xyz;
          float faseVeg = dot(vpVeg.xz, vec2(.37,.29)) + vpVeg.y * .43;
          float brisaVeg = sin(uTiempoVeg * 1.27 + faseVeg)
            + .38 * sin(uTiempoVeg * 2.19 + faseVeg * 1.83);
          transformed.xz += vec2(.78,.45) * aViento * brisaVeg;
        `);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <normal_fragment_begin>', `
          #include <normal_fragment_begin>
          normal *= faceDirection;
        `)
        .replace('#include <lights_fragment_end>', `
          #include <lights_fragment_end>
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.045,.054,.031);
          #if NUM_DIR_LIGHTS > 0
            float retroVeg = max(0.0, -dot(normal, directionalLights[0].direction));
            reflectedLight.directDiffuse += diffuseColor.rgb *
              directionalLights[0].color * (.085 * retroVeg);
          #endif
        `);
    };
    mat.customProgramCacheKey = () => 'vegetacion-r187-v1';
    return materiales[tipo] = { mat, depth };
  }

  // Geometría indexada compartida entre todas las instancias de una variante.
  function datos() { return { p: [], n: [], c: [], uv: [], w: [], i: [] }; }
  function vert(b, p, n, color, u = 0, v = 0, w = 0) {
    b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z);
    b.c.push(color.r, color.g, color.b); b.uv.push(u, v); b.w.push(w);
  }
  function geo(b, hojas) {
    const g = new T.BufferGeometry();
    const attr = (k, a, n) => g.setAttribute(k, new T.Float32BufferAttribute(a, n));
    attr('position', b.p, 3); attr('normal', b.n, 3); attr('color', b.c, 3);
    if (hojas) { attr('uv', b.uv, 2); attr('aViento', b.w, 1); }
    g.setIndex(b.i); g.computeBoundingSphere(); g.boundingSphere.radius += .12;
    return g;
  }
  function tubo(b, puntos, radios, color, lados = alto ? 8 : 5) {
    let eje;
    for (let j = 0; j < puntos.length; j++) {
      const p = puntos[j], d = puntos[Math.min(j + 1, puntos.length - 1)].clone()
        .sub(puntos[Math.max(0, j - 1)]).normalize();
      if (!eje) eje = Math.abs(d.x) < .85 ? V(1, 0, 0) : V(0, 0, 1);
      const v = V().crossVectors(d, eje).normalize();
      eje = V().crossVectors(v, d).normalize();
      const base = b.p.length / 3;
      for (let k = 0; k < lados; k++) {
        const a = TAU * k / lados;
        const n = eje.clone().multiplyScalar(Math.cos(a)).addScaledVector(v, Math.sin(a));
        vert(b, p.clone().addScaledVector(n, radios[j] * rnd(.93, 1.07)), n,
          new T.Color(color).multiplyScalar(rnd(.76, 1.14)));
        if (j) {
          const A = base + k, B = base + (k + 1) % lados;
          b.i.push(A - lados, B - lados, A, B - lados, B, A);
        }
      }
    }
  }
  function tarjeta(b, p, der, eje, n, color, viento, curva = 0) {
    const base = b.p.length / 3, filas = curva ? (alto ? 4 : 2) : 1;
    for (let j = 0; j <= filas; j++) {
      const f = j / filas;
      for (let k = 0; k < 2; k++) {
        const q = p.clone().addScaledVector(der, k - .5).addScaledVector(eje, f);
        q.y -= curva * f * f;
        const normal = n.clone().addScaledVector(der, (k - .5) * .27).normalize();
        vert(b, q, normal, color.clone().multiplyScalar(.73 + .27 * f),
          k, f, viento * (.12 + f * .88));
      }
      if (j) {
        const a = base + j * 2 - 2;
        b.i.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
      }
    }
  }
  function direccion(a, h = 0) { return V(Math.cos(a), h, Math.sin(a)); }
  function cumulo(b, centro, radio, cantidad, tipo, tono) {
    const cuelga = tipo === 'pirul';
    for (let i = 0; i < cantidad; i++) {
      const a = azar() * TAU, h = rnd(-1, 1), r = Math.cbrt(azar());
      const n = direccion(a).multiplyScalar(Math.sqrt(1 - h * h)); n.y = h;
      const p = n.clone().multiply(radio).multiplyScalar(r).add(centro);
      const luz = (.59 + .41 * r) * (.84 + .16 * h) * rnd(.82, 1.15);
      const col = new T.Color(tono).multiplyScalar(luz);
      const ang = azar() * TAU, l = rnd(.65, 1.12) * Math.min(1.12, radio.x + .24);
      const eje = direccion(ang, cuelga ? rnd(-1.6, -.57) : rnd(-.66, 1.6))
        .normalize().multiplyScalar(l * (cuelga ? 1.35 : 1));
      const der = direccion(ang + Math.PI / 2).multiplyScalar(l * rnd(.86, 1.32));
      n.y += .39; n.normalize();
      tarjeta(b, p.clone().addScaledVector(eje, -.47), der, eje, n, col, .037);
    }
  }
  function hacer(tipo) {
    const b = datos(), f = datos();
    const ficus = tipo === 'ficus', pirul = tipo === 'pirul', euc = tipo === 'eucalipto';
    if (ficus || pirul || euc) {
      const H = euc ? 7.5 : pirul ? 5.4 : 5;
      const corteza = euc ? 0xb4aa94 : pirul ? 0x79624a : 0x776957;
      const tono = ficus ? 0x527344 : pirul ? 0x879654 : 0x708977;
      const tronco = [V(0, -.12, 0), V(.04, .65, -.03), V(rnd(-.12, .12), 1.5, .07),
        V(.13, H * .48, -.09), V(-.09, H * .66, .08), V(.08, H * .83, .04)];
      tubo(b, tronco, [.22, .157, .136, .105, .066, .023], corteza, alto ? 11 : 7);
      const ramas = ficus ? 13 : euc ? 10 : 12;
      for (let j = 0; j < ramas; j++) {
        const a = j * 2.39996 + rnd(-.3, .3), t = j / (ramas - 1);
        const inicio = tronco[2 + Math.floor(t * 2.99)].clone();
        const R = (euc ? 1.18 : 1.48) * Math.sqrt(1 - t * t) * rnd(.78, 1.09);
        const fin = direccion(a).multiplyScalar(R);
        fin.y = H * ((euc ? .43 : .54) + t * (euc ? .48 : .29)) + rnd(-.2, .2);
        const medio = inicio.clone().lerp(fin, .52).add(direccion(a + .6, -.4).multiplyScalar(.24));
        tubo(b, [inicio, medio, fin], [.072 * (1 - .48 * t), .04, .012],
          corteza, alto ? 6 : 4);
        const punta = fin.clone().add(direccion(a + 1.3, .54).multiplyScalar(.48));
        tubo(b, [medio, punta], [.031, .009], corteza, alto ? 5 : 3);
        const r = rnd(.77, 1.02) * (euc ? .82 : 1);
        cumulo(f, fin, V(r, r * (pirul ? 1.25 : .91), r),
          alto ? (ficus ? 49 : euc ? 29 : 40) : (ficus ? 23 : euc ? 14 : 19), tipo, tono);
      }
    } else if (tipo === 'arbusto') {
      for (let j = 0; j < 5; j++) {
        const p = direccion(j * 2.4).multiplyScalar(j ? .42 : 0); p.y = j ? .51 : .81;
        cumulo(f, p, V(.54, .51, .54), alto ? 19 : 9, 'ficus', 0x687e43);
      }
    } else if (tipo === 'palma') {
      const p = V(.19, 6.85, -.12), pts = [], rs = [];
      for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        pts.push(V(.19 * t + .12 * Math.sin(t * 3), t * 6.85 - .06, -.12 * t));
        rs.push(.166 + .095 * Math.exp(-t * 16) + .032 * t);
      }
      tubo(b, pts, rs, 0x94816a, alto ? 12 : 7);
      tubo(b, [V(.19, 5.19, -.12), V(.19, 5.68, -.12), p],
        [.26, .48, .31], 0x725139);
      for (let i = 0; i < (alto ? 43 : 24); i++) {
        const a = i * 2.4, q = p.clone().addScaledVector(direccion(a), .19);
        q.y -= rnd(.09, .68);
        tarjeta(f, q, direccion(a + Math.PI / 2).multiplyScalar(rnd(.39, .73)),
          direccion(a, -3.6).multiplyScalar(rnd(.26, .43)), direccion(a),
          new T.Color(elegir([0x9b744c, 0x805c3e, 0x745339])), .011, .12);
      }
      const n = alto ? 32 : 23;
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, h = .99 - 1.36 * i / n;
        const eje = direccion(a, h * 1.67).normalize().multiplyScalar(rnd(1.8, 2.46));
        const q = p.clone(); q.y += rnd(-.09, .19);
        tubo(b, [q, q.clone().addScaledVector(eje, .54)], [.036, .019], 0x777347, 4);
        tarjeta(f, q, direccion(a + Math.PI / 2).multiplyScalar(rnd(1.28, 1.85)),
          eje, direccion(a, .77).normalize(), new T.Color(elegir([0x657b43, 0x738649, 0x516c40])),
          .064, rnd(.22, .57));
      }
    } else {
      for (let j = 0; j < 3; j++) {
        const a = j * Math.PI / 3;
        tarjeta(f, V(), direccion(a), V(rnd(-.13, .13), 1, rnd(-.13, .13)),
          direccion(a + Math.PI / 2, 1.4).normalize(), new T.Color(0xffffff), .054);
      }
    }
    const tex = tipo === 'palma' ? 'abanico' : tipo === 'arbusto' ? 'ficus' : tipo;
    return { tronco: b.i.length ? geo(b, false) : null, hojas: geo(f, true), ...follaje(tex) };
  }

  function poner(tipo, x, z, y, s, color, sy = 1) {
    const variantes = tipo === 'pasto' ? 1 : alto ? 3 : 2;
    const clave = tipo + Math.floor(azar() * variantes);
    if (!modelos.has(clave)) modelos.set(clave, hacer(tipo));
    if (!lotes.has(clave)) lotes.set(clave, []);
    const q = new T.Quaternion().setFromAxisAngle(arriba, azar() * TAU);
    const m = new T.Matrix4().compose(V(x, y, z), q, V(s, s * sy, s));
    const c = new T.Color(color).multiplyScalar(rnd(.84, 1.12));
    c.r *= rnd(.93, 1.09); c.b *= rnd(.91, 1.1);
    lotes.get(clave).push({ m, c });
  }
  function arbol(x, z, y = 0, s = 1, especie) {
    const tipo = especie || elegir(['ficus', 'ficus', 'ficus', 'pirul', 'eucalipto']);
    poner(tipo, x, z, y, s * rnd(.91, 1.09), 0xffffff, rnd(.93, 1.08));
  }
  function palma(x, z, y = 0, s = 1) {
    poner('palma', x, z, y, s * rnd(.94, 1.06), 0xffffff, rnd(.92, 1.09));
  }
  function arbusto(x, z, y = 0, s = .7) {
    poner('arbusto', x, z, y, s, 0xffffff, rnd(.77, 1.14));
  }
  function matas(puntos, seco) {
    const tonos = seco ? [0xc2a66b, 0xb59a60, 0xd0b77c, 0x9c8b55] :
      [0x738345, 0x87934e, 0x647b3c, 0x929553];
    for (const [x, y, z] of puntos) poner('pasto', x, z, y, rnd(.2, .5), elegir(tonos));
  }
  function malla() {
    const grupo = new T.Group(); grupo.name = 'Vegetación · campus';
    for (const [clave, lista] of lotes) {
      const modelo = modelos.get(clave);
      for (const hojas of [false, true]) {
        const g = hojas ? modelo.hojas : modelo.tronco;
        if (!g) continue;
        const mesh = new T.InstancedMesh(g, hojas ? modelo.mat : madera, lista.length);
        mesh.name = clave + (hojas ? ' · follaje' : ' · troncos');
        lista.forEach(({ m, c }, i) => {
          mesh.setMatrixAt(i, m);
          if (hojas) mesh.setColorAt(i, c);
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.castShadow = mesh.receiveShadow = true;
        if (hojas) mesh.customDepthMaterial = modelo.depth;
        mesh.computeBoundingSphere(); grupo.add(mesh);
      }
    }
    return grupo;
  }
  function viento(t) { reloj.value = t; }
  return { arbol, palma, arbusto, matas, malla, viento };
}
