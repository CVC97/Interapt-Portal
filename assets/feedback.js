// The feedback address in the footer, as in the modules' footer (shared/footer/footer.ts there): students report
// bugs and remarks by mail. Every page's footer has an empty <a data-feedback="<page name>">; this fills in the
// address (shown in full, since mailto: opens nothing on lab PCs without a mail program) and a mailto: link with
// the page as subject and its address and design below a line, since reports rarely say where something happened.
// Loaded at the end of <body>, after the footer.

// the same address as FEEDBACK_MAIL in the modules; to be replaced by a dedicated mailbox
const FEEDBACK_MAIL = 'carlo.voncarnap@uni-goettingen.de';

(() => {
    function href(page) {
        const root = document.documentElement;
        const design = (root.dataset.design || 'cvc') + (root.dataset.theme === 'dark' ? ', dunkel' : '');
        const subject = `Lernmodule, ${page}: Rückmeldung`;
        const body = `\r\n\r\n---\r\nSeite: ${location.pathname}${location.search}\r\nDesign: ${design}`;
        return `mailto:${FEEDBACK_MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    document.querySelectorAll('a[data-feedback]').forEach(link => {
        link.textContent = FEEDBACK_MAIL;
        link.href = href(link.dataset.feedback);
        // again on the click: the design may have been switched since the page loaded
        link.addEventListener('click', () => { link.href = href(link.dataset.feedback); });
    });
})();
