/* Designs and light/dark, shared by the portal's pages. Loaded without defer in the <head>, so both attributes are
   set before the first paint (no flash). The modules' ThemeService (core/services/theme.ts) follows the same rule
   with the same storage keys, so a choice made here carries over to them and back.

   <html data-design="m">  the chosen design; none = CVC, so CSS written for CVC needs no selector
   <html data-theme="dark"> dark mode, only where the design has one

   'theme' keeps the student's own light/dark wish also while a design without dark mode is active: switching back
   to CVC brings dark back. To add a design: one entry below, one stylesheet (assets/design-<id>.css, linked by the
   pages), and the same entry in the modules' DESIGNS (theme.ts) and their index.html. A design without a landing
   page of its own uses CVC's (index.html) and restyles it. */
(function () {
    var DESIGNS = [
        { id: 'cvc', label: 'CVC', dark: true,  landing: 'index.html' },
        { id: 'm',   label: 'M',   dark: false, landing: 'index-m.html' },
        { id: 'classic', label: 'Classic', dark: false, landing: 'index.html' },
        { id: 'barbie', label: 'Barbie', dark: false, landing: 'index.html' }
    ];
    var DEFAULT = 'cvc';
    var root = document.documentElement;

    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }   // storage blocked: defaults
    }

    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* not remembered */ }
    }

    function find(id) {
        for (var i = 0; i < DESIGNS.length; i++) if (DESIGNS[i].id === id) return DESIGNS[i];
        return null;
    }

    function current() {
        return find(read('design')) || find(DEFAULT);
    }

    function wantsDark() {
        return read('theme') === 'dark';
    }

    function apply() {
        var design = current();
        if (design.id === DEFAULT) root.removeAttribute('data-design');
        else root.setAttribute('data-design', design.id);
        if (design.dark && wantsDark()) root.setAttribute('data-theme', 'dark');
        else root.removeAttribute('data-theme');
        syncControls();
    }

    // The select shows the design; the toggle is greyed out, never hidden, where the design has no dark mode.
    function syncControls() {
        var design = current();
        var selects = document.querySelectorAll('select[data-design-select]');
        for (var i = 0; i < selects.length; i++) selects[i].value = design.id;
        var toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.disabled = !design.dark;
            toggle.title = design.dark ? '' : 'Design ' + design.label + ' hat keinen dunklen Modus';
        }
    }

    function setDesign(id) {
        var design = find(id);
        if (!design) return;
        write('design', design.id);
        // on a landing page, a design with another landing page means going there
        var landing = root.getAttribute('data-landing');
        if (landing && landing !== design.landing) {
            location.href = design.landing + location.hash;
            return;
        }
        apply();
    }

    // Called in a landing page's <head> with its own file name: go to the chosen design's landing page before
    // anything is drawn, if that is another one.
    function landing(page) {
        root.setAttribute('data-landing', page);
        var design = current();
        if (design.landing !== page) location.replace(design.landing + location.hash);
    }

    function toggleTheme() {
        if (!current().dark) return;
        write('theme', wantsDark() ? 'light' : 'dark');
        apply();
    }

    function buildSelect(select) {
        if (select.options.length) return;
        DESIGNS.forEach(function (d) {
            var option = document.createElement('option');
            option.value = d.id;
            option.textContent = d.label;
            select.appendChild(option);
        });
        select.addEventListener('change', function () { setDesign(select.value); });
    }

    apply();

    document.addEventListener('DOMContentLoaded', function () {
        var selects = document.querySelectorAll('select[data-design-select]');
        for (var i = 0; i < selects.length; i++) buildSelect(selects[i]);
        var toggle = document.getElementById('theme-toggle');
        if (toggle) toggle.addEventListener('click', toggleTheme);
        syncControls();
    });

    // another tab changed the design or the theme: follow it
    window.addEventListener('storage', function (event) {
        if (event.key !== 'design' && event.key !== 'theme') return;
        var page = root.getAttribute('data-landing');
        if (page) landing(page);
        apply();
    });

    window.InteraptDesign = { DESIGNS: DESIGNS, current: current, setDesign: setDesign, landing: landing };
})();
