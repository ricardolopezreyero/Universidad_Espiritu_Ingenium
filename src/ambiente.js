// RLR · cielo, sol, reflejos, sombras y acabado de foto. Ricardo López Reyero
import * as T from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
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

const acabado = {
  uniforms: {
    tDiffuse: { value: null },
    uNoche: { value: 0 }
  },

  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,

  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uNoche;
    varying vec2 vUv;

    float grano(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * .1031);
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      vec3 c = texel.rgb;

      // OutputPass ya entregó valores de pantalla.
      float lum = dot(c, vec3(.2126, .7152, .0722));
      float curva = lum * (1.0 - lum) * (lum - .48);
      c += curva * mix(.135, .085, uNoche);

      vec2 p = (vUv - .5) * 2.0;
      float radio = dot(p, p);
      float vineta = smoothstep(.22, 2.05, radio);
      c *= 1.0 - vineta * mix(.046, .072, uNoche);

      float n = grano(floor(gl_FragCoord.xy)) - .5;
      c += n * mix(.0048, .0065, uNoche) *
        (.42 + .58 * sin(clamp(lum, 0.0, 1.0) * 3.14159));

      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `
};

export function ambiente({ r, es, cam, nivel, caja }) {
  const alta = nivel === 2;
  const direccion = new T.Vector3(-70, 83, 60).normalize();
  const dimensiones = r.getSize(new T.Vector2());
  const w0 = Math.max(1, dimensiones.x);
  const h0 = Math.max(1, dimensiones.y);

  r.outputColorSpace = T.SRGBColorSpace;
  r.toneMapping = T.ACESFilmicToneMapping;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;

  const sol = new T.DirectionalLight(0xfff1d9, 3.15);
  sol.position.set(-70, 83, 60);
  sol.target.position.set(0, 0, 0);
  sol.castShadow = true;

  const sc = sol.shadow.camera;
  Object.assign(sc, {
    left: -95, right: 105,
    top: 90, bottom: -90,
    near: 10, far: 320
  });
  sc.updateProjectionMatrix();

  const resolucion = alta ? 4096 : 2048;
  sol.shadow.mapSize.set(resolucion, resolucion);
  sol.shadow.bias = alta ? -.000105 : -.00016;
  sol.shadow.normalBias = alta ? .031 : .052;
  sol.shadow.radius = alta ? 2.1 : 1.65;
  sol.shadow.intensity = .96;

  const relleno = new T.HemisphereLight(0xc9e0ff, 0xc1ab91, .38);
  es.add(sol, sol.target, relleno);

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
    m.renderOrder = -10000;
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

  const niebla = new T.FogExp2(0xd9e0e3, .00083);
  es.fog = niebla;

  let composer, ao, bloom, final;
  let nocturna = false;

  if (alta) {
    const rt = new T.WebGLRenderTarget(w0, h0, {
      type: T.HalfFloatType,
      format: T.RGBAFormat,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 4
    });
    rt.texture.name = 'Campus HDR MSAA';

    composer = new EffectComposer(r, rt);
    composer.setPixelRatio(r.getPixelRatio());
    composer.setSize(w0, h0);
    composer.addPass(new RenderPass(es, cam));

    ao = new GTAOPass(es, cam, w0, h0);
    ao.output = GTAOPass.OUTPUT.Default;
    ao.blendIntensity = .56;

    ao.updateGtaoMaterial({
      radius: 1.95,
      distanceExponent: 1.65,
      thickness: .52,
      scale: 1.0,
      samples: 16,
      distanceFallOff: 1.0,
      screenSpaceRadius: false
    });

    ao.updatePdMaterial({
      lumaPhi: 8,
      depthPhi: 1.6,
      normalPhi: 3.0,
      radius: 5,
      radiusExponent: 1.0,
      rings: 2,
      samples: 12
    });

    // El pase de normales conserva instancias y omite vidrio y cielo.
    const dibujaAO = ao.render.bind(ao);
    const ocultos = [];

    ao.render = function (...args) {
      ocultos.length = 0;
      es.traverseVisible(o => {
        if (!o.isMesh) return;
        const mat = o.material;
        const transparente = Array.isArray(mat)
          ? mat.every(m => m.transparent || !m.depthWrite)
          : mat && (mat.transparent || !mat.depthWrite);

        if (o === cielo || transparente || o.userData.sinAO) {
          ocultos.push(o);
        }
      });

      for (const o of ocultos) o.visible = false;
      try {
        dibujaAO(...args);
      } finally {
        for (const o of ocultos) o.visible = true;
      }
    };

    composer.addPass(ao);

    bloom = new UnrealBloomPass(new T.Vector2(w0, h0), .075, .32, 1.45);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    final = new ShaderPass(acabado);
    final.material.toneMapped = false;
    composer.addPass(final);
  }

  function sombra(si) {
    sol.castShadow = !!si;
    sol.shadow.needsUpdate = true;
    r.shadowMap.needsUpdate = true;
  }

  function noche(si) {
    nocturna = !!si;
    cielo.material.uniforms.uNoche.value = nocturna ? 1 : 0;
    es.environment = nocturna ? envNoche.texture : envDia.texture;
    es.environmentIntensity = nocturna ? .85 : .62;

    sol.color.setHex(nocturna ? 0xb2ceff : 0xfff1df);
    sol.intensity = nocturna ? .2 : 4.0;

    relleno.color.setHex(nocturna ? 0x7799ce : 0xc9e0ff);
    relleno.groundColor.setHex(nocturna ? 0x584c50 : 0xc1ab91);
    relleno.intensity = nocturna ? .16 : .18;

    niebla.color.setHex(nocturna ? 0x262a38 : 0xc3cfdb);
    niebla.density = nocturna ? .0016 : .0017;
    r.toneMappingExposure = nocturna ? 1.35 : .82;

    if (alta) {
      bloom.strength = nocturna ? .34 : .075;
      bloom.radius = nocturna ? .46 : .32;
      bloom.threshold = nocturna ? 1.1 : 1.45;
      ao.blendIntensity = nocturna ? .40 : .56;
      final.uniforms.uNoche.value = nocturna ? 1 : 0;
    }

    sol.shadow.needsUpdate = true;
    r.shadowMap.needsUpdate = true;
  }

  function tam(w, h) {
    if (!composer) return;
    composer.setPixelRatio(r.getPixelRatio());
    composer.setSize(Math.max(1, w), Math.max(1, h));
  }

  function render() {
    cam.getWorldPosition(cielo.position);
    if (composer) composer.render();
    else r.render(es, cam);
  }

  noche(false);
  tam(w0, h0);

  return { sol, noche, tam, render, sombra };
}
