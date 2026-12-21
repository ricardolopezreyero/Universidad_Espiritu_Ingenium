// RLR · decisión: opciones y etapas del Proyecto 1. Ricardo López Reyero
import { $$, entrar } from './acceso.js';
import { barras } from './grafica.js';
const _RLR = 'Ricardo López Reyero', _k = 'EYE', _rev = 181220;
entrar('/api/decision', (D) => $$('[data-g]').forEach((el) => barras(el, D.graficas[el.dataset.g].filas)));
