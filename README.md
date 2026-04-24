# CAD LITE 1.0 — Maqueta CAD

Maqueta web de un sistema CAD de despacho (911), en **HTML/CSS vanilla** (sin Bootstrap), con layout en **CSS Grid** y **Flexbox**. Interfaz en **español**, tipografía **Poppins** y tokens de diseño alineados al proyecto de referencia.

## Contenido principal

| Ruta | Descripción |
|------|-------------|
| `index.html` | Vista principal del CAD (paneles, formularios, mapa, notas, etc.) |
| `style.css` | Estilos globales, tema claro/oscuro (`data-theme` en `<html>`) |
| `login.html` | Pantalla de inicio de sesión |
| `data/catalogo-incidentes.json` | Catálogo CNIE (tipos → subtipos → incidentes) para el selector |
| `js/incident-picker.js` | Popover de búsqueda y selección de incidente |
| `scripts/build_catalogo.py` | Genera el JSON a partir del Excel |

## Requisitos

- Navegador actual.
- Para el **selector de incidentes** (`fetch` del JSON): abrir el sitio con un **servidor HTTP local** (no basta con abrir `index.html` como `file://`).

### Servidor local rápido

```bash
cd "/ruta/al/proyecto"
python3 -m http.server 8080
```

Luego entra a `http://localhost:8080/` (o `login.html` según lo que quieras probar).

## Catálogo de incidentes

El archivo `CAD_Catalogo_Completo_Inteligente.xlsx` (hoja **Catalogo_Completo**) es la fuente. Para regenerar `data/catalogo-incidentes.json` tras cambiar el Excel:

```bash
python3 scripts/build_catalogo.py
```

(No requiere `openpyxl`; el script lee el XML interno del `.xlsx`.)

## Documentación interna

- `AGENTS.MD` — Especificaciones y convenciones para agentes/IA.
- `design_system.md` — Notas de sistema de diseño.

## Licencia y uso

Uso interno / maqueta. Ajusta licencia y créditos según tu organización.
