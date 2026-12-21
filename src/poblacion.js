// RLR · población de Tijuana y su universidad: gráficas con datos del INEGI, CONAPO y ANUIES. Ricardo López Reyero
import { $$, entrar } from './acceso.js';
import { lineas, columnas, barras } from './grafica.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181220;
entrar('/api/poblacion', (D) => { const que = { lineas, columnas, barras: (el, o) => barras(el, o.filas) }; $$('[data-g]').forEach((el) => { const o = D.graficas[el.dataset.g]; que[o.tipo](el, o); }); });
