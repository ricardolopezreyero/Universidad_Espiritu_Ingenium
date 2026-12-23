// RLR · árboles, palmas, arbustos y pasto con hojas. Ricardo López Reyero
import * as T from 'three';
const _RLR = 'Ricardo López Reyero';
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI;
const dir = (a, h = 0) => V(Math.cos(a), h, Math.sin(a));
const punto = (o, a, r, h) => o.clone().addScaledVector(dir(a), r).addScaledVector(Y, h);
const Y = V(0, 1, 0);
const semilla = n => (a = 0, b = 1) => a + (b - a) * ((n = Math.imul(n, 1664525) + 1013904223 >>> 0) / 4294967296);

// Campo común a la tierra y a las plantas que crecen sobre ella.
export function mancha(x, z) {
  return .47 + .24 * Math.sin(x * 1.2 + z * .43 + Math.sin(z * 1.57)) +
    .18 * Math.cos(z * 2.23 - x * .83) + .15 * Math.sin(x * 3.31 + z * 4.17);
}

// Una sola lámina para todas las especies, también las macetas de pisos móviles.
const hojas = ['ficus', 'pirul', 'eucalipto', 'jacaranda', 'palma', 'buganvilia', 'pasto', 'lejos'];
const atlas = [];
function texturas(alta) {
  const R = semilla(987), lado = alta ? 512 : 256;
  const lienzo = (w, h) => {
    const q = document.createElement('canvas');
    q.width = w; q.height = h;
    return q.getContext('2d', { willReadFrequently: true });
  };
  const c = lienzo(4 * lado, 2 * lado);
  const mapa = (c, a) => {
    const m = new T.CanvasTexture(c.canvas);
    m.colorSpace = T.SRGBColorSpace;
    m.anisotropy = a;
    return m;
  };
  c.scale(lado / 512, lado / 512);
  const gris = (k, b = 1) => 'rgb(' + [k | 0, k | 0, k * b | 0] + ')';
  function tallo(x, y, X, Y, r, color = '#a38b66') {
    c.lineWidth = r; c.strokeStyle = color;
    c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
  }
  // Dos caras del limbo con brillo distinto y nervio central.
  function hoja(x, y, a, h, w, flor) {
    const k = R(143, 255), seco = R() < .043;
    c.save(); c.translate(x, y); c.rotate(a);
    const lado = R() < .5 ? 1 : -1, punta = R(-.48, .48) * w;
    for (const t of [1, -1]) {
      c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(t * w * .68, -.24 * h, t * w * .55, -.72 * h, punta, -h);
      c.lineTo(punta * .3, -h * .37); c.closePath();
      const l = k * (1 + t * lado * .084);
      c.fillStyle = flor ? (t === 1 ? flor : '#ffbfed') :
        seco ? 'rgb(' + [l, .60 * l, .38 * l] + ')' : gris(l, R(.81, 1.06));
      c.fill();
    }
    if (w > 14) {
      tallo(0, 0, punta * .81, -h * .87, w * .043, '#f2efae94');
      for (let i = 2; i < 7; i += 2) for (const t of [1, -1]) {
        const f = i / 9;
        tallo(punta * f, -h * f, punta * f + t * w * .3, -h * (f + .15), .88, '#fffad230');
      }
    }
    c.restore();
  }
  for (let cel = 0; cel < 8; cel++) {
    c.save(); c.translate((cel % 4) * 512, cel < 4 ? 0 : 512);
    c.beginPath(); c.rect(5, 5, 502, 502); c.clip();
    if (cel === 4) {
      tallo(256, 506, 256, 293, 9);
      for (let i = 0; i < 56; i++) {
        const a = (i / 55 - .5) * 3.22, l = R(182, 216) + 56 * Math.cos(a), k = R(162, 233);
        c.save(); c.translate(256, 294); c.rotate(a);
        for (const t of [-1, 1]) {
          c.fillStyle = gris(k * (1 + t * .13));
          c.beginPath(); c.moveTo(0, 1); c.lineTo(7 * t, -l * .57);
          c.lineTo(t * 4, -l * .87); c.lineTo(R(-3, 3), -l); c.fill();
        }
        c.restore();
      }
    } else if (cel === 6) {
      for (let i = 0; i < 48; i++) {
        const k = R(177, 267), x = R(143, 369), X = Math.min(497, Math.max(14, x + R(-197, 197)));
        const y = R(32, 396) + Math.abs(X - 256) * .26;
        const g = c.createLinearGradient(x, 505, X, y);
        g.addColorStop(0, gris(k * .68)); g.addColorStop(.64, gris(k)); g.addColorStop(1, '#fff6e3');
        c.fillStyle = g; c.beginPath(); c.moveTo(x, 507);
        c.quadraticCurveTo(x, y - 37, X, y);
        c.quadraticCurveTo(x + 4, y - 24, x + R(3, 10), 507); c.fill();
        if (i % 7 === 0) hoja(X, y + 14, (X - x) * .003, 37, 6);
      }
    } else if (cel === 7) {
      // Copas de fondo compuestas con las mismas ramillas.
      const temp = lienzo(lado, lado);
      temp.drawImage(c.canvas, 0, 0, lado, lado, 0, 0, lado, lado);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.4, r = Math.sqrt(R()), x = 256 + r * 163 * Math.sin(a), y = 260 + r * 156 * Math.cos(a);
        c.save(); c.translate(x, y); c.rotate(R(-2.3, 2.3));
        c.drawImage(temp.canvas, -90, -91, 180, 193); c.restore();
      }
    } else {
      const pirul = cel === 1, jac = cel === 3, euc = cel === 2;
      tallo(256, 505, 249, 325, 5);
      for (let i = 0; i < (pirul ? 18 : euc ? 14 : 16); i++) {
        const a = i * 2.4, X = 251 + Math.cos(a) * R(61, 164), Y = R(88, 275) + Math.abs(X - 256) * .39;
        const y = R(326, 492), n = pirul ? 24 : jac ? 15 : 10;
        tallo(254, y, X, Y, R(1.4, 3.1), '#b4a789');
        for (let j = 0; j <= n; j++) {
          const f = (j + 2) / (n + 2), u = 254 + (X - 254) * f, v = y + (Y - y) * f;
          const b = (X - 254) * .0032 + (j === n ? 0 : (j % 2 ? 1 : -1) * R(.45, 1.43));
          const h = R(37, 69) * (euc ? 1.41 : pirul ? .74 : 1);
          if (jac) {
            for (let m = 0; m <= 8; m++) {
              const d = h * m / 8;
              hoja(u + d * Math.sin(b), v - d * Math.cos(b), b + (m % 2 ? .94 : -.94), 18, 8);
            }
          } else hoja(u, v, b, h, h * R(.34, .57) * (pirul ? .53 : euc ? .38 : 1));
        }
        if (cel === 5 && i % 3 !== 1)
          for (let j = 0; j < 9; j++) hoja(X, Y, j * 2.4, R(19, 57), R(16, 36), j % 2 ? '#fa0082' : '#ff2798');
      }
    }
    c.restore();
  }
  // Corteza periódica, estrías largas y pequeñas escamas.
  const b = lienzo(256, 512), d = b.createImageData(256, 512);
  const campo = Float32Array.from({ length: 4096 }, () => R(-1, 1));
  function ruido(x, y) {
    const a = Math.floor(x), f = x - a, h = Math.floor(y), k = y - h;
    const fila = j => campo[(j & 63) * 64 + (a & 63)] * (1 - f) + campo[(j & 63) * 64 + (a + 1 & 63)] * f;
    return fila(h) * (1 - k) + fila(h + 1) * k;
  }
  for (let j = 0, n = 0; j < 512; j++) for (let i = 0; i < 256; i++, n += 4) {
    const x = i / 4, y = j / 8, v = x + ruido(x, y) * .48 + .85 * Math.sin(y * .392699);
    const p = ruido(v, y) + .55 * ruido(x * 2, y * 4) + R(-.3, .3);
    const k = 183 + p * 36 - (p < -.56 ? 26 : 0) + ruido(x, j / 2) * 14;
    d.data[n] = k; d.data[n + 1] = k; d.data[n + 2] = k; d.data[n + 3] = 255;
  }
  b.putImageData(d, 0, 0);
  const corteza = mapa(b, 2);
  corteza.wrapS = corteza.wrapT = T.RepeatWrapping;
  return { corteza, ramas: mapa(c, 2) };
}

function materiales(nivel, reloj) {
  const { ramas, corteza } = atlas[nivel] ||= texturas(nivel === 2);
  const madera = new T.MeshStandardMaterial({
    vertexColors: true, roughness: .96, map: corteza, bumpMap: corteza, bumpScale: .0025
  });
  const opciones = { map: ramas, alphaTest: .32, side: T.DoubleSide };
  const depth = new T.MeshDepthMaterial({ ...opciones, depthPacking: T.RGBADepthPacking });
  const mat = new T.MeshLambertMaterial({ ...opciones, vertexColors: true });
  mat.onBeforeCompile = s => {
    s.uniforms.brisa = reloj;
    s.vertexShader = 'uniform float brisa;\nattribute float peso;\n' +
      s.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vec3 mundo = (instanceMatrix * vec4(position,1.)).xyz;
        float fase = dot(mundo,vec3(.49,.31,.26));
        float vaiven = sin(fase + brisa * 1.43) + .29 * sin(fase * 3.1 + brisa * 3.32);
        transformed += vec3(.85,.18,.43) * (peso * vaiven);
      `);
    s.fragmentShader = s.fragmentShader
      .replace('#include <lights_fragment_begin>', '')
      .replace('#include <lights_fragment_maps>', '')
      .replace('#include <normal_fragment_begin>', `
        #include <normal_fragment_begin>
        normal *= faceDirection;
      `)
      .replace('#include <lights_fragment_end>', `
        #ifdef RLR_HOJA
        hojaAlSol();
        #else
        #if NUM_HEMI_LIGHTS > 0
          reflectedLight.indirectDiffuse = diffuseColor.rgb * RECIPROCAL_PI *
            getHemisphereLightIrradiance(hemisphereLights[0],normal);
        #endif
        #if NUM_DIR_LIGHTS > 0
          vec3 l = directionalLights[0].direction;
          float luz = dot(normal,l), vis = 1.;
          #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
            vec3 q=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
            q.z+=directionalLightShadows[0].shadowBias;
            if(receiveShadow && all(greaterThan(q,vec3(0.))) && all(lessThan(q,vec3(1.))))
              vis=mix(1.,texture(directionalShadowMap[0],q),directionalLightShadows[0].shadowIntensity);
          #endif
          reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color *
             (RECIPROCAL_PI * vis * max(0.,luz));
          #if NUM_POINT_LIGHTS > 0
            if(directionalLights[0].color.r<1.) {
              for(int j=0;j<NUM_POINT_LIGHTS;j++){
                IncidentLight punto;
                getPointLightInfo(pointLights[j],-vViewPosition,punto);
                reflectedLight.directDiffuse+=diffuseColor.rgb*punto.color *
                  (RECIPROCAL_PI*max(.12,dot(normal,punto.direction)));
              }
            }
          #endif
          float contra = max(0.,-dot(l,normalize(vViewPosition)));
          float pasa = max(0.,-luz)*.086 + .075*pow(contra,4.);
          vec3 cielo = vec3(.055,.067,.077);
          reflectedLight.indirectDiffuse += directionalLights[0].color * diffuseColor.rgb *
              (cielo + vec3(1.09,1.,.51)*pasa);
        #endif
        #endif
      `)
      .replace('#include <fog_fragment>', `
        #include <fog_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(139.,515.,vFogDepth)*.78);
        #endif
      `);
  };
  mat.userData.hoja = true;
  mat.customProgramCacheKey = () => 'hojas-2';
  return { mat, madera, depth };
}

function datos() { return { p: [], n: [], c: [], uv: [], peso: [], i: [] }; }
function vert(b, p, n, c, u, v, peso = 0) {
  b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.c.push(c.r, c.g, c.b);
  b.uv.push(u, v); b.peso.push(peso);
}
function geo(b, hojas) {
  if (!b.i.length) return;
  const g = new T.BufferGeometry();
  const attr = (nom, a, n) => g.setAttribute(nom, new T.Float32BufferAttribute(a, n));
  attr('position', b.p, 3); attr('normal', b.n, 3); attr('color', b.c, 3);
  attr('uv', b.uv, 2);
  if (hojas) attr('peso', b.peso, 1);
  g.setIndex(b.i);
  g.computeBoundingSphere(); g.boundingSphere.radius += .13;
  return g;
}

function modelo(tipo, fino, R) {
  const b = datos(), f = datos();
  const color = (t, k = 1) => new T.Color(t).multiplyScalar(k);

  function rama(ps, rs, tono, lados = 5, palma = false) {
    let eje, v = 0;
    const lobulos = R(0, 6);
    for (let j = 0; j < ps.length; j++) {
      const p = ps[j], d = ps[Math.min(j + 1, ps.length - 1)].clone()
        .sub(ps[Math.max(0, j - 1)]).normalize();
      if (!eje) eje = Math.abs(d.x) < .85 ? V(1, 0, 0) : V(0, 0, 1);
      const lat = V().crossVectors(d, eje).normalize();
      eje = V().crossVectors(lat, d).normalize();
      if (j) v += ps[j - 1].distanceTo(p) * (palma ? 2.3 : .8);
      const base = b.p.length / 3;
      for (let k = 0; k <= lados; k++) {
        const a = 2 * PI * k / lados;
        const n = eje.clone().multiplyScalar(Math.cos(a)).addScaledVector(lat, Math.sin(a));
        const pliegue = Math.sin(a * 5 + lobulos + j * .15) * (j < 2 && lados > 10 && !palma ? .21 : .055);
        const q = p.clone().addScaledVector(n, rs[j] * (1 + pliegue));
        const tinte = (palma && j % 2 === 0 ? .75 : 1) * (p.y < .07 ? .64 : 1);
        vert(b, q, n, color(tono, (1 + pliegue * 1.8) * tinte * R(.88, 1.13)),
          k / lados * (palma ? 1 : Math.max(.24, Math.round(rs[0] * 9))), v);
        if (j && k) {
          const i = base + k, u = i - lados - 1;
          b.i.push(u - 1, u, i - 1, u, i, i - 1);
        }
      }
    }
  }

  // Una ramilla parte siempre del tallo, con pliegue y caída en la punta.
  function mata(cel, p, ancho, eje, n, tinte, viento, curva = 0, pliegue = 0) {
    const cols = pliegue ? 2 : 1, filas = curva ? (cel === 4 ? 4 : 2) : 1;
    for (let j = 0; j <= filas; j++) {
      const v = j / filas;
      for (let k = 0; k <= cols; k++) {
        const u = k / cols, t = u - .5;
        const q = p.clone().addScaledVector(ancho, t).addScaledVector(eje, v);
        q.y += pliegue * Math.abs(2 * t) - curva * v * v;
        const normal = n.clone().addScaledVector(ancho, t * 1.08).addScaledVector(Y, v * .26 - .11).normalize();
        const i = f.p.length / 3;
        vert(f, q, normal, color(tinte, .67 + .38 * v + .13 * t),
          (cel % 4 + u) / 4, ((cel < 4 ? 1 : 0) + v) / 2, viento * (.05 + v * .95));
        if (j && k) {
          const m = i - cols - 1;
          f.i.push(m - 1, m, i - 1, m, i, i - 1);
        }
      }
    }
  }

  const origen = V(0, -.04, 0);
  const cel = hojas.indexOf(tipo);
  if (tipo === 'alcorque') {
    const aro = (r,y,R,H,c,ny) => {
      const paso=17;
      for(let j=0;j<=paso;j++){
        const a=2*PI*j/paso,n=ny ? Y : dir(a);
        const k=b.p.length/3;
        for(const [d,h] of [[r,y],[R,H]]) {
          const o=punto(origen,a,d,h);
          vert(b,o,n,color(c),.4+o.x*.18,.3+o.z*.07+h*.12);
        }
        if(j)b.i.push(k-2,k-1,k,k-1,k+1,k);
      }
    };
    aro(.56,-.16,.56,.155,0xb5afa3,0);
    aro(.56,.155,.465,.155,0xccc6b8,1);
    aro(.465,.155,.44,.112,0x817665,0);
    aro(.44,.112,0,.112,0x836d4b,1);
  } else if(tipo === 'agave') {
    const n=fino?22:11;
    for(let j=0;j<n;j++){
      const a=j*2.4, lado=dir(a+PI/2), t=j/n;
      const l=R(.76,1.21), alcance=l*(1-t*.84);
      const base=color(0x87a28a,R(.63,1.14));
      for(let i=0;i<=3;i++){
        const u=i/3, w=.161*(1-u*u)*(.64+.45*Math.sin(PI*u));
        const p=punto(origen,a,alcance*u,.064+l*u*(.71+t*.53)-u*u*alcance*.61);
        for (let j=-1;j<=1;j++){
          const q=p.clone().addScaledVector(lado,w*j).addScaledVector(Y,Math.abs(j)*.43*w);
          const normal=dir(a+PI,.32+u).addScaledVector(lado,-j*.34).normalize();
          const k=b.p.length/3;
          const c=color(base,.42+.83*u+Math.abs(j)*.15);
          for(const s of [1,-1])vert(b,q,normal.clone().multiplyScalar(s),c,.56+j*.016,.62+u*.14);
          if(i&&j>-1) b.i.push(k-8,k-2,k,k,k-6,k-8,k-7,k+1,k-1,k+1,k-7,k-5);
        }
      }
    }
  } else if (tipo === 'pasto') {
    for (let i = 0; i < (fino ? 3 : 2); i++) {
      const a = i * (fino ? 1.07 : 1.62);
      mata(6, origen, dir(a).multiplyScalar(1.38), V(R(-.64,.64), R(.66,1.12), R(-.64,.64)),
        dir(a + 1.57, 2.1).normalize(), color(0xffffff), .06);
    }
  } else if (tipo === 'palma') {
    const ps = [], rs = [], n = fino ? 48 : 18;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      ps.push(V(.24 * t + .11 * Math.sin(t * 3), t * 7.35 - .14, -.18 * t * t));
      rs.push(.156 + .156 * Math.exp(-18 * t) + .052 * t + (i % 2) * .012);
    }
    const p = ps[n];
    rama(ps, rs, 0xb3a691, fino ? 13 : 7, true);
    rama([ps[Math.floor(n * .81)], punto(p, 0, 0, -.63), p], [.21, .349, .192], 0x7a6248, 9);
    if(fino) for(let j=0;j<46;j++){
      const a=j*2.4, h=-.14-j*.018;
      rama([punto(p,a,.226,h-.162),punto(p,a,.332,h),punto(p,a,.386,h+.13)],
        [.083,.075,.017],0x86745c,4);
    }
    const hojas = fino ? 40 : 24;
    for (let i = 0; i < hojas; i++) {
      const a = i * 2.4, s = i / hojas, d = dir(a, 1.75 - 2.19 * s).normalize();
      const q = punto(p, a, .12, R(-.04, .17) - .25 * s);
      const eje = d.multiplyScalar(R(1.93, 2.45));
      const lado = dir(a + PI / 2).multiplyScalar(R(1.25, 1.97));
      const tono = [0x8caa55, 0x798d48, 0x667943][Math.floor(3 * s)];
      rama([q, q.clone().addScaledVector(eje, .45)], [.039, .024], 0xb9ad62, fino ? 4 : 3);
      mata(4, q, lado, eje, dir(a, 1 - s).normalize(), color(tono, R(.85, 1.22)),
        .078, .29 + .31 * s, fino ? -.18 : 0);
      const seco = punto(p, a, .247, R(-.8, -.034));
      mata(4, seco, lado.multiplyScalar(.45), dir(a, -3).multiplyScalar(R(.28, .53)),
        dir(a), color(0x9c8765, R(.66, 1.08)), .022);
    }
  } else if (tipo === 'lejos') {
    rama([origen, V(.12, 3.24, .16)], [.16, .066], 0x8b7964, 3);
    for (let i = 0; i < 7; i++) {
      const a = 2.4 * i, q = punto(origen, a, i < 5 ? 1.02 : .49, i < 5 ? 3.11 : 4.21);
      const eje = dir(a, R(.42, 2.8)).normalize().multiplyScalar(3.52);
      mata(7, q.addScaledVector(eje, -.5), dir(a + PI / 2).multiplyScalar(3.37),
        eje, dir(a, .78).normalize(), color(0x789055, R(.79, 1.26)), 0);
    }
  } else if (tipo === 'arbusto' || tipo === 'buganvilia' || tipo === 'monte') {
    const flor = cel === 5;
    for (let i = 0; i < (fino ? 13 : 8); i++) {
      const a = 2.4 * i, d = R(.14, .68);
      const q = punto(origen, a, d, 1.01 - d + R(-.14, .09));
      const r = punto(origen, a, d * .43, q.y * .42);
      if (fino) rama([origen, r, q], [.023, .014, .004], 0x93734c, 3);
      for (let k = 0; k < (fino ? 7 : 4); k++) {
        const o = a + k * 2.4, p = r.clone().lerp(q, R(.05, 1.09));
        const s = fino ? .64 : .91, cual = tipo === 'monte' ? 1 : flor && k % 2 ? 5 : 0;
        mata(cual, p, dir(o + PI / 2).multiplyScalar(s), dir(o, R(-.35, 1.33)).normalize().multiplyScalar(s),
          dir(a, 1.2).normalize(), color(cual === 5 ? 0xbc6a9f : 0x71894b, R(.79, 1.34)), .025);
      }
    }
  } else {
    const euc = cel === 2, pirul = cel === 1, jac = cel === 3;
    // El esqueleto principal comparte alturas, ángulos y radios en ambos niveles.
    const ejeR = semilla(7001+cel*21);
    const H = euc ? 8.45 : pirul ? 5.85 : jac ? 6.48 : 5.44;
    const radio = euc ? 1.59 : pirul || jac ? 2.42 : 1.92;
    const corteza = euc ? 0xcabb9e : pirul ? 0x968264 : 0x9d8f7e;
    const verde = [0x688551, 0x929f5c, 0x859a7b, 0x81915a][cel];
    const bif = euc ? 2.97 : 1.84, desvio = ejeR(-.22, .22);
    const ps = [V(0, -.14, 0), V(.02, .16, .01), V(.087, .48, -.018), V(.092, 1.03, -.055),
      V(.03, bif * .83, desvio * .61), V(-.033, bif + .23, desvio),
      V(.024, bif + .66, desvio * .9), V(.26, H * .65, -.13),
      V(.05, H * .81, -.28), V(-.18, H * .88, -.15)];
    const rs = [.285, .212, .177, .151, .142, .153, .124, .077, .036, .012];
    rama(ps, rs, corteza, fino ? 16 : 7);
    if (fino) for (let k = 0; k < 7; k++) {
      const a = k * .9;
      rama([punto(ps[2], a, .077, R(-.14, .1)), punto(origen, a, .17, .124), punto(origen, a + .2, R(.25,.39), .006)],
        [.072, .073, .018], corteza, 6);
    }
    // Bifurcaciones de tres órdenes. La copa del pirul vuelve a caer.
    const n = euc ? 10 : 9;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), a = i * 2.4 + ejeR(-.5, .5);
      const p = ps[Math.min(8,Math.floor(4.77 + t * 4.03))];
      const d = radio * (1 - .71 * t * t) * ejeR(.71, 1.04);
      const h = (euc ? .49 : .56) * H + t * H * (euc ? .41 : .31) + ejeR(-.15, .26);
      const fin = punto(p, a, d, h - p.y);
      const m = punto(p, a + ejeR(-.51, .53), d * ejeR(.23, .45), (h - p.y) * ejeR(.5, .81));
      const r = (1 - .56 * t) * R(.072,.106);
      rama([p, m, punto(m.clone().lerp(fin, .46), a + 1.4, .13, .028), fin],
        [r, r * .72, r * .48, .011], corteza, fino ? 7 : 4);
      const ramas = fino ? 5 : 4, horquilla = semilla(1321+i*332+cel);
      for (let j = 0; j < ramas; j++) {
        const ang = a + horquilla(-.4, .4) + j * 2.4;
        const o = j === 0 ? m : fin;
        const p1 = punto(o, ang, horquilla(.25, .92), horquilla(-.18, .69));
        const curva = fino ? punto(o.clone().lerp(p1, .45), ang + 1.2, .12, .086) : o.clone().lerp(p1,.63);
        if (fino) rama([o, curva, p1], [.024, .016, .004], corteza, 4);
        else rama([o, p1], [.029, .006], corteza, 3);
        const luz = (j === 0 ? .69 : 1) * (.82 + .26 * t) * R(.86, 1.31);
        const tono = R() < .029 ? 0x94864c : verde, puntas=[];
        for (let k = 0; k < (fino ? 15 : 6); k++) {
          const base = k % 2 ? p1 : curva;
          const u = ang + k * 2.4, v = pirul ? R(-3.6,.24) : euc ? R(-2.41,.36) : R(-.85, 1.89);
          const s = (fino ? R(.54, .82) : R(.79, 1.19)) * (euc || pirul ? 1.19 : 1);
          if (fino && k<4) {
            const q=punto(base,u,R(.13,.385),R(-.18,.23));
            rama([base,q],[.007,.0027],corteza,3);
            puntas.push(q);
          }
          const ext=fino?puntas[k%4]:base;
          const rad = dir(u, v).normalize().multiplyScalar(s);
          const lado = dir(u + PI / 2, R(-.49, .49)).normalize().multiplyScalar(s * R(.83, 1.17));
          const normal = dir(a, (h / H - .65) * 3.4 + .44).addScaledVector(dir(u, v * .22), .66).normalize();
          const tinte = color(tono, luz * R(.75, 1.37));
          if (jac && j > 0 && R() < .2) tinte.set(0xac93d6);
          mata(cel, ext, lado, rad, normal, tinte, .031, fino && k % 4 === 1 ? .13 : 0, fino ? -.064 : 0);
        }
      }
    }
  }
  return [geo(b, false), geo(f, true)];
}

export function vegetacion({ azar, nivel }) {
  const alta = nivel === 2, reloj = { value: 0 }, R = semilla(1831);
  const grupos = new Map(), prototipos = new Map(), semillas = new Map();
  let barrio = false;
  // Se conserva el consumo de azar al crear por primera vez cada variante.
  function inicia(tipo, k) {
    if (semillas.has(tipo + k)) return;
    let n = 0;
    if (tipo === 'arbusto') n = (alta ? 760 : 360) + (barrio || semillas.size ? 0 : 564);
    if (tipo === 'palma') n = (alta ? 1204 : 791) + (semillas.has('palma') ? 0 : 232);
    if (tipo === 'pasto') n = 376;
    let seed = 2153;
    for (let i = 0; i < n; i++) seed = Math.imul(seed, 31) + (azar() * 65536 | 0) | 0;
    semillas.set(tipo + k, seed);
    if (!semillas.has(tipo)) semillas.set(tipo, seed);
  }
  function pon(tipo, x, z, y, s, sy, color, ang) {
    const paso = tipo === 'lejos' ? 293 : tipo === 'pasto' ? 24 : tipo === 'agave' || tipo==='monte' ? 44 : 34;
    const sector = tipo === 'alcorque' ? 'campus' : Math.floor((x+7)/paso) + '/' + Math.floor((z+4)/paso);
    const clave = tipo + sector;
    if (!grupos.has(clave)) grupos.set(clave, { tipo, lista: [], centro: V() });
    const { lista, centro } = grupos.get(clave);
    const p = V(x, y, z), m = new T.Matrix4().makeRotationY(ang);
    m.scale(V(s, s * sy, s * (tipo === 'alcorque' ? 1 : R(.87, 1.14)))).setPosition(p);
    lista.push([m, color]); centro.add(p);
  }
  function planta(base, x, z, y, s, sy, especie, color = 0xffffff) {
    const k = Math.floor(azar() * (base === 'pasto' ? 1 : alta ? 3 : 2));
    inicia(base, k);
    const a = azar() * 2 * PI + .24 * x - z * .71;
    const c = new T.Color(color).multiplyScalar(.84 + .36 * azar());
    c.r *= .91 + .22 * azar(); c.b *= .89 + .21 * azar();
    if(s && (y===0 || y===-.5) && hojas.indexOf(base)>=0 && hojas.indexOf(base)<5) {
      pon('alcorque',x,z,y===0?0:-.464,1,1,c,0);
    }
    if(s)pon(especie || base, x, z, y, s, sy, c, a);
  }
  function arbol(x, z, y = 0, s = 1, especie) {
    const tipo = especie || ['ficus','jacaranda','ficus','pirul','ficus'][Math.floor(azar() * 5)];
    planta(y === .9 ? 'ficus' : tipo, x, z, y, s * (.93 + .14 * azar()), .95 + .12 * azar());
  }
  function palma(x, z, y = 0, s = 1) {
    planta('palma', x, z, y, s * (.94 + .12 * azar()), .92 + .17 * azar());
  }
  function arbusto(x, z, y = 0, s = .7, tipo) {
    const seco = y < -.6 || y > 2 && y < 3.5;
    const flor = !seco && (y > .5 && x < 0 || x > 53 && z < 10 && z > -7);
    const monte = Math.sin(x*14.12 + z*9.9) > .69 ? 'agave' : 'monte';
    planta('arbusto', x, z, y, s, .83 + .33 * azar(), tipo || (seco ? monte : flor ? 'buganvilia' : 'arbusto'),
      seco ? (R() < .53 ? 0xffdfbc : 0xfff2ce) : 0xffffff);
  }
  function vecino(tipo, x, z, y, s, color = 0xffffff) {
    barrio = true;
    pon(tipo, x, z, y, s, R(.82, 1.19), new T.Color(color).multiplyScalar(R(.8, 1.25)), R(0, 6.28));
  }
  function matas(puntos, seco) {
    for (const [x, y, z] of puntos) {
      const k = mancha(x, z), h = azar(), t = azar();
      const tono = seco ? t < .32 ? 0xe3c788 : t < .76 ? 0xcbb375 : 0xb3a369 :
        t < .5 ? 0x849446 : 0x89a754;
      const s = seco ? (.18 + h * .23) * (.48 + .85 * k) : .077 + h * .092;
      const visible = !seco || k + .26 * t > .372;
      planta('pasto', x, z, y, visible ? s * 1.27 : 0, .48, null, tono);
      if (!visible) continue;
      if (seco) for (let i = 0; i < (alta ? 1+k*4 : k*2); i++) {
        const a = R(0, PI * 2), r = R(.05, .59);
        vecino('pasto', x + r * Math.cos(a), z + r * Math.sin(a), y, s * R(.53, .96), tono);
      }
    }
  }
  function malla() {
    const raiz = new T.Group(); raiz.name = 'Vegetación · campus';
    const { mat, madera, depth } = materiales(nivel, reloj);
    for (const { tipo, lista, centro } of grupos.values()) {
      centro.divideScalar(lista.length);
      const fondo = tipo === 'lejos', pasto = tipo === 'pasto';
      function nivelDetalle(fino) {
        const clave = tipo + fino;
        if (!prototipos.has(clave))
          prototipos.set(clave, modelo(tipo, fino, semilla(semillas.get(tipo) || 127)));
        const g = new T.Group();
        prototipos.get(clave).forEach((geo, hojas) => {
          if (!geo) return;
          const m = new T.InstancedMesh(geo, hojas ? mat : madera, lista.length);
          m.name = tipo + (hojas ? ' · copa' : ' · tronco');
          lista.forEach(([M, c], i) => {
            m.setMatrixAt(i, M);
            if (hojas) m.setColorAt(i, c);
          });
          m.castShadow = !pasto && !fondo;
          m.receiveShadow = !fondo;
          if (hojas) m.customDepthMaterial = depth;
          m.userData.sinAO = !!hojas || fondo || !fino || tipo==='monte' || tipo==='agave';
          // La caja se mantiene estrecha en hileras largas. También sirve para la cámara del sol.
          m.computeBoundingBox();
          const caja=new T.Box3();
          m.intersectsFrustum=fr=>fr.intersectsBox(caja.copy(m.boundingBox).applyMatrix4(m.matrixWorld));
          g.add(m);
        });
        return g;
      }
      if (fondo || tipo === 'alcorque' || !alta && !pasto) raiz.add(nivelDetalle(false));
      else {
        const lod = new T.LOD(); lod.position.copy(centro);
        const agrega = (g, d) => { g.position.copy(centro).negate(); lod.addLevel(g, d, .1); };
        agrega(nivelDetalle(alta), 0);
        agrega(pasto ? new T.Group() : nivelDetalle(false), pasto ? 47 : 33);
        raiz.add(lod);
      }
    }
    return raiz;
  }
  function viento(t) { reloj.value = t; }
  return { arbol, palma, arbusto, vecino, matas, malla, viento };
}
