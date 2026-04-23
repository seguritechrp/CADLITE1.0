# Sistema de Diseño - Proyecto: Maqueta CAD 2

Este documento establece las bases y directrices para el Sistema de Diseño del proyecto. Estas pautas deben servir como referencia única para mantener la consistencia visual y estructural al escalar el sistema o al aplicar este diseño a nuevos proyectos.

---

## 1. Principios Generales

- **Responsividad:** Todos los layouts y componentes deben adaptarse a diferentes tamaños de pantalla.
- **Medidas Flexibles:** Utilizar `rem` o porcentajes (`%`) para definir anchos, altos y márgenes. Evitar valores fijos en píxeles (`px`) siempre que sea posible.
- **Semántica:** Utilizar etiquetas HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, etc.) indicadas para el contenido.
- **CSS Modular y Mantenible:** Organizar el CSS por componentes, utilizando variables globales y clases reutilizables.
- **Modo Oscuro/Claro:** El sistema soporta tematización mediante el uso de CSS Custom Properties (`:root` y `[data-theme="light"]`).

---

## 2. Tokens de Diseño (Design Tokens)

Los Tokens de Diseño son los valores fundamentales que construyen la interfaz visual. Se gestionan globalmente en `:root`.

### 2.1 Tipografía
- **Familia principal:** `Poppins`, sans-serif.
- **Tamaño base:** `14px` (`0.875rem`) para el cuerpo general.

### 2.2 Paleta de Colores
- **Fondos (Backgrounds):**
  - Fondo principal: `#15243E` (`--bg-main`)
  - Degradado principal: `linear-gradient(135deg, #1c3d7a 0%, #0f172a 100%)`
  - Fondos de paneles: `#1B2E50` y `#2c3446`
  - Encabezados: `#202634` y `#151a25`
- **Textos:**
  - Primario: `#ffffff`
  - Secundario (Muted): `#9ba0ab` / `#6b7280`
  - Placeholder: `#7F92BE`
- **Acentos y Estados:**
  - Azul (Primario): `#2d68f8`
  - Verde (Éxito): `#10b981`
  - Rojo (Peligro/Alerta): `#ef4444`
  - Naranja (Advertencia): `#f59e0b`
- **Bordes:**
  - Color de borde general: `#3b4256`

### 2.3 Espaciado y Layout
Las clases y propiedades deben seguir esta escala basada en variables:
- `--spacing-xs`: `0.25rem` (4px)
- `--spacing-sm`: `0.5rem` (8px)
- `--spacing-md`: `0.75rem` (12px)
- `--spacing-lg`: `1.5rem` (24px)

### 2.4 Bordes
- `--border-radius-sm`: `0.25rem`
- `--border-radius-md`: `0.5rem`
- `--border-radius-lg`: `0.75rem`

---

## 3. Componentes Base (UI Kit)

### 3.1 Botones
Los botones deben usar fondos consistentes y no tener bordes por defecto (a menos que sean outlined). 
- **Botón Primario (Acción):** Utiliza un gradiente azul: `linear-gradient(180deg, #4f8cf8 0%, #2d68f8 100%)`.
- **Estados:** Todo botón debe tener una transición en `hover`, cambiando su color primario o texto para ofrecer retroalimentación.

### 3.2 Entradas de Texto (Inputs, Selects, Textareas)
- **Estilo Base:** Tienen fondo del color de los input (`--bg-input`), texto primario y un borde ligero transparente.
- **Border Radius:** Redondeo pequeño (`--border-radius-sm`).
- **Focus:** Al enfocar (`:focus`), el borde cambia al color de acento principal (`--accent-blue`).
- **Placeholders:** Deben tener opacidad, usando tipografía en cursiva (`italic`) y peso ligero (`300`).

### 3.3 Paneles y Tarjetas (Cards)
Los componentes contenedores en la aplicación utilizan estructura Flexbox o Grid.
- **Fondo:** Poseen un gradiente integrado (`--bg-panel-gradient`).
- **Encabezados de Panel (`.panel-header`, `.widget-header`):** Usan un color de fondo ligeramente más oscuro (`--bg-header-top`) y tienen soporte para funcionalidad de colapso/acordeón.

---

## 4. Estructura de Layout (Grid & Flexbox)

- **Grid Layout Principal:** Utilizado para la estructura general macro del sitio (Ejemplo: barras laterales, columna central, etc). El layout de esta aplicación se divide en 5 áreas clave utilizando columnas, con "resizers" intercalados.
- **Flexbox:** Utilizado ampliamente para alineaciones interiores dentro de los paneles (alineación de iconos, centrado vertical, distribución de espacio entre elementos).

---

## 5. Accesibilidad y Mejores Prácticas

- Utiliza contraste de color adecuado para asegurar la legibilidad del texto primario y secundario.
- Los elementos interactivos (`button`, `input`, `.panel-header`) deben indicar claramente al usuario cuándo son interactivos con el cursor (`cursor: pointer`) y con el uso recurrente de estados `:hover` y `:focus`.
- Añade iconos visuales (por ejemplo FontAwesome) que aporten contexto al texto, sin sobrecargar la interfaz.

---

## 6. Procedimiento para Nuevos Componentes
1. Identificar si existe algún token (color, spacing, margin) reutilizable antes de declarar un valor fijo (hardcodeado).
2. Definir una estructura HTML limpia y semántica. Evitar el anidamiento profundo e innecesario (Divitis).
3. Escribir las reglas de CSS agrupándolas junto a componentes relacionados y utilizando clases genéricas pero descriptivas (`.btn`, `.card`, `.badge`).
4. Probar en diferentes tamaños para garantizar que `flex` y `grid` ajusten el diseño correctamente.
