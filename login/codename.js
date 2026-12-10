// The personal code ("Codename") that links a student's module data to their survey answers without a name.
// The browser builds it from the student's answers and sends only the code: the answers themselves (the mother's
// first name, the birth month, ...) never leave the browser. The server stores the code with the account, checks it
// on a login from a new device (it replaces a password) and never sends it back.
//
// PRELIMINARY (Carlo, 2026-12-07): the survey's scheme (K1–K4), taken over as it is asked there; K1 and K2 (the
// first and second letter of the mother's first name) are one field here. The questionnaire must ask exactly the
// same, in the same order, with the same rules, or the codes won't match:
//   - umlauts lose their dots (Ö → O), not OE; ß counts as S
//   - the birth month as two digits (07, not 7): the student's own („Ihr eigener“), not the mother's
//   - the birthplace as in the Personalausweis (not the hospital's town next door)
//   - every part is required: the survey has no „unknown“
// The code is 2 letters, 2 digits and 1 letter, e.g. MA07G.
//
// Each part:
//   label    the question, as on the questionnaire, without a number (the login page numbers the parts)
//   hint     how to answer (one line)
//   input    'select' (a dropdown of `options`, [value, text] pairs) or 'letters' (a text field of `length` letters)
//   code     value → this part's piece of the code, or null if the value is incomplete
//   confirm  value → a sentence read back before the account is created ("Sie sind im Juli geboren.")
// The server only checks that a code is 2–32 upper-case letters and digits (validCodename() in api/lib.php).

const CODENAME = (() => {
    const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
        'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

    // upper case, ß → S, accents and umlauts to the base letter (Ü → U), everything except A–Z dropped
    const letters = text => text.replace(/ß/g, 's').normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');

    const exactlyLetters = n => v => (letters(v).length === n ? letters(v) : null);

    // the number first, as the survey asks it; the name beside it, so the number can't be misread
    const months = [['', 'Bitte wählen']];
    MONTHS.forEach((name, i) => {
        const value = String(i + 1).padStart(2, '0');
        months.push([value, `${value} – ${name}`]);
    });

    const parts = [
        {
            id: 'mother-name',
            label: 'Erster und zweiter Buchstabe des Vornamens Ihrer Mutter oder der Person, '
                + 'die diese Rolle für Sie einnimmt (A–Z)',
            hint: 'Zum Beispiel Martina → MA, Ännchen → AN.',
            input: 'letters',
            length: 2,
            code: exactlyLetters(2),
            confirm: v => `Der Vorname Ihrer Mutter (oder der Person in dieser Rolle) beginnt mit „${letters(v)}“.`,
        },
        {
            id: 'birth-month',
            label: 'Ihr eigener Geburtsmonat (01–12)',
            hint: 'Zum Beispiel 07 für Juli.',
            input: 'select',
            options: months,
            code: v => v,
            confirm: v => `Sie sind im ${MONTHS[Number(v) - 1]} geboren.`,
        },
        {
            id: 'birthplace',
            label: 'Anfangsbuchstabe Ihres Geburtsorts (A–Z)',
            hint: 'Wie im Personalausweis, z. B. Göttingen → G.',
            input: 'letters',
            length: 1,
            code: exactlyLetters(1),
            confirm: v => `Ihr Geburtsort beginnt mit „${letters(v)}“.`,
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
