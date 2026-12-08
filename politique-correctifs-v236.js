/* LYS V236 — correctifs d'affiliations politiques (8 décembre 2026).
   Chargé après les autres compléments afin de garantir l'affichage dans les fiches. */
(function () {
  const updates = {
    "Carl Lang": {
      parties: "Front national (jusqu’au 18 mars 2009) · Parti de la France (depuis le 19 mars 2009 ; cofondateur)",
      sources: [
        ["Parlement européen — historique officiel de Carl Lang (6e législature)", "https://www.europarl.europa.eu/meps/fr/2057/CARL_LANG/history/6"],
        ["Le Parti de la France — site officiel", "https://www.parti-de-la-france.fr/"]
      ]
    },
    "Thomas Joly": {
      parties: "Le Parti de la France (président)",
      sources: [
        ["Le Parti de la France — présentation et publications officielles", "https://www.parti-de-la-france.fr/"],
        ["Le Parti de la France — entretien de Thomas Joly, 11 avril 2026", "https://www.parti-de-la-france.fr/articles/thomas-joly-interviewe-par-riposte-laique.html"]
      ]
    },
    "Guillaume Kasbarian": {
      type: "Politique · député (groupe Ensemble pour la République) · Nouvelle Énergie (adhésion annoncée)",
      dates: "Député d’Eure-et-Loir depuis 2017 · ancien ministre · ralliement à David Lisnard annoncé le 6 décembre 2026",
      parties: "La République en marche · Renaissance (jusqu’au 6 décembre 2026) · Parti de la Liberté (son propre mouvement, 2026) · Nouvelle Énergie (adhésion personnelle annoncée le 6 décembre 2026)",
      historyAppend: "Le 6 décembre 2026, Guillaume Kasbarian annonce son soutien à David Lisnard pour la présidentielle de 2027 et son départ de Renaissance. Il indique qu’il prendra également sa carte à titre personnel chez Nouvelle Énergie, tout en conservant son propre mouvement, le Parti de la Liberté. Cette adhésion personnelle est rapportée comme annoncée dans les sources publiées les 6 et 7 décembre 2026.",
      section: {
        title: "Ralliement à David Lisnard et Nouvelle Énergie (décembre 2026)",
        text: "Le 6 décembre 2026, Guillaume Kasbarian annonce soutenir David Lisnard dans la perspective de l’élection présidentielle de 2027 et quitter Renaissance. Il précise qu’il prendra sa carte à titre personnel chez Nouvelle Énergie, la double adhésion étant possible, tandis qu’il reste à la tête de son propre mouvement, le Parti de la Liberté. LCP rapporte le 7 décembre qu’il a annoncé rejoindre le parti fondé par David Lisnard ; Le Parisien précise les modalités annoncées de cette adhésion personnelle."
      },
      sources: [
        ["LCP — Guillaume Kasbarian annonce rejoindre Nouvelle Énergie, 7 décembre 2026", "https://lcp.fr/actualites/presidentielle-le-depute-et-ancien-ministre-macroniste-guillaume-kasbarian-rejoint-les"],
        ["Le Parisien — Guillaume Kasbarian annonce soutenir David Lisnard et quitter Renaissance, 6 décembre 2026", "https://www.leparisien.fr/elections/presidentielle/presidentielle-2027-lancien-ministre-macroniste-guillaume-kasbarian-annonce-soutenir-david-lisnard-et-son-offre-politique-claire-06-12-2026-LSYTFLA6EVBBRE5IHE5KJHNBZA.php"]
      ]
    }
  };

  function mergeSources(target, rows) {
    const existing = Array.isArray(target.sources) ? target.sources : [];
    const merged = existing.concat(rows || []);
    target.sources = merged.filter((row, index, all) =>
      Array.isArray(row) && row[1] && all.findIndex(other => Array.isArray(other) && other[1] === row[1]) === index
    );
  }

  for (const [name, update] of Object.entries(updates)) {
    if (typeof D !== "undefined" && D[name]) {
      const entry = D[name];
      entry.parties = update.parties;
      if (update.type) entry.type = update.type;
      if (update.dates) entry.dates = update.dates;
      if (update.historyAppend && !String(entry.history || "").includes("Le 6 décembre 2026, Guillaume Kasbarian")) {
        entry.history = (entry.history ? entry.history + "\n\n" : "") + update.historyAppend;
      }
      if (update.section && Array.isArray(entry.bioSections) && !entry.bioSections.some(section => section.title === update.section.title)) {
        entry.bioSections.push(update.section);
      }
      mergeSources(entry, update.sources);
    }

    if (typeof POLITICAL_PERSONAL_DATA !== "undefined") {
      POLITICAL_PERSONAL_DATA[name] = Object.assign(POLITICAL_PERSONAL_DATA[name] || {}, {
        parties: update.parties
      });
    }
  }
})();
