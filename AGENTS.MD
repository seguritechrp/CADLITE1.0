# Base de Especificaciones - Proyecto: Maqueta CAD (Agents 2.0)

Este documento unifica todas las consideraciones, características y especificaciones técnicas y de diseño para la creación de la maqueta del proyecto "Maqueta CAD".

---

## 1. Información General

- **Proyecto:** Maqueta de sistema cad
- **Rol:** Eres un desarrollador web senior con experiencia en el desarrollo de sitios web empresariales. Tienes amplio conocimiento en diseño de sitios web, diseño UX, diseño UI y desarrollo de software.
- **Idioma de la interfaz:** Español
- **Objetivo:** Crear una maqueta de sistema cad a partir de la imagen de referencia contenida en la carpeta `images`. Generar la maqueta en un solo archivo HTML llamado `index.html` y su hoja de estilos en un solo archivo CSS llamado `style.css`. No puedes usar Bootstrap. La maqueta debe estar construida con Flexbox y Grid.

## 2. Tecnologías y Stack

- HTML 5
- CSS 3 (Vanilla)

## 3. Funcionalidades y Consideraciones de Desarrollo

- **Responsividad:** La maqueta debe ser completamente responsiva, adaptándose a diferentes resoluciones de pantalla.
- **Unidades Flexibles:** Utilizar medidas flexibles (`rem` o porcentajes `%`) para dar ancho a los componentes, evitando valores fijos en píxeles (`px`) siempre que sea posible.
- **Semántica HTML/CSS:** 
  - El HTML debe ser estrictamente semántico (usar etiquetas adecuadas en lugar de sólo `<div>`).
  - El CSS debe ser semántico y reflejar claramente su propósito.
- **Modularidad:** El CSS debe ser modular, organizado por componentes y apoyándose en variables globales (`:root`).
- **Calidad de Código:**
  - Priorizar un código legible y mantenible para otros desarrolladores del equipo.
  - Priorizar documentar, agrupar y tener un código sencillo de entender.
- **Comunicación con el Usuario:** 
  - Si como agente dudas sobre algo o no estás seguro del enfoque a tomar, revisa las especificaciones del proyecto.
  - Si una vez leídas dichas especificaciones sigue habiendo dudas, **pregunta al usuario**.

## 4. Sistema de Diseño (Design System)

El diseño visual debe apegarse estrictamente a los siguientes lineamientos e integrarse con la imagen de referencia.

### 4.1 Principios Generales
- Mantener consistencia visual y estructural.
- Utilizar los colores exactos de la imagen de referencia suministrada.
- Soporte para tematización mediante CSS Custom Properties (`:root` y `[data-theme="light"]`).

### 4.2 Tokens de Diseño
- **Tipografía:**
  - Se debe utilizar obligatoriamente la tipografía **"Poppins"** para todos los elementos de la maqueta.
  - Tamaño base para el cuerpo general: `14px` (`0.875rem`).
- **Paleta de Colores (Fondos y Textos):**
  - **Fondo principal:** Requiere un **degradado de color azul** como el que tiene la imagen de referencia (Ej. `linear-gradient(135deg, #1c3d7a 0%, #0f172a 100%)`).
  - **Textos:** Primario (`#ffffff`), Secundario/Muted (`#9ba0ab` / `#6b7280`), Placeholder (`#7F92BE`).
  - **Colores Secundarios/Paneles:** Fondo principal oscuro (`#15243E`), encabezados de paneles (`#202634`), color de borde general (`#3b4256`).
- **Acentos y Estados:**
  - Azul (Primario): `#2d68f8`
  - Verde (Éxito): `#10b981`
  - Rojo (Peligro/Alerta): `#ef4444`
  - Naranja (Advertencia): `#f59e0b`

### 4.3 Layout y Espaciado
- Utilizar una escala de espaciado estandarizada (ej. `--spacing-sm`, `--spacing-md`, etc.).
- Utilizar bordes redondeados ligeros para componentes (`--border-radius-sm`, `--border-radius-md`).
- **Grid Layout:** Debe ser utilizado para la estructura macro general (p. ej. layout que se divide en columnas para los páneles laterales, central y derecho).
- **Flexbox:** Utilizado extensivamente para alineaciones interiores en paneles y tarjetas.

### 4.4 Componentes Base (UI Kit)
- **Botones:** 
  - Deben tener un **degradado de color azul** igual al de la imagen de referencia (Ej. `linear-gradient(180deg, #4f8cf8 0%, #2d68f8 100%)`).
  - Deben poseer una transición en `:hover` para retroalimentación al usuario.
- **Entradas de Texto (Inputs, Selects, Textareas):**
  - Estilo base consistente, borde sutil que cambia al color de acento principal (`--accent-blue`) en `:focus`.
  - Placeholders semitransparentes en cursiva (`italic`) o peso ligero.
- **Paneles y Tarjetas:**
  - Contienen fondos oscuros o panel-gradients con encabezados bien delimitados.

### 5. Procedimiento para Nuevos Componentes y Diseño UI/UX
1. Identificar si existe un token de diseño reutilizable antes de fijar un valor en duro.
2. Definir primero la estructura HTML más semántica posible y evitar la "divitis" (anidamiento innecesario).
3. Asegurar contraste adecuado y estados claros (cursor `pointer`, `:hover`, `:focus`) en toda la IU.
4. Escribir las reglas CSS usando clases genéricas pero descriptivas.
