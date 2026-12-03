import json, pathlib
base = pathlib.Path('/mnt/data/lys2_work')
data = json.loads((base / 'biographies-complements.json').read_text(encoding='utf-8'))
profiles = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
lines = [
    '/* LYS 2.0 — biographies détaillées et repères publics pour les nouvelles personnalités du dossier UNEF. */',
    '(function(){',
    "  if (typeof D === 'undefined') return;",
    '  const profiles = ' + profiles + ';',
    "  const valid = value => value !== null && value !== undefined && String(value).trim() !== '' && !['—','-','Non renseigné','Non renseignée','Non renseigné publiquement','Non communiqué','À confirmer','À documenter'].includes(String(value).trim());",
    '  for (const [name, profile] of Object.entries(profiles)) {',
    '    const d = D[name];',
    '    if (!d) continue;',
    '    d.bioSections = profile.sections.map(([title,text])=>({title,text}));',
    '    d.profileFacts = [];',
    "    if (valid(profile.birth)) d.profileFacts.push(['NAISSANCE',profile.birth]);",
    "    if (valid(profile.death)) d.profileFacts.push(['DÉCÈS',profile.death]);",
    "    if (valid(profile.studies)) d.profileFacts.push(['FORMATION / PARCOURS',profile.studies]);",
    "    if (valid(profile.role)) d.profileFacts.push(['FONCTION / ACTIVITÉ',profile.role]);",
    "    if (valid(profile.affiliation)) d.profileFacts.push(['AFFILIATION / STRUCTURE',profile.affiliation]);",
    '    if (Array.isArray(profile.additionalFacts)) {',
    '      for (const item of profile.additionalFacts) {',
    '        if (Array.isArray(item) && item.length >= 2 && valid(item[0]) && valid(item[1])) d.profileFacts.push(item);',
    '      }',
    '    }',
    '    if (Array.isArray(profile.mediaAffiliations) && profile.mediaAffiliations.length) {',
    "      const mediaSummary = profile.mediaAffiliations.filter(item => item && valid(item.media)).map(item => item.media + (valid(item.role) ? ' — ' + item.role : '')).join(' · ');",
    "      if (valid(mediaSummary) && !d.profileFacts.some(item => item[0] === 'RÉDACTIONS / MÉDIAS')) d.profileFacts.push(['RÉDACTIONS / MÉDIAS', mediaSummary]);",
    '    }',
    '    d.profileFacts = d.profileFacts.slice(0, 6);',
    '    if (valid(profile.birth)) d.birth = profile.birth;',
    '    if (valid(profile.death)) d.death = profile.death;',
    '    if (valid(profile.studies)) d.studies = profile.studies;',
    '    if (valid(profile.role)) d.dates = profile.role;',
    "    if (valid(profile.affiliation) && !d.parties && /^(?:Union|Rassemblement|Parti|La France|Les |Reconquête|Renaissance|Révolution|Mouvement pour la France|Parti communiste|Parti socialiste)/i.test(profile.affiliation)) d.parties = profile.affiliation;",
    '    if (Array.isArray(profile.sources)) {',
    '      const current = Array.isArray(d.sources) ? d.sources : [];',
    '      const seen = new Set(current.filter(Array.isArray).map(x=>String(x[1])));',
    "      d.sources = current.concat(profile.sources.filter(x=>Array.isArray(x)&&x[1]&&x[1]!=='#'&&!seen.has(String(x[1]))));",
    '    }',
    '    if (Array.isArray(profile.mediaAffiliations)) d.mediaAffiliations = profile.mediaAffiliations;',
    '  }',
    '})();',
    ''
]
(base / 'biographies-complements.js').write_text('\n'.join(lines), encoding='utf-8')
print(f"Generated biographies-complements.js: {len(data)} profiles, {len(lines)} lines, {len(profiles)} JSON chars")
