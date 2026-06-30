# ⚡ Calculadora de Consumo Eléctrico + Comparador de Tarifas (España)

Aplicación web interactiva y "gamificada" para **calcular el consumo eléctrico de una vivienda** y **comparar lo que pagarías con las distintas comercializadoras eléctricas de España** (peaje 2.0TD).

![stack](https://img.shields.io/badge/React-18-blue) ![vite](https://img.shields.io/badge/Vite-5-purple) ![tailwind](https://img.shields.io/badge/TailwindCSS-3-teal)

## ✨ Funcionalidades

1. **Constructor de hogar interactivo** — catálogo visual de electrodomésticos con presets editables (potencia, horas/día, días/semana, unidades).
2. **Diferenciación horaria 2.0TD** — asigna cada uso a franjas **punta / llano / valle**.
3. **Resultados de consumo** — desglose por electrodoméstico (tarta/barras), top consumidores, emisiones de CO₂ y comparación con la media española.
4. **Comparador de tarifas** — ranking de comercializadoras de la más barata a la más cara, con desglose (potencia, energía por franja, impuestos, IVA) y ahorro estimado.
5. **Espacios para patrocinadores** — banner superior, partners destacados en el ranking y tarjetas de sponsors, todo marcado como publicidad.
6. **Gamificación** — Eco-Score (0–100), logros/badges, hucha animada de ahorro y consejos dinámicos.

## 🛠️ Stack

- **React + Vite**
- **TailwindCSS** (estilos)
- **Recharts** (gráficos)
- **Framer Motion** (animaciones)
- Estado **100% en memoria** (sin localStorage)
- Diseño **responsive, móvil primero**

## 🚀 Puesta en marcha

```bash
npm install
npm run dev      # arranca en http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # sirve el build
```

> Requiere Node 18+ (probado con Node 20/24).

## 📂 Estructura

```
src/
├─ data/
│  ├─ catalogo.js      # catálogo de electrodomésticos y franjas
│  ├─ tarifas.json     # ← tarifas de comercializadoras (EDITA AQUÍ)
│  └─ sponsors.json    # ← patrocinadores y publicidad (EDITA AQUÍ)
├─ utils/
│  ├─ calculos.js      # motor de consumo y coste por tarifa
│  └─ gamificacion.js  # Eco-Score, logros y consejos
└─ components/
   ├─ builder/         # catálogo, lista de hogar, medidor
   ├─ results/         # gráficos y desgloses
   ├─ comparator/      # ranking, tarjetas, hucha
   ├─ gamification/    # eco-score, badges, tips
   └─ sponsors/        # banner y sidebar
```

## 🔄 Cómo actualizar las tarifas

Edita **`src/data/tarifas.json`**. Cada comercializadora tiene esta estructura:

```jsonc
{
  "id": "octopus",                // identificador único
  "nombre": "Octopus Energy",
  "tarifa": "Octopus Relax",
  "tipo": "indexada",             // "fija" | "indexada" | "pvpc"
  "color": "#ff66c4",             // color de marca (logo y badges)
  "potencia": { "punta": 0.084, "valle": 0.008 },   // €/kW y día (P1 / P2)
  "energia":  { "punta": 0.151, "llano": 0.121, "valle": 0.071 }, // €/kWh por franja
  "cuotaFija": 0,                 // €/mes de cuota fija (si la hay)
  "bonoSocial": false,            // elegible para bono social
  "enlace": "https://octopusenergy.es/",  // botón "Cambiar a esta compañía"
  "partner": true                 // marca comercial de partner
}
```

Para **añadir** una comercializadora, copia un bloque dentro de `comercializadoras` y cambia los valores.
Para **borrar** una, elimina su bloque.

> ⚠️ Los precios incluidos son **orientativos** y deben actualizarse periódicamente con los datos oficiales de cada comercializadora. Constantes fiscales (impuesto eléctrico, IVA, alquiler de contador, factor CO₂, consumo medio) se ajustan en `src/utils/calculos.js`.

## 💰 Cómo añadir o editar patrocinadores

Edita **`src/data/sponsors.json`**. Tres tipos de espacio:

- **`banner`** — banner superior "Patrocinado por". Pon `"activo": false` para ocultarlo.
- **`partnersDestacados`** — referencia comercializadoras por `id` (de `tarifas.json`) para resaltarlas en el ranking con un badge (`"Recomendado"`, `"Oferta"`…).
- **`sidebar`** — tarjetas de publicidad en la columna lateral / inferior.

Ejemplo de sponsor lateral:

```jsonc
{
  "id": "sponsor-solar",
  "nombre": "SolarTech Hogar",
  "logo": "☀️",                  // emoji o sustitúyelo por una <img> en SponsorSidebar.jsx
  "color": "#f59e0b",
  "mensaje": "Instala placas solares y ahorra hasta un 70%.",
  "cta": "Pedir estudio gratis",
  "enlace": "https://example.com/solar",  // enlace de afiliado
  "etiqueta": "Publicidad"        // marcado obligatorio de publicidad
}
```

Todos los enlaces patrocinados usan `rel="sponsored"` y se etiquetan visualmente como **Patrocinado / Publicidad** para cumplir la normativa.

## 🧮 Cómo funciona el cálculo

- **Consumo** de cada elemento: `potencia(kW) × horas/día × (días-semana/7) × unidades`, repartido entre franjas según su `distribucion`.
- **Coste por tarifa**: término de potencia (`€/kW·día × kW × días`) + término de energía (`€/kWh × kWh` por franja) + cuota fija + impuesto eléctrico (5,11 %) + alquiler de contador + IVA (21 %).
- **Eco-Score**: combina consumo vs. media nacional, porcentaje de uso en valle y penalización por cargas poco eficientes.

## ⚖️ Aviso legal

Esta herramienta ofrece **estimaciones orientativas y no vinculantes**. El coste real depende de tu consumo, potencia contratada, peajes y cargos vigentes, impuestos y condiciones de cada contrato. No comercializamos energía. Verifica siempre las condiciones en la web oficial de la comercializadora antes de contratar.
