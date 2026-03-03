# Plan: Landing Page Token Market

## Análisis del Diseño (Variante 1)
El diseño tiene estas secciones principales:
1. **Header** - Logo, navegación, wallet connect
2. **Hero** - Título, subtítulo, widget de conversión
3. **Market Overview** - Tabla de precios con gráficos
4. **DEX Section** - Buscador y pares populares
5. **Features** - 3 tarjetas de servicios
6. **Footer** - Enlaces y redes sociales

---

## Pasos Implementados

- [x] **1. Preparar entorno**: Ejecutar `bun install` para asegurar dependencias
- [x] **2. Actualizar style-guide.json**: Definir paleta de colores Token Market (negro, azul, blanco)
- [x] **3. Crear mockData.ts**: Datos estáticos (precios crypto, navegación, features)
- [x] **4. Crear componentes base**:
  - [x] `Header.tsx` - Navegación y connect wallet
  - [x] `Hero.tsx` - Título y widget conversión
  - [x] `MarketTable.tsx` - Tabla de precios
  - [x] `DexSection.tsx` - Buscador y pares
  - [x] `FeatureCards.tsx` - 3 tarjetas de servicios
  - [x] `Footer.tsx` - Enlaces y copyright
- [x] **5. Actualizar page.tsx**: Ensamblar componentes en la landing
- [x] **6. Validar y probar**: Ejecutar `bun run dev` para verificar

---

## Estructura de Archivos Creados

```
src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── MarketTable.tsx
│   ├── DexSection.tsx
│   ├── FeatureCards.tsx
│   └── Footer.tsx
└── data/
    └── mockData.ts
```

## Servidor de Desarrollo
El proyecto está corriendo en: **http://localhost:3000**
