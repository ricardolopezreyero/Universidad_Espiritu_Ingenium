# Modelo financiero original (junio 2025)

Hay dos Excel en `original/`. Cada hoja está también exportada a CSV en `datos/` para poder leerla o programar con ella. Aquí se describe qué contiene cada uno **tal como está**, sin corregir.

---

## 1. `Universidad Espiritu Ingenium_Modelo.xlsx`

Fecha del archivo: 22 de junio de 2025. Cuatro hojas.

### Hoja `Inputs` — supuestos
| Parámetro | Valor |
|---|---|
| Start_Date (arranque del modelo) | 2025-07-01 |
| Classes_Start1 / 2 / 3 | 2026-09-13 · 2027-09-13 · 2028-09-13 |
| Capacity | 10,000 alumnos |
| %Occ_Cycle1 / Cycle2 | 50 % / 70 % |
| Tuition_Month | $6,000 MXN |
| Months_Billed | 12 |
| Week_Fee_Low / High | $1,500 / $3,000 |
| Week_Mix_High | 30 % |
| Lead_Cost | $100 MXN |
| Close_Rate | 17 % |
| Margin_% | 44 % |
| CapEx_Remodel | $60,000,000 |
| CapEx_Start | 2026-01-01 |

### Hoja `Timeline120` — 120 semanas (1-jul-2025 a 12-oct-2027)
Una fila por semana, dividida en ciclos `Prep_C1` (semanas 1–63), `Prep_C2` (64–115) y `Prep_C3` (116–120).

Fórmulas por columna (fila 2 como ejemplo):
| Columna | Fórmula | Qué hace |
|---|---|---|
| Week_Leads | valor fijo | 500 → 800 → 1,200 → 1,600 → 2,000 → 2,400 → 300 prospectos por semana, escalonado |
| Recorridos_30% | `=Leads × 0.3` | 30 % de los prospectos hacen recorrido |
| Students_Closed_30% | `=Recorridos × 0.3` | 30 % de los recorridos se inscriben (≈ 9 % del prospecto) |
| TOTAL_of_Students | acumulado | suma de inscritos |
| Week_Revenue | `=Total × (6000/4)` | $1,500 por alumno acumulado por semana |
| Tuition_Revenue | 0 | sin colegiatura durante la preparación |
| Mechardant_Revenue | vacío | (merchandising, sin llenar) |
| Marketing_Cost_week | `=Leads × 100` | $100 por prospecto |
| Insurance_payment | `=Total × 150` | $150 por alumno |
| Pago_prestamo | valor | $207,865.38/semana (solo intereses) hasta la semana 60; desde la 61 sube a ≈ $299,700 y baja poco a poco (interés + capital) |
| Gross_Margin 40% | `=Week_Revenue × 0.4` | |
| Net_Margin_37% | `=Week_Revenue × Inputs!Margin_%` | usa el 44 % de Inputs aunque el encabezado diga 37 % |

Notas escritas por Ricardo en la hoja: *"150 recorridos semanales"* y *"Los dan 10 personas de admisiones y su supervisora"*.

Resultado en la semana 120: 11,178 alumnos acumulados.

### Hoja `Summary`
| Métrica | Valor |
|---|---|
| Total Leads Prep_C1 | 20,000 |
| Students Enrolled Cycle 1 | 3,000 |
| WL Revenue Prep_C1 (lista de espera) | $23,400,000 |
| Tuition Revenue Post_C1 | $288,331,415 |
| Total Net Margin 120w | $125,636,566 |

### Hoja `CapEx`
| Partida | Monto (MXN) |
|---|---|
| Remodelación interior (3,000 m² @ $12k) | $50,000,000 |
| Señalética exterior (10 letreros LED) | $5,000,000 |
| Mobiliario aulas (90 aulas @ $200k) | $20,000,000 |
| TI y red campus | $5,000,000 |
| Contingencia 10 % | $10,000,000 |
| **CapEx total** | **$90,000,000** |

Préstamo con: **Banco Inmobiliario Mexicano (BIM)** · **IFC (Banco Mundial)**.

---

## 2. `UEI_Planeacion_Credito_120S.xlsx`

Hoja `PagoSemanal120`: calendario del crédito puente de **$90,000,000** en 120 semanas.
- Semanas 1–60 (1-jul-2025 a 18-ago-2026): solo intereses, **$207,865.38 por semana**, saldo sin cambio.
- Desde la semana 61 (25-ago-2026): abono a capital de **$125,000 por semana** + interés decreciente.
- Saldo en la semana 120 (12-oct-2027): **$82,500,000**.

Coincide con el Word: TIIE + 3.25 pp (12.01 % nominal), 60 semanas de gracia, amortización a veinte años.

---

## 3. Números del Word (para comparar)
| Concepto | Valor en el Word |
|---|---|
| Terreno Hipódromo (2,000 m²) | $100 M |
| Edificio corporativo 3,000 m² | $40 M compra, o renta con opción a compra |
| Remodelación premium y señalética | $60 M |
| Equipamiento STEAM, mobiliario Gebesa, red TI | $50 M |
| Total campus | ≈ $250 M |
| Capacidad / colegiatura | 6,000 alumnos · $6,000 × 12 meses |
| Año 1 / 2 / 3+ | ingresos $180 M / $252 M / $360 M · EBITDA $72 M / $101 M / $144 M |
| Utilidad neta | Año 1 ≈ $60 M · Año 2 ≈ $82 M · Años 3–10 ≈ $120 M/año (~$960 M acumulado antes de impuestos) |
| Deuda | intereses año 1 ≈ $10.8 M; capital fijo ≈ $4.8 M/año; DSCR > 3× desde año 2; saldo tras año 10 ≈ $49 M |
| Recuperación / TIR | < 7 años · TIR > 18 % |
| Captación | 500 prospectos/día · cierre 5 % · $150 por prospecto · CAC ≈ $3,000 |

Las diferencias entre el Word y los Excel están listadas en [`05-puntos-por-revisar.md`](05-puntos-por-revisar.md).
