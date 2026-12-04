// The personal code ("Codename") that links a student's module data to their survey answers without a name.
// The browser builds it from the student's answers and sends only the code: the answers themselves (the mother's
// first name, the birthplace, ...) never leave the browser. The server stores the code with the account, checks it
// on a login from a new device (it replaces a password) and never sends it back.
//
// PRELIMINARY (Carlo, 2026-12-04): the scheme is fixed for now but may still change. The questionnaire must ask
// exactly the same, in the same wording and order, with the same rules, or the codes won't match:
//   - umlauts lose their dots (Ä → A, Göttingen → GO), not AE/OE/UE
//   - the birthplace as in the ID card or passport
//   - unknown: XX for letters, 00 for the day
// The code is 4 letters and 2 digits, e.g. MAGO14.
//
// Each part:
//   label    the question, as on the questionnaire, without a number (the login page numbers the parts)
//   hint     how to answer (one line)
//   input    'select' (a dropdown of `options`, [value, text] pairs) or 'letters' (a text field of `length` letters)
//   code     value → this part's piece of the code, or null if the value is incomplete
//   confirm  value → a sentence read back before the account is created ("Ihr Geburtsort beginnt mit „GO“.")
// The server only checks that a code is 2–32 upper-case letters and digits (validCodename() in api/lib.php).

const CODENAME = (() => {
    const UNKNOWN_LETTERS = 'XX';
    const UNKNOWN_DAY = '00';

    // upper case, ß → S, accents and umlauts to the base letter (Ü → U), everything except A–Z dropped
    const letters = text => text.replace(/ß/g, 's').normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');

    const twoLetters = v => (letters(v).length === 2 ? letters(v) : null);

    const days = [['', 'Bitte wählen']];
    for (let d = 1; d <= 31; d++) days.push([String(d).padStart(2, '0'), `${d}.`]);
    days.push([UNKNOWN_DAY, 'Weiß ich nicht']);

    const parts = [
        {
            id: 'mother-name',
            label: 'Die ersten beiden Buchstaben des Vornamens Ihrer Mutter',
            hint: 'Zum Beispiel Martina → MA, Ännchen → AN. Wenn Sie ihn nicht kennen: XX.',
            input: 'letters',
            length: 2,
            code: twoLetters,
            confirm: v => (letters(v) === UNKNOWN_LETTERS
                ? 'Den Vornamen Ihrer Mutter kennen Sie nicht.'
                : `Der Vorname Ihrer Mutter beginnt mit „${letters(v)}“.`),
        },
        {
            id: 'birthplace',
            label: 'Die ersten beiden Buchstaben Ihres Geburtsorts',
            hint: 'Wie im Ausweis oder Pass, z. B. Göttingen → GO. Wenn Sie ihn nicht kennen: XX.',
            input: 'letters',
            length: 2,
            code: twoLetters,
            confirm: v => (letters(v) === UNKNOWN_LETTERS
                ? 'Ihren Geburtsort kennen Sie nicht.'
                : `Ihr Geburtsort beginnt mit „${letters(v)}“.`),
        },
        {
            id: 'mother-day',
            label: 'Der Tag, an dem Ihre Mutter Geburtstag hat',
            hint: 'Nur der Tag, zweistellig: am 7. März → 07.',
            input: 'select',
            options: days,
            code: v => v,
            confirm: v => (v === UNKNOWN_DAY
                ? 'Den Geburtstag Ihrer Mutter kennen Sie nicht.'
                : `Ihre Mutter hat am ${Number(v)}. eines Monats Geburtstag.`),
        },
    ];

    // values: { partId: value } as entered (a select's value, or the letters as typed). The code, or null while a
    // part is missing.
    function build(values) {
        let code = '';
        for (const part of parts) {
            const value = values[part.id];
            if (value === undefined || value === '' || value === null) return null;
            const piece = part.code(value);
            if (!piece) return null;
            code += piece;
        }
        return code;
    }

    return { parts, build, letters };
})();
