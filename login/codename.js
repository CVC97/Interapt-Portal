// The personal code ("Codename") that links a student's module data to their survey answers without a name.
// The browser builds it from the student's answers and sends only the code: the answers themselves (the teacher's
// initials, the mother's birthday, ...) never leave the browser. The server stores the code with the account, checks
// it on a login from a new device (it replaces a password) and never sends it back.
//
// PRELIMINARY (Carlo, 2026-12-06): the scheme replaced the first one (the mother's first name, the birthplace, the
// mother's birthday) after the privacy department's objection, and may still change. The questionnaire must ask
// exactly the same, in the same wording and order, with the same rules, or the codes won't match:
//   - umlauts lose their dots (Ä → A, Özdemir → OR), not AE/OE/UE; ß counts as S
//   - unknown: XX for letters, 00 for the day
// The code is 2 letters and 3 digits, e.g. MR051.
//
// Each part:
//   label    the question, as on the questionnaire, without a number (the login page numbers the parts)
//   hint     how to answer (one line)
//   input    'select' (a dropdown of `options`, [value, text] pairs) or 'letters' (a text field of `length` letters)
//   code     value → this part's piece of the code, or null if the value is incomplete
//   confirm  value → a sentence read back before the account is created ("… beginnt mit „M“ und endet mit „R“.")
// The server only checks that a code is 2–32 upper-case letters and digits (validCodename() in api/lib.php).

const CODENAME = (() => {
    const UNKNOWN_LETTERS = 'XX';
    const UNKNOWN_DAY = '00';
    const MOST_SIBLINGS = 9;    // one digit: 9 stands for „9 oder mehr“

    // upper case, ß → S, accents and umlauts to the base letter (Ü → U), everything except A–Z dropped
    const letters = text => text.replace(/ß/g, 's').normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');

    const twoLetters = v => (letters(v).length === 2 ? letters(v) : null);

    const days = [['', 'Bitte wählen']];
    for (let d = 1; d <= 31; d++) days.push([String(d).padStart(2, '0'), `${d}.`]);
    days.push([UNKNOWN_DAY, 'Weiß ich nicht']);

    const siblings = [['', 'Bitte wählen']];
    for (let n = 0; n < MOST_SIBLINGS; n++) siblings.push([String(n), String(n)]);
    siblings.push([String(MOST_SIBLINGS), `${MOST_SIBLINGS} oder mehr`]);

    const parts = [
        {
            id: 'teacher-name',
            label: 'Der erste und der letzte Buchstabe des Nachnamens Ihres/r Klassenlehrer:in in der Grundschule',
            hint: 'Zum Beispiel MR für MülleR. Wenn Sie ihn nicht mehr wissen: XX.',
            input: 'letters',
            length: 2,
            code: twoLetters,
            confirm: v => {
                const code = letters(v);
                return code === UNKNOWN_LETTERS
                    ? 'Den Nachnamen Ihrer Klassenlehrkraft in der Grundschule wissen Sie nicht mehr.'
                    : `Der Nachname Ihrer Klassenlehrkraft in der Grundschule beginnt mit „${code[0]}“ `
                      + `und endet mit „${code[1]}“.`;
            },
        },
        {
            id: 'mother-day',
            label: 'Die ersten beiden Ziffern des Geburtstages Ihrer Mutter '
                + '(oder der Person, die Sie am ehesten in dieser Rolle sehen)',
            hint: 'Nur der Tag, zweistellig: 05 für 05. Januar 1970.',
            input: 'select',
            options: days,
            code: v => v,
            confirm: v => (v === UNKNOWN_DAY
                ? 'Den Geburtstag Ihrer Mutter kennen Sie nicht.'
                : `Ihre Mutter hat am ${Number(v)}. eines Monats Geburtstag.`),
        },
        {
            id: 'younger-siblings',
            label: 'Die Anzahl Ihrer Geschwister, die jünger als Sie selbst sind',
            hint: '0, falls Sie keine jüngeren Geschwister haben.',
            input: 'select',
            options: siblings,
            code: v => v,
            confirm: v => {
                const n = Number(v);
                if (n === 0) return 'Sie haben keine jüngeren Geschwister.';
                if (n === 1) return 'Sie haben ein jüngeres Geschwisterkind.';
                if (n === MOST_SIBLINGS) return `Sie haben ${n} oder mehr jüngere Geschwister.`;
                return `Sie haben ${n} jüngere Geschwister.`;
            },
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
