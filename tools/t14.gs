// Magic Chef: Turno 14, recursos e ingredientes de la Ronda 4 (22/12). Se puede volver a ejecutar: no duplica filas.
const BASE = 'https://jesleytherabbit-prog.github.io/magic-chef/';
const D = [{"id": "ileen", "n": "Ileen Eaglebone", "t": "A", "st": [4, 12, 8], "c": {"poc": 1, "rit": 0, "pd": 0}, "g": ["Caramelo cambiante", "Voluntad + Cocina", 15, "P", "7hqYn60"], "a": "+4 (Cocina)", "ev": {}, "z": [], "mx": {}}, {"id": "volker", "n": "Volker Krämer", "t": "L", "st": [2, 12, 3], "c": {"poc": 0, "rit": 0, "pd": 0}, "g": ["Fresas de nube", "Percepción + Iniciativa", 9, "P", "o95YjiN"], "a": "+1 (Carpintería)", "ev": {}, "z": [], "mx": {}}, {"id": "irina", "n": "Irina Mills", "t": "A", "st": [7, 12, 9], "c": {"poc": 13, "rit": 0, "pd": 5}, "g": ["Manzana espejo", "Percepción + Empatía", 15, "P", "Jbsod5g"], "a": "+2 (Cocina o Baile)", "ev": {"poc": [["Amortentia a la profesora Vael", 0, "Turno 14", "Con el vínculo con Blake K. Thornton: no gasta puntos"]], "pd": [["Presentación (dado 10)", 1, "Turno 14", ""]]}, "z": [], "mx": {}}, {"id": "derek", "n": "Derek Black", "t": "A", "st": [3, 12, 8], "c": {"poc": 7, "rit": 2, "pd": 8}, "g": ["Setas sollozantes", "Inteligencia + Herbología", 18, "T", "svNefcg"], "a": "g:Bartholomew Pike", "ev": {"pd": [["Presentación (dado 10)", 1, "Turno 14", ""]], "rit": [["Herbivicus (lluvia de pétalos)", 1, "Turno 14", "No suma a la tirada"], ["Climatus (lluvia de pétalos)", 1, "Turno 14", "No suma a la tirada"]]}, "z": [], "mx": {"poc": 28, "pd": 8}}, {"id": "robert", "n": "Robert Stevenson", "t": "R", "st": [9, 12, 9], "c": {"poc": 5, "rit": 0, "pd": 12}, "g": ["Nabo malhumorado", "Destreza + Esquiva", 18, "P", "0Enccxh"], "a": "+3 (Cocina)", "ev": {"pd": [["Presentación (dado 10)", 1, "Turno 14", ""]]}, "z": [["Turno 10", "Conseguido con Influencia: no gasta puntos"]], "mx": {}}, {"id": "logan", "n": "Logan Pusset-Strauss", "t": "R", "st": [8, 12, 8], "c": {"poc": 3, "rit": 0, "pd": 4}, "g": ["Calabaza cantarina", "Carisma + Oratoria", 18, "T", "w0vHOS5"], "a": "+4 (Cocina)", "ev": {"pd": [["Presentación (+4)", 1, "Turno 14", ""]]}, "z": [], "mx": {}}, {"id": "owein", "n": "Owein Higham", "t": "FJ", "st": [3, 11, 0], "c": {"poc": 1, "rit": 0, "pd": 0}, "g": ["Pimiento de dragón galés", "Voluntad + Frialdad", 9, "T", "mdhr1RC"], "a": "+3 (Escritura)", "ev": {}, "z": [], "mx": {}}, {"id": "jennifer", "n": "Jennifer Harrison", "t": "A", "st": [2, 11, 6], "c": {"poc": 0, "rit": 0, "pd": 1}, "g": ["Pimienta lunar", "Percepción + Consciencia", 9, "T", "n81TV1O"], "a": "+1 (Baile)", "ev": {}, "z": [], "mx": {}}, {"id": "emma", "n": "Emma Hakim", "t": "FI", "st": [9, 12, 3], "c": {"poc": 3, "rit": 0, "pd": 5}, "g": ["Miel de abeja de fuego", "Inteligencia + Magizoología", 12, "T", "u3pJnMy"], "a": "+3 (Cocina, Canto, Baile o cualquiera en Experto)", "ev": {}, "z": [["Turno 9", "Con el vínculo con Samir Hakim: no gasta puntos"]], "mx": {}}, {"id": "elizabeth", "n": "Elizabeth Atkinson", "t": "L", "st": [8, 12, 8], "c": {"poc": 23, "rit": 0, "pd": 4}, "g": ["Menta glacial", "Inteligencia + Herbología", 15, "T", "Gb3J0c9"], "a": "+3 (Cocina)", "ev": {"poc": [["Poción Agudizadora de Ingenio", 1, "Turno 14", "Da +4 a la Presentación"]], "pd": [["Presentación (+4)", 1, "Turno 14", "Con la poción llega al tope de +7"]]}, "z": [], "mx": {}}, {"id": "travis", "n": "Travis", "t": "A", "st": [3, 12, 7], "c": {"poc": 1, "rit": 0, "pd": 0}, "g": ["Berenjena gruñona", "Voluntad + Cocina", 12, "T", "9gf8T3a"], "a": "+4 (Cocina)", "ev": {}, "z": [], "mx": {}}, {"id": "miguel", "n": "Miguel Umberland", "t": "R", "st": [1, 12, 6], "c": {"poc": 0, "rit": 0, "pd": 0}, "g": ["Lima chispeante", "Destreza + Esquiva", 12, "P", "FCAQS7P"], "a": "+3 (Pintura/Dibujo)", "ev": {}, "z": [], "mx": {}}, {"id": "hiraki", "n": "Hiraki Mynos", "t": "A", "st": [4, 9, 4], "c": {"poc": 5, "rit": 0, "pd": 1}, "g": ["Bayas saltarinas", "Destreza + Latrocinio", 12, "P", "Ht0j4bF"], "a": "+3 (Cocina)", "ev": {"poc": [["Poción de Gregory el Zalamero", 2, "Turno 14", "Da +4 al Rescate con Estilo"]]}, "z": [], "mx": {}}, {"id": "nick", "n": "Nick Walterson", "t": "A", "st": [4, 12, 6], "c": {"poc": 0, "rit": 0, "pd": 3}, "g": ["Yogur de cabra montesa", "Percepción + Iniciativa", 18, "T", "9ByPsns"], "a": "+1 (Baile)", "ev": {"pd": [["Presentación (dado 10)", 1, "Turno 14", ""], ["Bateo épico de albóndigas", 1, "Turno 14", "Narrativo, sin efecto en la tirada"]]}, "z": [], "mx": {}}, {"id": "robin", "n": "Robin Blackstone", "t": "R", "st": [4, 9, 7], "c": {"poc": 0, "rit": 0, "pd": 1}, "g": ["Leche de unicornio", "Voluntad + Frialdad", 9, "P", "qedjYyo"], "a": "g:Mabel Crumb", "ev": {}, "z": [], "mx": {}}, {"id": "amanda", "n": "Amanda Goldgrasp", "t": "FI", "st": [3, 12, 5], "c": {"poc": 2, "rit": 0, "pd": 1}, "g": ["Huevas de grindylow", "Inteligencia + Magizoología", 9, "T", "9NTqGNe"], "a": "+2 (Carpintería, Forja o Ingeniería)", "ev": {}, "z": [["Turno 8", "Conseguido con Influencia: no gasta puntos"]], "mx": {}}, {"id": "winter", "n": "Winter A. Torrance", "t": "R", "st": [1, 12, 3], "c": {"poc": 0, "rit": 0, "pd": 0}, "g": ["Tomates tímidos", "Destreza + Sigilo", 7, "P", "LGQoRI4"], "a": "g:Dolores Pennyfeather", "ev": {}, "z": [], "mx": {}}, {"id": "maximilian", "n": "Maximilian Jackson", "t": "A", "st": [4, 12, 2], "c": {"poc": 0, "rit": 0, "pd": 0}, "g": ["Vainas de Snargaluff", "Vigor + Pelea", 9, "P", "VcshKfi"], "a": "g:Priya Lakhani", "ev": {}, "z": [], "mx": {}}, {"id": "woojin", "n": "Woojin Moon", "t": "R", "st": [3, 12, 8], "c": {"poc": 1, "rit": 0, "pd": 1}, "g": ["Castañas bumerán", "Vigor + Atletismo", 12, "P", "mX4sK3a"], "a": "+2 (Pintura)", "ev": {}, "z": [], "mx": {}}, {"id": "mark", "n": "Mark Jordan", "t": "A", "st": [0, 5, 9], "c": {"poc": 1, "rit": 0, "pd": 1}, "g": ["Ajo reforzado", "Poder + Pociones", 9, "T", "CoobTZ2"], "a": "g:Bridget Hollis", "ev": {"poc": [["Poción Calmante", 1, "Turno 14", "Da +2 a la Presentación"]]}, "z": [], "mx": {}}];

function actualizar() {
  const ss = SpreadsheetApp.getActive(), log = [];
  try { turnos_(ss, log); } catch (e) { log.push('ERROR Turnos: ' + e); }
  D.forEach(p => { try { ficha_(ss, p, log); } catch (e) { log.push('ERROR ' + p.n + ': ' + e); } });
  SpreadsheetApp.flush();
  const T = ss.getSheetByName('Turnos');
  T.getRange(4, 1, 22, 35).getValues().forEach(r => log.push([r[1]].concat(r.slice(13)).join('|')));
  D.forEach(p => { const v = ss.getSheetByName(p.n).getRange(5, 3, 3, 2).getValues(); const ok = v[0][0] === p.c.poc && v[1][0] === p.c.rit && v[2][0] === p.c.pd; log.push((ok ? 'OK ' : 'DISTINTO ') + p.n + ' ' + JSON.stringify(v)); });
  console.log(log.join('\n')); console.log('FIN_ACT');
}
function img_(p) { return '=IMAGE("https://i.imgur.com/' + p.g[4] + '.png")'; }
function turnos_(ss, log) {
  const sh = ss.getSheetByName('Turnos'); const H = sh.getRange(4, 1, 1, sh.getLastColumn()).getValues()[0]; const col = n => H.indexOf(n) + 1;
  const c14 = col('T14'), cR1 = col('Estrellas R1'), cT = col('Total ★'); let cI = col('Ingrediente R4');
  if (!cI) {
    while (sh.getMaxColumns() < cT + 2) sh.insertColumnAfter(sh.getMaxColumns());
    cI = cT + 2;
    sh.getRange(4, cT - 1, 22, 1).copyTo(sh.getRange(4, cT + 1, 22, 1), { formatOnly: true });
    sh.getRange(4, cT - 1, 22, 1).copyTo(sh.getRange(4, cI, 22, 1), { formatOnly: true });
    sh.getRange(4, cI).setValue('Ingrediente R4');
    sh.setColumnWidth(cT + 1, 52); sh.setColumnWidth(cI, 190);
    [1, 2].forEach(r => { const t = sh.getRange(r, 3).getValue(); sh.getRange(r, 3, 1, cT - 2).breakApart(); sh.getRange(r, 3).copyTo(sh.getRange(r, cT + 1, 1, 2), { formatOnly: true }); sh.getRange(r, 3, 1, cI - 2).merge(); sh.getRange(r, 3).setValue(t); });
    log.push('Turnos: columna de ingredientes creada');
  }
  const N = sh.getRange(1, 2, sh.getLastRow(), 1).getValues().map(r => String(r[0]).trim());
  D.forEach(p => { const r = N.indexOf(p.n) + 1; if (!r) { log.push('Turnos: falta ' + p.n); return; }
    sh.getRange(r, c14, 1, 2).setValues([[p.t, '·']]); sh.getRange(r, cR1, 1, 3).setValues([p.st]);
    sh.getRange(r, cT + 1).setFormula(img_(p)); sh.getRange(r, cI).setValue(p.g[0]);
    if (p.id === 'maximilian') sh.getRange(r, 1).setFormula('=IMAGE("' + BASE + 'sprites/miniaturas/maximilian.png")'); });
  N.forEach((k, i) => { const c = sh.getRange(i + 1, 3);
    if (k === 'Estrellas') c.setValue('Ronda 3 cerrada: ya suma la Base, el Toque, la Presentación y el Rescate con Estilo. Cuchara de Oro de la Ronda 3: Robert, Irina y Mark (9 de 9). Ronda 4 en curso: la Base es domar el ingrediente (Turno 15).');
    if (k === 'Cambios') { const v = String(c.getValue()); if (v.indexOf('Turno 14') < 0) c.setValue(v + ' Turno 14: Emma y Amanda, falta injustificada; Owein, falta justificada.'); } });
}
function ficha_(ss, p, log) {
  const sh = ss.getSheetByName(p.n);
  [['poc', 5], ['rit', 6], ['pd', 7]].forEach(([k, rs]) => {
    if (p.mx[k]) sh.getRange(rs, 4).setValue(p.mx[k]);
    const m = sh.getRange(rs, 3).getFormula().match(/C(\d+):C(\d+)/); if (!m) { log.push(p.n + ' ' + k + ' sin fórmula'); return; }
    const a = Number(m[1]); let z = Number(m[2]);
    const leer = () => sh.getRange(a, 2, z - a + 1, 6).getValues();
    const fila = (txt, pts, fecha, nota) => { const v = leer(); if (v.some(r => String(r[0]) === txt && String(r[4]) === fecha)) return;
      let i = v.findIndex(r => r[0] === '' && r[1] === ''); if (i < 0) { sh.insertRowBefore(z); z++; i = z - 1 - a; const u = sh.getRange(z, 2, 1, 6).getValues(); sh.getRange(a + i, 2, 1, 6).setValues(u); i++; }
      sh.getRange(a + i, 2, 1, 6).setValues([[txt, pts, '🔴 Gastado', 'Magic Chef', fecha, nota]]); };
    if (k === 'poc') p.z.forEach(([f, nota]) => leer().forEach((r, i) => { if (String(r[4]) === f && /^Regalo a la profesora Vael/.test(r[0])) { sh.getRange(a + i, 3).setValue(0); sh.getRange(a + i, 7).setValue(nota); } }));
    (p.ev[k] || []).forEach(e => fila(e[0], e[1], e[2], e[3]));
    let gen = -1, suma = 0; leer().forEach((r, i) => { if (r[0] === 'Usado en el concurso') gen = i; else if (String(r[2]) !== '⚪ Liberado') suma += Number(r[1]) || 0; });
    const resto = p.c[k] - suma; if (resto < 0) log.push('OJO ' + p.n + ' ' + k + ': hoja ' + suma + ', tracker ' + p.c[k]);
    else if (gen >= 0) sh.getRange(a + gen, 3).setValue(resto); else if (resto > 0) fila('Usado en el concurso', resto, '', '');
  });
  const mI = sh.getRange('L4:L10'), mT = sh.getRange('M4:M10'); mI.merge(); mT.merge();
  sh.setColumnWidth(12, 140); sh.setColumnWidth(13, 270);
  sh.getRange('L3').setValue('Tu ingrediente'); sh.getRange('M3').setValue('Ronda 4 · El soufflé del señor Tuck');
  sh.getRange('L3:M3').setFontWeight('bold').setFontColor('#7B1E3A').setHorizontalAlignment('center');
  sh.getRange('L4').setFormula(img_(p)).setHorizontalAlignment('center').setVerticalAlignment('middle');
  const f = p.g[3] === 'P' ? 'a la Presentación' : 'al Toque';
  const arte = p.a.indexOf('g:') === 0 ? '+1 si roleas que ' + p.a.slice(2) + ' te da consejos desde la grada' : 'Tu arte/artesanía: ' + p.a + ', si la roleas';
  const s = p.g[0] + '\n' + p.g[1] + ' contra ' + p.g[2] + '\n' + arte + '\nSi lo domas: +2 ' + f + ' (+3 con dos grados de éxito o más). Si fallas: −2.';
  const b = SpreadsheetApp.newTextStyle().setBold(true).setForegroundColor('#A9573A').build();
  sh.getRange('M4').setWrap(true).setVerticalAlignment('middle').setHorizontalAlignment('left').setFontFamily('Cormorant Garamond').setFontSize(12).setRichTextValue(SpreadsheetApp.newRichTextValue().setText(s).setTextStyle(0, p.g[0].length, b).build());
}
