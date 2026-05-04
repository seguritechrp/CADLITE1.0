/**
 * Reordenación de paneles (columna central y panel derecho estático).
 * Persistencia: cadCenterPanelOrder, cadRightPanelOrder
 */
(function () {
    'use strict';

    function closeIncidentPickerIfOpen() {
        var pop = document.getElementById('incident-picker-popover');
        if (pop && !pop.classList.contains('d-none')) {
            var btn = document.getElementById('incident-picker-close');
            if (btn) btn.click();
        }
    }

    /**
     * @param {HTMLElement|null} container
     * @param {{ storageKey: string, defaultOrder: string[], dataAttr: string, draggableClass: string, onDragStart?: function() }} spec
     */
    function initReorderColumn(container, spec) {
        if (!container) return;

        var STORAGE_KEY = spec.storageKey;
        var DEFAULT_ORDER = spec.defaultOrder.slice();
        var dataAttr = spec.dataAttr;
        var dataSelector = '[' + dataAttr + ']';
        var draggableClass = spec.draggableClass;
        var onDragStart = spec.onDragStart;

        function applySavedOrder() {
            var order = DEFAULT_ORDER.slice();
            var raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                try {
                    var parsed = JSON.parse(raw);
                    if (
                        Array.isArray(parsed) &&
                        parsed.length === DEFAULT_ORDER.length &&
                        DEFAULT_ORDER.every(function (k) {
                            return parsed.indexOf(k) !== -1;
                        })
                    ) {
                        order = parsed;
                    }
                } catch (e) {
                    /* ignore */
                }
            }
            var map = {};
            container.querySelectorAll(dataSelector).forEach(function (el) {
                map[el.getAttribute(dataAttr)] = el;
            });
            order.forEach(function (key) {
                if (map[key]) container.appendChild(map[key]);
            });
        }

        function saveOrder() {
            var keys = Array.from(container.querySelectorAll(dataSelector)).map(function (el) {
                return el.getAttribute(dataAttr);
            });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
        }

        function getDragAfterElement(y) {
            var draggable = Array.from(
                container.querySelectorAll('.' + draggableClass + ':not(.is-dragging-panel)')
            );
            return draggable.reduce(
                function (closest, child) {
                    var box = child.getBoundingClientRect();
                    var offset = y - box.top - box.height / 2;
                    if (offset < 0 && offset > closest.offset) {
                        return { offset: offset, element: child };
                    }
                    return closest;
                },
                { offset: Number.NEGATIVE_INFINITY, element: null }
            ).element;
        }

        applySavedOrder();

        var dragging = null;

        container.addEventListener('dragstart', function (e) {
            var handle = e.target.closest('.widget-header__drag-handle');
            if (!handle) return;
            var panel = handle.closest('.' + draggableClass);
            if (!panel || !container.contains(panel)) return;
            dragging = panel;
            panel.classList.add('is-dragging-panel');
            if (typeof onDragStart === 'function') {
                onDragStart();
            }
            e.dataTransfer.effectAllowed = 'move';
            try {
                e.dataTransfer.setData('text/plain', panel.getAttribute(dataAttr) || 'panel');
            } catch (err) {
                /* ignore */
            }
        });

        container.addEventListener('dragend', function () {
            if (!dragging) return;
            dragging.classList.remove('is-dragging-panel');
            dragging = null;
            saveOrder();
        });

        container.addEventListener('dragover', function (e) {
            if (!dragging) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            var afterEl = getDragAfterElement(e.clientY);
            if (afterEl == null) {
                container.appendChild(dragging);
            } else {
                container.insertBefore(dragging, afterEl);
            }
        });

        container.addEventListener('drop', function (e) {
            e.preventDefault();
        });
    }

    function init() {
        initReorderColumn(document.querySelector('main.center-panel'), {
            storageKey: 'cadCenterPanelOrder',
            defaultOrder: ['typification', 'caller', 'address', 'description'],
            dataAttr: 'data-center-panel',
            draggableClass: 'center-panel-draggable',
            onDragStart: closeIncidentPickerIfOpen
        });

        initReorderColumn(document.querySelector('aside.right-panel:not(.dynamic-panel)'), {
            storageKey: 'cadRightPanelOrder',
            defaultOrder: ['map', 'notes'],
            dataAttr: 'data-right-panel',
            draggableClass: 'right-panel-draggable'
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
