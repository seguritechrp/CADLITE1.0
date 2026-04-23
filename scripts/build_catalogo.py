#!/usr/bin/env python3
"""Lee CAD_Catalogo_Completo_Inteligente.xlsx (hoja Catalogo_Completo) y genera data/catalogo-incidentes.json"""
import json
import re
import zipfile
from collections import OrderedDict
from xml.etree import ElementTree as ET

NS = {"x": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
XLSX = "CAD_Catalogo_Completo_Inteligente.xlsx"
OUT = "data/catalogo-incidentes.json"


def col_letters(ref: str) -> str:
    return re.match(r"^([A-Z]+)", ref).group(1)


def col_to_index(letters: str) -> int:
    idx = 0
    for ch in letters:
        idx = idx * 26 + (ord(ch) - ord("A") + 1)
    return idx - 1


def main():
    with zipfile.ZipFile(XLSX, "r") as zf:
        xml = zf.read("xl/worksheets/sheet1.xml")

    root = ET.fromstring(xml)
    rows_el = root.find("x:sheetData", NS)
    if rows_el is None:
        raise SystemExit("sheetData not found")

    header = None
    flat_rows = []

    for row in rows_el.findall("x:row", NS):
        cells = {}
        for c in row.findall("x:c", NS):
            ref = c.get("r")
            if not ref:
                continue
            ci = col_to_index(col_letters(ref))
            v_el = c.find("x:v", NS)
            val = v_el.text if v_el is not None and v_el.text is not None else ""
            cells[ci] = val.strip()

        if not cells:
            continue
        max_col = max(cells.keys())
        vals = [cells.get(i, "") for i in range(max_col + 1)]

        if header is None:
            header = vals
            continue

        if len(vals) < 6:
            continue
        # Codigo_Tipo, Tipo, Codigo_Subtipo, Subtipo, Codigo_Incidente, Incidente, Prioridad, Fuente
        flat_rows.append(
            {
                "codigoTipo": vals[0],
                "tipo": vals[1],
                "codigoSubtipo": vals[2],
                "subtipo": vals[3],
                "codigoIncidente": vals[4],
                "incidente": vals[5],
                "prioridadCatalogo": vals[6] if len(vals) > 6 else "",
                "fuente": vals[7] if len(vals) > 7 else "",
            }
        )

    # Subtipos únicos con sus incidentes
    subtipo_key = OrderedDict()
    for r in flat_rows:
        key = (r["codigoTipo"], r["codigoSubtipo"])
        if key not in subtipo_key:
            subtipo_key[key] = {
                "codigoTipo": r["codigoTipo"],
                "tipo": r["tipo"],
                "codigoSubtipo": r["codigoSubtipo"],
                "subtipo": r["subtipo"],
                "incidentes": [],
            }
        subtipo_key[key]["incidentes"].append(
            {
                "codigoIncidente": r["codigoIncidente"],
                "incidente": r["incidente"],
                "prioridadCatalogo": r["prioridadCatalogo"],
            }
        )

    subtipos = list(subtipo_key.values())

    # Árbol por tipo
    tipos_map = OrderedDict()
    for s in subtipos:
        tk = s["codigoTipo"]
        if tk not in tipos_map:
            tipos_map[tk] = {"codigoTipo": s["codigoTipo"], "tipo": s["tipo"], "subtipos": []}
        tipos_map[tk]["subtipos"].append(
            {
                "codigoSubtipo": s["codigoSubtipo"],
                "subtipo": s["subtipo"],
                "incidentes": s["incidentes"],
            }
        )

    out = {
        "version": 1,
        "fuente": "CAD_Catalogo_Completo_Inteligente.xlsx / CNIE",
        "tipos": list(tipos_map.values()),
        "subtiposFlat": subtipos,
        "totalIncidentes": len(flat_rows),
        "totalSubtipos": len(subtipos),
    }

    import os

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))

    print("Wrote", OUT)
    print("tipos:", len(out["tipos"]), "subtipos:", len(subtipos), "incidentes:", len(flat_rows))


if __name__ == "__main__":
    import os

    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    main()
