# Universidad Espíritu Ingenium (UEI)

**Ver en vivo: [universidad.capitaltorreon.com](https://universidad.capitaltorreon.com)**

> *"Formamos mentes brillantes, corazones conscientes y manos transformadoras."*

<img src="imagenes/01-campus-tres-torres.png" width="720" alt="Campus de tres torres de Universidad Espíritu Ingenium" />

Universidad boutique de lujo, con misión holística, en **Tijuana, Baja California**.
Dominio: **universidadespirituingenium.com**

Este repositorio guarda **la idea original completa** (junio 2025) tal como Ricardo López Reyero la concibió, para que sirva de base mientras el proyecto se transforma. Nada de la idea original se reescribió: lo que es nuevo o es comentario está en archivos aparte y marcado como tal.

---

## Estado actual — diciembre 2026

**Ya hay terreno.** Ricardo encontró un terreno en Tijuana **con licencia de universidad y de colegio**, cerca de **Swiss Academy** (cliente de SuperLeads). Detalle en [`docs/04-terreno-tijuana-2026.md`](docs/04-terreno-tijuana-2026.md).

**Ya hay página.** El home cuenta el objetivo. El [Proyecto 1](https://universidad.capitaltorreon.com/proyecto-1) analiza la primera propiedad: cuántos estudiantes la pagan, cuántos caben, modelo 3D, terreno medido, mercado, inversionista, dinero de arranque y riesgos. Es privado y se abre con Login.

**Ya hay borrador para revisar.** [Borrador](https://universidad.capitaltorreon.com/proyecto-1/borrador/): cuántos estudiantes caben y qué lo limita, mapa de la ciudad, modelo 3D con personas, carreras y precios, dinero con dos inversionistas y las doce cláusulas del fideicomiso. [Preguntas](https://universidad.capitaltorreon.com/proyecto-1/preguntas/): lo que falta saber, se contesta en la misma página y se guarda solo. También son privados.

**Ya hay propuesta de trato.** [El trato](https://universidad.capitaltorreon.com/proyecto-1/sociedad/): qué pone y qué gana cada parte, con condiciones que se mueven. Es privado.

**Ya hay estudio de población.** [Población](https://universidad.capitaltorreon.com/proyecto-1/poblacion/): habitantes, edades, nacimientos, quiénes cumplirán 18 años, estudiantes por universidad y carrera, la zona y el ingreso, con datos del INEGI, CONAPO y ANUIES. Es privado.

---

## La idea original en una página

**Manifiesto**
> «Eres conciencia infinita expresándose a través de un cuerpo temporal; estudia con la mente, sirve con el corazón y cada día tu luz elevará al mundo.»

**Solo tres carreras**, súper especializadas, con maestrías y doctorados:
| Carrera | Enfoque |
|---|---|
| Ingeniería Industrial | Industria 4.0, robótica y logística fronteriza |
| Licenciatura en Educación | Neurodidáctica, tecnología educativa, mindfulness |
| Licenciatura en Administración y Negocios | Estrategia consciente, finanzas regenerativas, emprendimiento global |

**Experiencia del alumno**
- Bilingüe, con bootcamps de programación para todos, todo el tiempo.
- Salones especiales: monitores verticales, mesas que se inclinan, buenas sillas, gran proyector para quien transmite, máquina de agua y café en el salón, baños muy cerca.
- Laboratorios de ensueño, biblioteca enorme, *"abundancia en las instalaciones para que nuestros hijos creen abundancia en el mundo"*.

**Campus soñado** — tres torres de doce pisos en el Hipódromo Agua Caliente: laboratorios STEAM, aulas inteligentes, salas de meditación, teatro de 1,500 butacas, lago propio, helipuertos y un parque con muchos árboles.

<img src="imagenes/02-teatro-1500-butacas.png" width="720" alt="Teatro de 1,500 butacas" />

**Avión Piaggio Avanti EVO** — para mover artistas y oradores entre los teatros de los campus y compartir conocimiento.

**Por qué Tijuana**
- ~320,000 habitantes por universidad con RVOE (la ciudad #1 de las 9 analizadas). *Revisado en dic 2026: no se sostiene. ANUIES cuenta 77 instituciones en 2022, una por cada ~26,000 habitantes; ver [`docs/05`](docs/05-puntos-por-revisar.md).*
- Ingreso familiar medio > $25,000 MXN/mes.
- La industria maquiladora y de exportación pide al menos 6,000 profesionistas nuevos al año.

**Números del plan original** (ver [`docs/02-modelo-financiero.md`](docs/02-modelo-financiero.md))
- Inversión campus ≈ $250 M MXN · 70 % deuda / 30 % capital · crédito puente de $90 M con Banco Inmobiliario Mexicano.
- 6,000 lugares · colegiatura $6,000 MXN × 12 meses.
- Ocupación 50 % → 70 % → 100 % · ingreso estable ≈ $360 M/año · EBITDA 40 %.
- Captación: 500 prospectos diarios, 9 piezas de campaña, lista de espera con fee no reembolsable.

**Salida y escalamiento**
- Años 0–3: consolidar Tijuana.
- Años 4–6: replicar las "torres de luz" en Iztapalapa, León y Juárez.
- Años 7–10: FIBRA educativa, opción de listar en Bolsa, expansión a Lima, Medellín y Guayaquil.

---

## Estructura del repositorio

```
├── README.md                          ← este archivo
├── docs/
│   ├── 01-documento-original.md       ← transcripción textual del Word (con imágenes)
│   ├── 02-modelo-financiero.md        ← explicación de los dos Excel
│   ├── 03-historial-del-proyecto.md   ← línea de tiempo: qué se hizo y cuándo
│   ├── 04-terreno-tijuana-2026.md     ← el terreno nuevo (dic 2026)
│   └── 05-puntos-por-revisar.md       ← inconsistencias detectadas (no modifican el original)
├── original/                          ← archivos originales, sin tocar
│   ├── Universidad Espíritu Ingenium.docx
│   ├── Universidad Espíritu Ingenium.pdf      (mismo Word, en PDF para verlo en GitHub)
│   ├── Universidad Espiritu Ingenium_Modelo.xlsx
│   └── UEI_Planeacion_Credito_120S.xlsx
├── imagenes/
│   ├── 01-campus-tres-torres.png
│   ├── 02-teatro-1500-butacas.png
│   ├── 03-avion-piaggio-avanti-evo.png        (foto del fabricante, referencia)
│   └── 04-logo-superleads.png
└── datos/                             ← cada hoja de Excel exportada a CSV
    ├── modelo_Timeline120.csv
    ├── modelo_Inputs.csv
    ├── modelo_Summary.csv
    ├── modelo_CapEx.csv
    └── credito_PagoSemanal120.csv
```

## Dónde vivía cada cosa antes de este repo
| Material | Ubicación de origen |
|---|---|
| Word, Excel e imágenes | Dropbox: `/aaaProyectos Actuales/zzz Pasados : Otros/Universidad Espíritu Ingenium/` |
| Tarea "Espíritu Ingenium" | Notion → Tareas Generales (estatus: Archivada) |
| Subcuenta "Universidad Espíritu Ingenium" | CRM SuperLeads (edu.superleads.mx) — creada 25-jun-2025, eliminada 7-oct-2025 |

<details><summary>Cómo está hecho</summary>

- `publico/`: home y cascarón del Proyecto 1. `src/modelo.js`: crédito, cupo, arranque y corrida del inversionista. `src/edificio.js` arma el modelo 3D con `lote.js` (junta piezas en una malla), `materiales.js` (texturas procedurales), `ambiente.js` (cielo, sol, sombras y acabado), `fachada.js` (vidrio y cancelería), `vegetacion.js`, `autos.js`, `barrio.js`, `mobiliario.js`, `canchas.js` y `vida.js` (gente y coches que se mueven). `luz.js`, `sondas.js` y `camara.js` llevan la iluminación, los reflejos y el acabado de foto; `personas.js` arma a los estudiantes y `huellas.js` las marcas de uso. Los coches son ocho modelos propios 2025–2027 sin marca: `coches-modelos.js` (forma), `coches-malla.js`, `coches-acabado.js` (pintura y cristal), `coches-cabina.js`, `coches-ruedas.js` y `coches-detalle.js`. Vistas de cerca: estacionamiento, a pie de cancha, terraza y entrada. No usa fotos ni archivos externos. `src/borrador.js`: borrador y preguntas. `src/grafica.js`: gráficas de líneas, columnas y barras con globo y tabla de números.
- `worker.js`: entrega el expediente solo con [Login de la casa](https://login.capitaltorreon.com) y correo en la lista. Dos roles: `todo` ve el expediente; `borrador` ve solo el borrador, la población y las preguntas. Para sumar personas: `privado/acceso.json` (`{ correo: rol }`) y `npm run expediente -- --sin-fotos`.
- Las respuestas se guardan en KV (`resp:<id>`), con sus diez versiones anteriores.
- El expediente (precio, avalúo, fotos, geometría) **no está en este repo**: vive en KV y en la carpeta local `privado/`. Se sube con `npm run expediente`.
- `npm run prueba` revisa el modelo · `npm run prueba-paginas` revisa permisos, guardado y páginas con la vista local encendida · `npm run dev` abre la vista local en el puerto 8847 · `npm run desplegar` publica.

</details>

---

**Autor:** Ing. Ricardo López Reyero · Founder Comercial de SuperLeads.mx · Ricardo@SuperLeads.mx
