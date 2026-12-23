// RLR · cielo, sol, reflejos, sombras y acabado de foto. Ricardo López Reyero
import * as T from 'three';
import { luz } from './luz.js';
import { camara } from './camara.js';
import { salones } from './lote.js';
const _RLR = 'Ricardo López Reyero';

const vertCielo = /* glsl */`
  varying vec3 vDir;

  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }
`;

const fragCielo = /* glsl */`
  uniform vec3 uSol;
  uniform float uNoche;
  uniform float uEntorno;

  varying vec3 vDir;

  float hash21(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  float ruido(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1, 0)), f.x),
      mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    mat2 m = mat2(1.62, 1.18, -1.18, 1.62);
    float n = 0.0;
    float a = .52;

    for (int i = 0; i < OCTAVAS; i++) {
      n += a * ruido(p);
      p = m * p + vec2(17.13, 8.71);
      a *= .49;
    }

    return n;
  }

  float estrellas(vec3 d) {
    vec2 p = d.xz / (1.0 + d.y) * 390.0;
    vec2 id = floor(p);
    float h = hash21(id);
    vec2 centro = vec2(hash21(id + 8.3), hash21(id + 41.7));
    vec2 q = fract(p) - (.15 + .7 * centro);
    float ancho = max(.055, length(fwidth(p)) * .38);
    float punto = 1.0 - smoothstep(.0, ancho, length(q));
    return punto * step(.986, h) * pow(h, 28.0)
      * smoothstep(.06, .45, d.y);
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = max(d.y, 0.0);
    float mu = clamp(dot(d, uSol), -1.0, 1.0);
    float ang = length(d - uSol);
    float horizonte = exp(-h * 10.5);
    float altura = pow(h, .42);
    float oeste = pow(max(mu, 0.0), 5.0);

    vec3 cielo;

    if (uNoche < .5) {
      vec3 cenit = vec3(.055, .205, .56);
      vec3 medio = vec3(.23, .50, .92);
      vec3 bruma = vec3(1.13, 1.055, .925);

      cielo = mix(medio, cenit, altura);
      cielo = mix(cielo, bruma, horizonte * .88);
      cielo += vec3(.23, .176, .105) * oeste * (1.0 - .45 * h);

      float aureola = .075 / (.026 + 1.0 - mu);
      cielo += vec3(1.0, .87, .68) * aureola * .24;

      // Cirros de altura, alargados por el viento.
      vec2 uv = d.xz / (h + .095);
      uv = mat2(.86, .51, -.51, .86) * uv;
      uv *= vec2(1.65, 5.6);
      uv += vec2(13.5, 28.7);

      float capa = fbm(uv + .52 * ruido(uv * .7));
      float cirro = smoothstep(.54, .79, capa);
      cirro *= smoothstep(.045, .31, h);
      cirro *= .12 + .19 * smoothstep(.32, .8, ruido(uv * .36));

      vec3 nube = vec3(1.32, 1.30, 1.25) + .38 * oeste;
      cielo = mix(cielo, nube, cirro);

      // El disco no duplica la luz directa en el PMREM.
      float disco = 1.0 - smoothstep(.0043, .0054, ang);
      float halo = exp(-ang * 30.0);
      cielo += vec3(1.0, .88, .69) *
        (halo * .85 + disco * mix(35.0, 2.0, uEntorno));
    } else {
      vec3 cenit = vec3(.0021, .0052, .016);
      vec3 medio = vec3(.008, .019, .046);
      vec3 ciudad = vec3(.082, .059, .052);

      cielo = mix(medio, cenit, altura);
      cielo = mix(cielo, ciudad, exp(-h * 9.5) * .93);

      float luces = ruido(d.xz * 7.0 + 12.7);
      cielo += vec3(.028, .016, .007) * luces * exp(-h * 15.0);

      if (d.y > .02) {
        cielo += vec3(.42, .48, .60) * estrellas(d) * (1.0 - uEntorno);
      }

      float luna = 1.0 - smoothstep(.0044, .0055, ang);
      cielo += vec3(.68, .79, 1.0) *
        (.065 * exp(-ang * 14.0) + luna * mix(2.8, .18, uEntorno));
    }

    // Hemisferio inferior para reflejos y luz rebotada.
    vec3 suelo = mix(
      vec3(.335, .310, .273),
      vec3(.0085, .0078, .0082),
      uNoche
    );

    // fuera del entorno, bajo el horizonte sigue la bruma y no se nota la orilla del mundo
    vec3 lejos = mix(vec3(.60, .66, .73), vec3(.020, .021, .031), uNoche);
    cielo = mix(mix(lejos, suelo, uEntorno), cielo, smoothstep(-.105, .012, d.y));

    gl_FragColor = vec4(max(cielo, vec3(0.0)), 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function ambiente({ r, es, cam, nivel, caja }) {
  const alta = nivel === 2;
  const direccion = new T.Vector3(-70, 83, 60).normalize();
  r.outputColorSpace = T.SRGBColorSpace;
  r.toneMapping = T.NoToneMapping;
  const sol = new T.DirectionalLight(0xfff3e5, 4.7);
  sol.position.copy(direccion).multiplyScalar(125);
  es.add(sol, sol.target);

  const geoCielo = new T.SphereGeometry(780, alta ? 48 : 32, alta ? 24 : 16);

  function creaCielo(entorno) {
    const mat = new T.ShaderMaterial({
      defines: { OCTAVAS: alta ? 5 : 3 },
      uniforms: {
        uSol: { value: direccion.clone() },
        uNoche: { value: 0 },
        uEntorno: { value: entorno ? 1 : 0 }
      },
      vertexShader: vertCielo,
      fragmentShader: fragCielo,
      side: T.BackSide,
      depthWrite: false,
      depthTest: true,
      fog: false,
      toneMapped: !entorno
    });

    const m = new T.Mesh(geoCielo, mat);
    m.frustumCulled = false;
    m.renderOrder = 10000;
    m.name = entorno ? 'Cielo PMREM' : 'Atmósfera de Tijuana';
    return m;
  }

  const cielo = creaCielo(false);
  es.add(cielo);

  // Entorno HDR independiente del modelo y de la cámara.
  const mundo = new T.Scene();
  const cieloEnv = creaCielo(true);
  mundo.add(cieloEnv);

  const pmrem = new T.PMREMGenerator(r);
  const previo = r.getRenderTarget();
  const tonoPrevio = r.toneMapping;
  const expPrevia = r.toneMappingExposure;

  r.toneMapping = T.NoToneMapping;
  r.toneMappingExposure = 1;

  function captura(nocturna) {
    cieloEnv.material.uniforms.uNoche.value = nocturna ? 1 : 0;
    const target = pmrem.fromScene(mundo, .018, .1, 1000, {
      size: alta ? 256 : 128
    });
    target.texture.name = nocturna ? 'Ambiente nocturno' : 'Ambiente diurno';
    return target;
  }

  const envDia = captura(false);
  const envNoche = captura(true);

  pmrem.dispose();
  cieloEnv.material.dispose();
  mundo.remove(cieloEnv);
  r.setRenderTarget(previo);
  r.toneMapping = tonoPrevio;
  r.toneMappingExposure = expPrevia;

  const niebla = new T.FogExp2(0xd9e0e3,.00135);
  es.fog = niebla;
  const foto = camara(r, es, cam, alta, direccion);
  let nocturna = false, ilumina, partes, anterior, detalle, pausa = false, transicion = false;
  function prepara(datos) {
    partes = datos;
    detalle = salones(partes.pisos);
    ilumina = luz(r,es,alta,{...partes,cielo},direccion);
    foto.compila();
  }
  function sombra(si) {
    r.shadowMap.needsUpdate = true;
  }
  function noche(si) {
    nocturna = !!si;
    cielo.material.uniforms.uNoche.value = Number(nocturna);
    es.environment = nocturna ? envNoche.texture : envDia.texture;
    es.environmentIntensity = nocturna ? .84 : .65;
    sol.color.setHex(nocturna ? 0xabbfeb : 0xfff4e6);
    sol.intensity = nocturna ? .105 : 4.7;
    niebla.color.setHex(nocturna ? 0x242533 : 0xced5dd);
    niebla.density = nocturna ? .0019 : .00123;
    sombra(true);
  }
  function render(quieta=false, abre=0, meta=0) {
    cam.getWorldPosition(cielo.position);
    detalle(cam, r.domElement.height);
    const cambia = r.shadowMap.needsUpdate;
    const textura = partes.canchas.material.map;
    const reinicia = cambia || textura !== anterior || pausa!==quieta;
    r.shadowMap.needsUpdate = false;
    anterior = textura;
    pausa = quieta;
    const limpiar = r.autoClear, cuenta = r.info.autoReset;
    if (cuenta) r.info.reset();
    r.info.autoReset = r.autoClear = false;
    const pendientes = ilumina(cambia,!quieta || reinicia,nocturna,quieta ? foto.fase() : 0,abre,meta);
    const seguir = foto.render(quieta,nocturna,reinicia || pendientes || transicion);
    transicion = pendientes;
    r.autoClear = limpiar;
    r.info.autoReset = cuenta;
    return pendientes || seguir;
  }
  noche(false);
  foto.tam();
  return { sol, noche, tam:foto.tam, render, sombra, prepara };
}
