/* Gleichungs-Parcours – Turniere und zusätzliche ★★★-Aufgaben.
   Nutzt die Generatoren aus aufgaben.js (Kopie aus dem Gleichungs-Check – bei Änderungen dort hierher kopieren). */
"use strict";
/* Geordnete Gleichung Ax² + Bx + C = 0: geschicktester Weg und Lösungsweg (ein Schritt pro Zeile) */
function wegFor(A, B, C) { return B === 0 ? 0 : C === 0 ? 1 : (A === 1 && B * B === 4 * C) ? 2 : 3; }
function loeseGeordnet(A, B, C) {
  const w = wegFor(A, B, C), lines = [], P = poly([A, X2('x')], [B, 'x'], [C, '']) + ' = 0';
  let roots = [];
  if (w === 0) {
    const r = -C / A;
    lines.push(`${P}${U(op(C))}`);
    if (A !== 1) lines.push(`${glied(A, X2('x'), true)} = ${zf(-C)}${U(': ' + pk(A))}`);
    lines.push(`${X2('x')} = ${zf(r)}`);
    if (r < 0) lines.push('Keine Zahl mal sich selbst ergibt etwas Negatives.');
    else if (r === 0) { lines.push('x = 0'); roots = [0]; }
    else { const k = Math.sqrt(r); lines.push(`Fall 1: x = ${zf(k)}`, `Fall 2: x = ${zf(-k)}`); roots = [-k, k]; }
  } else if (w === 1) {
    lines.push(P, `x · (${poly([A, 'x'], [B, ''])}) = 0`, 'Fall 1: x = 0', `Fall 2: ${poly([A, 'x'], [B, ''])} = 0${U(op(B))}`);
    if (A !== 1) lines.push(`${glied(A, 'x', true)} = ${zf(-B)}${U(': ' + pk(A))}`);
    lines.push(`x = ${zf(-B / A)}`); roots = [0, -B / A];
  } else if (w === 2) {
    const p = B / 2; lines.push(P, `Mittelstück: 2 · ${fmt(Math.abs(p))} · x = ${fmt(Math.abs(B))}x ✓`, `(${KL(p)})<sup>2</sup> = 0`, ...zweiFaelle(p, 0)); roots = [-p];
  } else {
    const D = B * B - 4 * A * C;
    lines.push(...abcWeg(A, B, C).slice(0, -1));
    if (D >= 0) roots = D === 0 ? [-B / (2 * A)] : [(-B + Math.sqrt(D)) / (2 * A), (-B - Math.sqrt(D)) / (2 * A)];
  }
  lines.push(Lm(roots));
  return { weg: w, lines, roots };
}

Object.assign(G, {
  /* ===== ★★★: erst ausmultiplizieren, dann den Weg wählen ===== */
  ausmultGl() {
    let a, b, s, t, c;
    do { a = R(1, 7); b = R(1, 7); s = R(1, 9) * sgn(); t = R(1, 9) * sgn(); c = -a * b - s * t; }
    while (s === t || s + t !== b - a || c === 0 || Math.abs(c) > 60);
    const B = a - b, C = -a * b - c, L0 = loeseGeordnet(1, B, C);
    return TQ({ title: 'Löse die Gleichung.', q: big(`(${KL(a)}) · (${KL(-b)}) = ${zf(c)}`), parts: [wahlWeg(L0.weg), menge(L0.roots)],
      hint: ['① Multipliziere die Klammern aus.', '② Bring alles auf eine Seite. Rechts steht 0.', '③ Schau dir die Steine an.', 'Achtung: Der Satz vom Nullprodukt gilt nur, wenn rechts 0 steht!'],
      sol: [`(${KL(a)}) · (${KL(-b)}) = ${zf(c)}`, `${X2('x')}${glied(-b, 'x', false)}${glied(a, 'x', false)} ${MI} ${a * b} = ${zf(c)}`, `${poly([1, X2('x')], [B, 'x'], [-a * b, ''])} = ${zf(c)}${U(op(c))}`, ...L0.lines] });
  },
  binomWeg() {   // (x + p)² − 2px = d → das Mittelstück fällt weg → Wurzel
    const p = R(2, 7) * sgn(), k = R(2, 9), d = k * k + p * p;
    return TQ({ title: 'Löse die Gleichung.', q: big(`(${KL(p)})<sup>2</sup> ${p > 0 ? MI : '+'} ${2 * Math.abs(p)}x = ${d}`), parts: [wahlWeg(0), menge([-k, k])],
      hint: ['① Löse die Klammer mit der binomischen Formel auf.', '② Fasse zusammen.', '③ Welche Steine bleiben übrig?'],
      sol: [`${poly([1, X2('x')], [2 * p, 'x'], [p * p, ''])} ${p > 0 ? MI : '+'} ${2 * Math.abs(p)}x = ${d}`, `${X2('x')} + ${p * p} = ${d}${U(MI + ' ' + p * p)}`, `${X2('x')} = ${k * k}`, `Fall 1: x = ${k}`, `Fall 2: x = ${MI}${k}`, Lm([-k, k])] });
  },
  klammer2x() {   // (2x + p)² = k²
    const p = (2 * R(0, 4) + 1) * sgn(), k = 2 * R(1, 5) + 1;
    const r1 = (k - p) / 2, r2 = (-k - p) / 2, L2 = `2x${glied(p, '', false)}`;
    return TQ({ title: 'Löse die Gleichung.', q: big(`(${L2})<sup>2</sup> = ${k * k}`), parts: [wahlWeg(0), menge([r1, r2])],
      hint: ['① Lass die Klammer stehen und ziehe die Wurzel.', '② Rechne in jedem Fall:', `${op(p).replace(' ', '&nbsp;')} auf beiden Seiten`, 'dann durch 2 teilen'],
      sol: [`Fall 1: ${L2} = ${k}${U(op(p))}`, `2x = ${zf(k - p)}${U(': 2')}`, `x = ${zf(r1)}`, `Fall 2: ${L2} = ${MI}${k}${U(op(p))}`, `2x = ${zf(-k - p)}${U(': 2')}`, `x = ${zf(r2)}`, Lm([r1, r2])] });
  },
  ordNullAus() {   // x · (x − m) = n·x
    let m, n; do { m = R(1, 9) * sgn(); n = R(1, 9) * sgn(); } while (m + n === 0);
    return TQ({ title: 'Löse die Gleichung.', q: big(`x · (${KL(-m)}) = ${glied(n, "x", true)}`), parts: [wahlWeg(1), menge([0, m + n])],
      hint: ['① Multipliziere die Klammer aus.', '② Bring alles auf eine Seite.', '③ Klammere x aus.', 'Teile nie durch x!'],
      sol: [`${poly([1, X2('x')], [-m, 'x'])} = ${glied(n, "x", true)}${U(op(n, 'x'))}`, `${poly([1, X2('x')], [-(m + n), 'x'])} = 0`, `x · (${KL(-(m + n))}) = 0`, 'Fall 1: x = 0', `Fall 2: ${KL(-(m + n))} = 0${U(op(-(m + n)))}`, `x = ${zf(m + n)}`, Lm([0, m + n])] });
  },
  ergaenzA() {   // a·x² + a·b·x = a·q → erst durch a teilen
    let s, t; do { s = R(1, 9); t = -R(1, 9); if (rand() < .5) [s, t] = [-t, -s]; } while ((s + t) % 2 !== 0 || s + t === 0 || Math.abs(s + t) > 12);
    const a = pick([2, 3]), b = -(s + t), q = -s * t, h = b / 2, H = Math.abs(h), R2 = h * h + q;
    return TQ({ title: 'Löse die Gleichung.', q: big(`${a}${X2('x')}${glied(a * b, 'x', false)} = ${a * q}`), parts: [wahlWeg(3),
      { k: 'num', frage: 'Teile zuerst durch die Zahl vor x². Welche Zahl ist dann die Ecke?', pre: 'Ecke:', ans: h * h }, menge([s, t])],
      hint: [`① Teile die ganze Gleichung durch ${a}.`, '② Bring alles auf eine Seite.', '③ Ergänze die Ecke und ziehe sie gleich wieder ab.'],
      sol: [`${a}${X2('x')}${glied(a * b, 'x', false)} = ${a * q}${U(': ' + a)}`, `${poly([1, X2('x')], [b, 'x'])} = ${q}${U(MI + ' ' + q)}`, `${poly([1, X2('x')], [b, 'x'], [-q, ''])} = 0`, `Ecke: ${H} · ${H} = ${H * H}`,
        `${poly([1, X2('x')], [b, 'x'])} + ${H * H} ${MI} ${H * H} ${MI} ${q} = 0`, `(${KL(h)})<sup>2</sup> ${MI} ${R2} = 0${U('+ ' + R2)}`, `(${KL(h)})<sup>2</sup> = ${R2}`, ...zweiFaelle(h, Math.sqrt(R2)), Lm([s, t])] });
  },
  abcDez() {   // 0,5x² + bx + c = 0
    let s, t; do { s = R(1, 8) * sgn(); t = R(1, 8) * sgn(); } while (s === t || (s + t) % 2 !== 0 || (s * t) % 2 !== 0 || s + t === 0);
    const b = -(s + t) / 2, c = s * t / 2;
    return TQ({ title: 'Löse die Gleichung.', q: big(`0,5${X2('x')}${glied(b, 'x', false)}${glied(c, '', false)} = 0`), parts: [wahlWeg(3), menge([s, t])],
      hint: ['Hier ist a&nbsp;=&nbsp;0,5.', 'Du kannst auch zuerst die ganze Gleichung mal 2 nehmen.'], sol: [...abcWeg(0.5, b, c)] });
  },
  paramC() {   // genau eine Lösung
    const p = R(2, 9) * sgn(), b = 2 * p;
    return TQ({ title: 'Nachdenken', q: `<p>Für welche Zahl c hat die Gleichung</p>${big(`${poly([1, X2('x')], [b, 'x'])} + c = 0`)}<p>genau <b>eine</b> Lösung?</p>`,
      parts: [{ k: 'num', frage: 'Bestimme die Zahl c.', pre: 'c =', ans: p * p }, { k: 'num', frage: 'Löse die Gleichung mit diesem c. Gib die Lösung an.', pre: 'x =', ans: -p }],
      hint: ['Genau eine Lösung heißt: D&nbsp;=&nbsp;0.', 'Oder anders gedacht:', 'Die linke Seite ist eine binomische Formel.', 'Welche Zahl fehlt als Ecke?'],
      sol: [`D = ${pk(b)}<sup>2</sup> ${MI} 4 · 1 · c`, `D = ${b * b} ${MI} 4c`, `${b * b} ${MI} 4c = 0${U('+ 4c')}`, `${b * b} = 4c${U(': 4')}`, `c = ${p * p}`, `(${KL(p)})<sup>2</sup> = 0`, `x = ${zf(-p)}`] });
  },
  rueckwaerts() {   // (x + a)² = b mit gegebenen Lösungen
    let s, t; do { s = R(-9, 9); t = R(-9, 9); } while (s === t || (s + t) % 2 !== 0);
    const a = -(s + t) / 2, b = ((s - t) / 2) ** 2;
    return TQ({ title: 'Rückwärts denken', q: `<p>Eine Gleichung der Form</p>${big('(x + a)<sup>2</sup> = b')}<p>hat die Lösungen <b>${zf(Math.min(s, t))}</b> und <b>${zf(Math.max(s, t))}</b>. Wie groß sind a und b?</p>`,
      parts: [{ k: 'num', frage: 'Bestimme die Zahl a.', pre: 'a =', ans: a }, { k: 'num', frage: 'Bestimme die Zahl b.', pre: 'b =', ans: b }],
      hint: ['Die Mitte zwischen den beiden Lösungen ist −a.', 'Der Abstand von der Mitte zu einer Lösung ist √b.'],
      sol: [`Mitte: ${frac(`${zf(s)} + ${pk(t)}`, '2')} = ${zf(-a)}`, `a = ${zf(a)}`, `Abstand zur Mitte: ${fmt(Math.abs(s - t) / 2)}`, `b = ${fmt(Math.abs(s - t) / 2)} · ${fmt(Math.abs(s - t) / 2)}`, `b = ${b}`, `(${KL(a)})<sup>2</sup> = ${b}`] });
  },
  flaecheZwei() {   // quadratisches Feld wird verlängert UND verbreitert
    let x, d1, d2; do { x = R(4, 12); d1 = R(2, 6); d2 = R(1, 5); } while (d1 === d2);
    const A = (x + d1) * (x + d2);
    const richtig = `(x + ${d1}) · (x + ${d2}) = ${A}`, opts = shuffle([richtig, `${X2('x')} + ${d1} + ${d2} = ${A}`, `(x + ${d1 + d2})<sup>2</sup> = ${A}`, `x · (x + ${d1 + d2}) = ${A}`]);
    const B = d1 + d2, C = d1 * d2 - A, L0 = loeseGeordnet(1, B, C);
    return TQ({ title: 'Flächenaufgabe', q: `<p>Ein quadratisches Aufwärmfeld (Seite x) wird um ${d1}&nbsp;m verlängert und um ${d2}&nbsp;m verbreitert. Das neue Feld ist ${A}&nbsp;m² groß.</p>`,
      parts: [{ k: 'wahl', frage: 'Wähle die Gleichung, die zum Aufwärmfeld passt.', opts, ans: opts.indexOf(richtig) }, wahlWeg(L0.weg), { k: 'num', frage: 'Berechne, wie lang eine Seite des alten Felds war.', pre: 'x =', post: 'm', ans: x }],
      hint: [`Neue Länge: x&nbsp;+&nbsp;${d1}`, `Neue Breite: x&nbsp;+&nbsp;${d2}`, '① Multipliziere aus.', '② Bring alles auf eine Seite.', 'Eine Länge ist nie negativ.'],
      sol: [richtig, `${X2('x')}${glied(d2, 'x', false)}${glied(d1, 'x', false)} + ${d1 * d2} = ${A}`, `${poly([1, X2('x')], [B, 'x'], [d1 * d2, ''])} = ${A}${U(MI + ' ' + A)}`, ...L0.lines.slice(0, -1), `Nur ${x} ist eine Länge.`, `Das alte Feld hatte die Seite ${x}&nbsp;m.`] });
  },
  umfangFlaeche() {   // Absperrband: Umfang und Fläche bekannt
    let w, h; do { w = R(2, 12); h = R(3, 14); } while (w >= h);
    const U2 = w + h, A = w * h;
    const richtig = `x · (${U2} ${MI} x) = ${A}`, opts = shuffle([richtig, `x · (${2 * U2} ${MI} x) = ${A}`, `2x + 2 · (${U2} ${MI} x) = ${A}`, `${X2('x')} = ${A}`]);
    return TQ({ title: 'Flächenaufgabe', q: `<p>Mit ${2 * U2}&nbsp;m Absperrband wird ein Rechteck abgesteckt, das ${A}&nbsp;m² groß ist. Eine Seite heißt x.</p>`,
      parts: [{ k: 'wahl', frage: 'Wähle die Gleichung, die zum Rechteck passt.', opts, ans: opts.indexOf(richtig) }, wahlWeg(3), { k: 'menge', frage: 'Berechne beide Seitenlängen des Rechtecks (in m).', ans: [w, h] }],
      hint: [`Länge + Breite = die Hälfte des Bands = ${U2}&nbsp;m`, 'Eine Seite: x', `Andere Seite: ${U2}&nbsp;−&nbsp;x`],
      sol: [`Länge + Breite = ${U2}`, richtig, `${U2}x ${MI} ${X2('x')} = ${A}${U(`+ ${X2('x')} ${MI} ${U2}x`)}`, `0 = ${poly([1, X2('x')], [-U2, 'x'], [A, ''])}`, ...loeseGeordnet(1, -U2, A).lines.slice(0, -1), `Das Rechteck ist ${w}&nbsp;m breit.`, `Es ist ${h}&nbsp;m lang.`] });
  },
});

/* ---------- Die Turniere: erst leicht, dann schwer – jedes Turnier ein eigenes Niveau ---------- */
const TURNIERE = [
  { id: 't1', name: 'Hofturnier', ort: 'sportplatz', niveau: '★', farbe: '#2e7d32',
    text: 'Grundlagen: Wurzel ziehen, Nullprodukt, binomische Formel, Ecke ergänzen, abc-Formel – so wie in den ★-Übungen.',
    plaetze: [['reinGleich', 'reinNull', 'reinPlus'], ['klammerQ'], ['nullX'], ['binomRueck'], ['ergaenzung'], ['abcEins'], ['diskr'], ['quadratRand']] },
  { id: 't2', name: 'Hallen-Cup', ort: 'neuehalle', niveau: '★★', farbe: '#1f4e79',
    text: 'Sicher rechnen: erst ordnen, keine Lösung, Zahl vor x², Runden, Flächenaufgaben – so wie in den ★★-Übungen.',
    plaetze: [['klammerFaktor', 'reinKeine', 'klammerKeine'], ['nullGleich', 'ordNull'], ['binomForm', 'binomNull', 'ordBinom'], ['ergaenzNull'], ['abcHalb', 'abcMinus'], ['abcRund', 'ordAbc'], ['ordWurzel'], ['rechteck']] },
  { id: 't3', name: 'Alte-Halle-Trophy', ort: 'altehalle', niveau: '★★★', farbe: '#8e3b1e',
    text: 'Knifflig: erst ausmultiplizieren, durch a teilen, rückwärts denken, Flächen mit zwei Maßen – wie in den ★★★-Aufgaben.',
    plaetze: [['ausmultGl'], ['binomWeg', 'ordNullAus'], ['klammer2x'], ['ergaenzA'], ['abcDez'], ['paramC', 'rueckwaerts'], ['flaecheZwei'], ['umfangFlaeche']] },
  { id: 't4', name: 'Großer Preis vom Schloss', ort: 'abend', niveau: '★★ + ★★★', farbe: '#6a1b9a',
    text: 'Generalprobe für die Klassenarbeit: 10 Hindernisse, gemischt aus Hallen-Cup und Trophy, die meisten knifflig.',
    plaetze: [['klammerFaktor', 'nullGleich'], ['ergaenzNull', 'binomForm'], ['abcHalb', 'abcRund'], ['rechteck', 'ordAbc'],
      ['ausmultGl', 'binomWeg'], ['klammer2x', 'ordNullAus'], ['ergaenzA', 'abcDez'], ['paramC', 'rueckwaerts'], ['flaecheZwei'], ['umfangFlaeche']] },
];
function turnierAufgaben(tu) {
  rand = Math.random;
  const liste = tu.plaetze.map(p => makeTask(pick(p)));
  // Generalprobe gemischt, sonst leicht ansteigend: Reihenfolge der Plätze bleibt, nur die erste Hälfte wird etwas gemischt
  return tu.id === 't4' ? shuffle(liste) : liste;
}
