/**
 * Selector de incidente CNIE — popover anclado al campo (data/catalogo-incidentes.json).
 */
(function () {
    const CATALOGO_URL = 'data/catalogo-incidentes.json';

    const TIPO_THEME = {
        '100': { rowClass: 'incident-subtipo-row--medico', icon: 'fa-briefcase-medical' },
        '200': { rowClass: 'incident-subtipo-row--pcivil', icon: 'fa-exclamation-triangle' },
        '300': { rowClass: 'incident-subtipo-row--seguridad', icon: 'fa-shield-alt' },
        '400': { rowClass: 'incident-subtipo-row--spublicos', icon: 'fa-bolt' },
        '500': { rowClass: 'incident-subtipo-row--asistencia', icon: 'fa-hands-helping' },
        '600': { rowClass: 'incident-subtipo-row--otros', icon: 'fa-ellipsis-h' },
        '700': { rowClass: 'incident-subtipo-row--improcedente', icon: 'fa-phone-slash' }
    };

    let catalogo = null;
    let selectedSubtipo = null;
    /** null | 'drilldown' (desde un subtipo) | 'global_search' (resultados por término) */
    let incidentListMode = null;
    let openBtn = null;
    let popover = null;
    let anchor = null;

    function el(id) {
        return document.getElementById(id);
    }

    function norm(s) {
        return String(s || '').toLowerCase();
    }

    function subtipoMatchesQuery(st, q) {
        if (!q) return true;
        const n = norm(q);
        const blobs = [
            st.tipo,
            st.codigoTipo,
            st.subtipo,
            st.codigoSubtipo,
            st.codigoSubtipo + ' ' + st.subtipo,
            st.codigoTipo + st.codigoSubtipo
        ];
        return blobs.some(function (b) { return norm(b).indexOf(n) !== -1; });
    }

    /** Coincidencias solo a nivel incidente (código o descripción). */
    function findIncidentsGlobal(q) {
        if (!catalogo || !q) return [];
        var n = norm(q);
        var out = [];
        catalogo.subtiposFlat.forEach(function (st) {
            st.incidentes.forEach(function (inc) {
                if (norm(inc.codigoIncidente).indexOf(n) !== -1 || norm(inc.incidente).indexOf(n) !== -1) {
                    out.push({ st: st, inc: inc });
                }
            });
        });
        return out;
    }

    function searchResultsPathText(count) {
        var lang = document.documentElement.getAttribute('lang') || 'es';
        if (lang === 'en') {
            return 'Search results (' + count + ')';
        }
        return 'Resultados de búsqueda (' + count + ')';
    }

    function getTheme(codigoTipo) {
        return TIPO_THEME[codigoTipo] || { rowClass: 'incident-subtipo-row--otros', icon: 'fa-folder' };
    }

    /** Clase cromática para cards de incidente (mismo criterio que subtipos). */
    function incidentRowTipoClass(codigoTipo) {
        var map = {
            '100': 'incident-incident-row--medico',
            '200': 'incident-incident-row--pcivil',
            '300': 'incident-incident-row--seguridad',
            '400': 'incident-incident-row--spublicos',
            '500': 'incident-incident-row--asistencia',
            '600': 'incident-incident-row--otros',
            '700': 'incident-incident-row--improcedente'
        };
        return map[String(codigoTipo)] || 'incident-incident-row--otros';
    }

    function escapeHtml(t) {
        const d = document.createElement('div');
        d.textContent = t;
        return d.innerHTML;
    }

    function positionPopover() {
        if (!popover || !openBtn || popover.classList.contains('d-none')) return;
        const rect = openBtn.getBoundingClientRect();
        const margin = 0.5 * 16;
        const minW = 17.5 * 16;
        const maxW = Math.min(32.5 * 16, window.innerWidth - margin * 2);
        var w = Math.max(rect.width, minW);
        w = Math.min(w, maxW);
        var left = rect.left;
        if (left + w > window.innerWidth - margin) {
            left = window.innerWidth - margin - w;
        }
        if (left < margin) left = margin;
        var gap = 4;
        var top = rect.bottom + gap;
        var maxH = window.innerHeight - top - margin;
        if (maxH < 160) {
            top = Math.max(margin, rect.top - maxH - gap);
            maxH = window.innerHeight - top - margin;
        }
        popover.style.top = top + 'px';
        popover.style.left = left + 'px';
        popover.style.width = w + 'px';
        popover.style.maxHeight = maxH + 'px';
    }

    function showSubtipoStep(filter) {
        incidentListMode = null;
        selectedSubtipo = null;
        el('incident-picker-step-subtipos').classList.remove('d-none');
        el('incident-picker-step-incidentes').classList.add('d-none');
        el('incident-picker-back').classList.add('d-none');
        renderSubtipoRows(filter || '');
    }

    function refreshRootSearchView(qRaw) {
        var q = (qRaw || '').trim();
        if (!q) {
            showSubtipoStep('');
            return;
        }
        var matches = findIncidentsGlobal(q);
        if (matches.length > 0) {
            incidentListMode = 'global_search';
            selectedSubtipo = null;
            renderGlobalIncidentList(matches);
        } else {
            showSubtipoStep(q);
        }
    }

    function renderSubtipoRows(filter) {
        const list = el('incident-picker-list');
        if (!list || !catalogo) return;
        list.innerHTML = '';
        const q = (filter || '').trim();
        catalogo.subtiposFlat.filter(function (st) { return subtipoMatchesQuery(st, q); }).forEach(function (st) {
            const th = getTheme(st.codigoTipo);
            const row = document.createElement('button');
            row.type = 'button';
            row.className = 'incident-subtipo-row ' + th.rowClass;
            row.setAttribute('role', 'option');
            row.dataset.codigoTipo = st.codigoTipo;
            row.dataset.codigoSubtipo = st.codigoSubtipo;
            row.innerHTML =
                '<span class="incident-subtipo-row__badge" aria-hidden="true"><i class="fas ' + th.icon + '"></i></span>' +
                '<span class="incident-subtipo-row__tipo">' + escapeHtml(st.tipo) + '</span>' +
                '<span class="incident-subtipo-row__sub"><em>' + escapeHtml(st.codigoSubtipo + ' ' + st.subtipo) + '</em></span>' +
                '<span class="incident-subtipo-row__arrow" aria-hidden="true"><i class="fas fa-caret-right"></i></span>';
            row.addEventListener('click', function () {
                openIncidentStep(st);
            });
            list.appendChild(row);
        });
        if (!list.children.length) {
            const empty = document.createElement('p');
            empty.className = 'incident-picker-empty';
            empty.textContent = 'Sin resultados.';
            list.appendChild(empty);
        }
    }

    function buildIncidentRowHtml(st, inc, showCtx) {
        var ctx = showCtx
            ? '<span class="incident-incident-row__ctx">' +
              escapeHtml(st.tipo + ' · ' + st.codigoSubtipo + ' ' + st.subtipo) + '</span>'
            : '';
        return (
            '<span class="incident-incident-row__code">' + escapeHtml(inc.codigoIncidente) + '</span>' +
            '<span class="incident-incident-row__main">' + ctx +
            '<span class="incident-incident-row__name">' + escapeHtml(inc.incidente) + '</span></span>' +
            '<span class="incident-incident-row__pri">' + escapeHtml(inc.prioridadCatalogo || '') + '</span>'
        );
    }

    function renderGlobalIncidentList(matches) {
        el('incident-picker-step-subtipos').classList.add('d-none');
        el('incident-picker-step-incidentes').classList.remove('d-none');
        el('incident-picker-back').classList.remove('d-none');
        el('incident-picker-subtipo-path').textContent = searchResultsPathText(matches.length);
        var il = el('incident-picker-incident-list');
        il.innerHTML = '';
        matches.forEach(function (pair) {
            var st = pair.st;
            var inc = pair.inc;
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'incident-incident-row incident-incident-row--from-search ' + incidentRowTipoClass(st.codigoTipo);
            b.setAttribute('role', 'option');
            b.innerHTML = buildIncidentRowHtml(st, inc, true);
            b.addEventListener('click', function () {
                applySelection(st, inc);
            });
            il.appendChild(b);
        });
        positionPopover();
    }

    function openIncidentStep(st) {
        selectedSubtipo = st;
        incidentListMode = 'drilldown';
        el('incident-picker-step-subtipos').classList.add('d-none');
        el('incident-picker-step-incidentes').classList.remove('d-none');
        el('incident-picker-back').classList.remove('d-none');
        el('incident-picker-subtipo-path').textContent =
            st.tipo + ' · ' + st.codigoSubtipo + ' ' + st.subtipo;

        const il = el('incident-picker-incident-list');
        il.innerHTML = '';
        const filter = norm(el('incident-picker-search').value.trim());
        st.incidentes.forEach(function (inc) {
            if (filter) {
                var ok = norm(inc.codigoIncidente).indexOf(filter) !== -1 || norm(inc.incidente).indexOf(filter) !== -1;
                if (!ok) return;
            }
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'incident-incident-row ' + incidentRowTipoClass(st.codigoTipo);
            b.setAttribute('role', 'option');
            b.dataset.codigo = inc.codigoIncidente;
            b.innerHTML = buildIncidentRowHtml(st, inc, false);
            b.addEventListener('click', function () {
                applySelection(st, inc);
            });
            il.appendChild(b);
        });
        if (!il.children.length) {
            var empty = document.createElement('p');
            empty.className = 'incident-picker-empty';
            empty.textContent = 'Sin resultados.';
            il.appendChild(empty);
        }
        positionPopover();
    }

    function applySelection(st, inc) {
        var codIn = el('incident-picker-codigo');
        if (codIn) codIn.value = inc.codigoIncidente;

        var valEl = el('incident-picker-value');
        var phEl = el('incident-picker-placeholder');
        if (valEl && phEl) {
            valEl.textContent = inc.codigoIncidente + ' — ' + inc.incidente;
            valEl.hidden = false;
            phEl.hidden = true;
        }

        var pr = (inc.prioridadCatalogo || '').toLowerCase();
        if (pr === 'alta' || pr === 'media' || pr === 'baja') {
            var r = document.querySelector('input[name="incident-priority"][value="' + pr + '"]');
            if (r) r.checked = true;
        }

        closePopover();
    }

    function onBackClick() {
        var searchEl = el('incident-picker-search');
        var q = searchEl ? searchEl.value.trim() : '';
        if (incidentListMode === 'global_search') {
            if (searchEl) searchEl.value = '';
            showSubtipoStep('');
        } else if (incidentListMode === 'drilldown' || selectedSubtipo) {
            selectedSubtipo = null;
            incidentListMode = null;
            if (q) {
                refreshRootSearchView(q);
            } else {
                showSubtipoStep('');
            }
        }
        positionPopover();
    }

    function openPopover() {
        if (!catalogo || !popover || !openBtn) return;
        el('incident-picker-search').value = '';
        showSubtipoStep('');
        popover.classList.remove('d-none');
        openBtn.setAttribute('aria-expanded', 'true');
        positionPopover();
        setTimeout(function () {
            el('incident-picker-search').focus();
        }, 30);
    }

    function closePopover() {
        if (!popover || !openBtn) return;
        popover.classList.add('d-none');
        openBtn.setAttribute('aria-expanded', 'false');
        ['top', 'left', 'width', 'maxHeight'].forEach(function (p) {
            popover.style[p] = '';
        });
    }

    function togglePopover() {
        if (!popover || !openBtn) return;
        if (popover.classList.contains('d-none')) {
            openPopover();
        } else {
            closePopover();
        }
    }

    function onDocumentPointerDownCapture(e) {
        if (!popover || popover.classList.contains('d-none')) return;
        if (anchor && anchor.contains(e.target)) return;
        closePopover();
    }

    function onReposition() {
        positionPopover();
    }

    function bind() {
        openBtn = el('incident-picker-open');
        popover = el('incident-picker-popover');
        anchor = el('incident-picker-anchor');
        if (!openBtn || !popover || !anchor) return;

        openBtn.addEventListener('click', function () {
            togglePopover();
        });
        el('incident-picker-close').addEventListener('click', closePopover);
        el('incident-picker-back').addEventListener('click', onBackClick);
        el('incident-picker-search').addEventListener('input', function () {
            var q = this.value.trim();
            if (selectedSubtipo) {
                openIncidentStep(selectedSubtipo);
            } else {
                refreshRootSearchView(q);
            }
            positionPopover();
        });
        document.addEventListener('pointerdown', onDocumentPointerDownCapture, true);
        window.addEventListener('resize', onReposition);
        window.addEventListener('scroll', onReposition, true);
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && popover && !popover.classList.contains('d-none')) {
                closePopover();
            }
        });
    }

    function loadCatalogo() {
        return fetch(CATALOGO_URL)
            .then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(function (data) {
                catalogo = data;
            })
            .catch(function () {
                catalogo = { subtiposFlat: [], tipos: [] };
                console.warn('No se pudo cargar', CATALOGO_URL);
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        bind();
        loadCatalogo().then(function () {
            if (openBtn && !catalogo.subtiposFlat.length) {
                var ph = el('incident-picker-placeholder');
                if (ph) ph.textContent = 'Catálogo no disponible (abrir vía servidor web).';
            }
        });
    }
})();
