/* LYS 2.0 — compléments éditoriaux des repères idéologiques.
   Les étiquettes sont des repères de lecture fondés sur des prises de position,
   des programmes et/ou les traditions des organisations auxquelles les personnes
   sont publiquement rattachées. Elles ne sont pas toutes des auto-descriptions. */
(function(){
  const extraDefinitions = {
    'Républicanisme':'Tradition politique qui fait de la souveraineté populaire, de la citoyenneté, de l’égalité devant la loi et d’institutions publiques communes les fondements de la légitimité politique. Les conceptions du rôle de l’État, de la laïcité et de la participation démocratique varient selon les courants républicains.',
    'Social-démocratie':'Courant du socialisme démocratique qui cherche à réduire les inégalités et à protéger les travailleurs par les institutions représentatives, les réformes, la négociation collective et un État social, tout en maintenant une économie largement fondée sur le marché.',
    'Centrisme':'Orientation politique qui privilégie la recherche de compromis entre les familles de gauche et de droite, les réformes graduelles et la modération institutionnelle. Ses formes peuvent être libérales, démocrates-chrétiennes ou sociales.',
    'Démocratie chrétienne':'Famille politique inspirée de la pensée sociale chrétienne, qui associe dignité humaine, solidarité, subsidiarité, pluralisme démocratique et protection des corps intermédiaires. Elle recouvre des sensibilités allant du centre au centre droit.',
    'Anticolonialisme':'Courant politique qui s’oppose à la domination coloniale et défend l’émancipation des peuples colonisés, leur autodétermination et la fin des structures politiques, économiques ou culturelles de dépendance.',
    'Internationalisme':'Orientation qui met l’accent sur la solidarité et la coopération entre peuples et mouvements au-delà des frontières nationales. Ses traditions peuvent être socialistes, pacifistes, syndicales ou liées à la coopération internationale.',
    'Laïcisme':'Courant qui défend une séparation stricte des institutions publiques et des autorités religieuses, ainsi qu’une neutralité de l’État dans l’exercice des cultes. Le terme est parfois employé de façon polémique ; il faut le distinguer du principe juridique de laïcité.',
    'Égalitarisme':'Courant de pensée qui accorde une valeur centrale à l’égalité entre les personnes, notamment en matière de droits, de statut civique et d’accès aux ressources ou aux possibilités. Les conceptions de l’égalité et les moyens de la réaliser diffèrent selon les traditions.',
    'Révolutionnarisme':'Orientation politique qui vise une transformation profonde et rapide de l’ordre institutionnel, social ou économique existant, plutôt que son évolution par des réformes graduelles. Le terme décrit une stratégie ou une tradition et ne renvoie pas à un programme unique.',
    'Constitutionnalisme':'Tradition politique et juridique qui veut soumettre l’exercice du pouvoir à une constitution, à la séparation des pouvoirs et à des garanties institutionnelles protégeant les droits. Ses formes peuvent être monarchiques ou républicaines.',
    'Individualisme':'Courant philosophique et politique qui accorde une place centrale à l’individu, à son autonomie et à ses droits. Il peut s’associer au libéralisme, mais ses implications économiques et sociales varient.',
    'Anticapitalisme':'Ensemble de courants qui contestent le capitalisme, la propriété privée des moyens de production ou la domination des rapports marchands. Les projets proposés vont de la régulation profonde à la socialisation de l’économie.',
    'Écoféminisme':'Courant qui relie les rapports de domination fondés sur le genre aux formes d’exploitation de la nature et des ressources. Il analyse leurs causes communes et défend des transformations sociales et écologiques.',
    'Social-écologie':'Courant qui articule justice sociale et transition écologique, en mettant l’accent sur les inégalités environnementales, les services publics, les conditions de production et la protection des écosystèmes.',
    'Fédéralisme européen':'Projet politique visant à renforcer les institutions communes européennes et à partager certaines compétences souveraines dans un cadre fédéral, doté de pouvoirs démocratiquement contrôlés.',
    'Anticléricalisme':'Courant opposé à l’influence institutionnelle du clergé ou des autorités religieuses sur le pouvoir politique et les affaires publiques. Il peut défendre la séparation des Églises et de l’État sans impliquer une hostilité envers les croyants.',
    'Autoritarisme':'Orientation ou pratique politique qui privilégie un pouvoir exécutif fortement concentré et limite le pluralisme ou les contre-pouvoirs. Le terme décrit un mode d’exercice du pouvoir et ne constitue pas à lui seul une doctrine complète.',
    'Libéralisme économique':'Courant qui privilégie la propriété privée, la liberté d’entreprendre, la concurrence et les mécanismes de marché dans l’organisation de l’économie. Ses défenseurs divergent sur le niveau de réglementation et de protection sociale souhaitable.',
    'Progressisme':'Orientation politique favorable à des réformes visant l’extension des droits, l’égalité civique et l’évolution des institutions et des normes sociales. Le contenu du terme varie selon les périodes et les familles politiques.',
    'Réalisme politique':'Approche des relations internationales qui analyse d’abord les rapports de puissance, les intérêts des États, les contraintes stratégiques et les équilibres militaires. Elle ne constitue pas nécessairement une doctrine partisane ni une adhésion à un gouvernement particulier.',
    'Multipolarisme':'Orientation favorable à un ordre international dans lequel plusieurs pôles de puissance disposent d’une capacité d’action et d’influence, plutôt qu’à une domination exercée par une seule puissance ou un seul bloc.',
    'Protectionnisme':'Orientation économique qui vise à protéger les activités et les producteurs d’un territoire face à la concurrence extérieure, notamment par des droits de douane, des normes, des aides publiques ou des politiques industrielles. Ses degrés et ses instruments varient selon les courants.',
    'Assimilationnisme':'Orientation qui met l’accent sur l’adoption, par les nouveaux arrivants, d’un cadre civique et culturel commun, notamment la langue, les lois et les règles de la société d’accueil. Les conceptions de cette adoption et les politiques proposées diffèrent selon les contextes.',
    'Antimondialisme':'Courant critique de la mondialisation lorsqu’elle est considérée comme affaiblissant les souverainetés politiques, les économies locales ou les cultures nationales. Il rassemble des sensibilités diverses et ne suppose pas nécessairement un rejet de tout échange international.'
  };
  Object.assign(LYS_IDEOLOGY_DEFINITIONS, extraDefinitions);
  Object.assign(DEFINITIONS, extraDefinitions);

  /* L’antisionisme est défini ici uniquement comme une opposition au sionisme.
     Les prises de position d'une personne sont documentées séparément. */
  const antiZionismDefinition = 'Position politique d’opposition au sionisme. Les motifs et les formes de cette opposition varient selon les courants et les contextes.';
  LYS_IDEOLOGY_DEFINITIONS['Anti-sionisme'] = antiZionismDefinition;
  DEFINITIONS['Anti-sionisme'] = antiZionismDefinition;

  /* Ajouts ciblés. Quand une personne est rattachée à un parti ou un mouvement,
     certaines bulles décrivent aussi les orientations publiques de cette famille
     politique. Elles ne prétendent pas être des déclarations personnelles. */
  const additionsByPerson = {
    'Alain Peyrefitte':['Libéralisme'],
    'Alain Soral':['Anti-impérialisme'],
    'Aleksandar Nikolic':['Souverainisme'],
    'Anasse Kazib':['Internationalisme'],
    'Antoine Léaument':['Républicanisme'],
    'Aurore Bergé':['Progressisme','Républicanisme'],
    'Bally Bagayoko':['Égalitarisme','Internationalisme'],
    'Benjamin Nart':['Patriotisme','Républicanisme'],
    'Bernard Cazeneuve':['Républicanisme','Laïcisme','Social-démocratie'],
    'Bernard Tapie':['Centrisme','Progressisme'],
    'Bernard-Henri Lévy':['Républicanisme'],
    'Caroline Galactéros':['Réalisme politique','Multipolarisme'],
    'Charles de Gaulle':['Républicanisme','Constitutionnalisme'],
    'Danielle Mitterrand (née Gouze)':['Anticolonialisme','Internationalisme','Égalitarisme'],
    'David Lisnard':['Libéralisme économique'],
    'Dominique de Villepin':['Souverainisme','Patriotisme'],
    'Emmanuel Macron':['Libéralisme','Progressisme'],
    'Emmanuel-Joseph Sieyès':['Républicanisme','Constitutionnalisme','Souverainisme'],
    'Florian Philippot':['Patriotisme'],
    'Francis Lalanne':['Populisme','Républicanisme'],
    'François Asselineau':['Souverainisme','Patriotisme','Républicanisme'],
    'François Bayrou':['Centrisme','Démocratie chrétienne','Humanisme','Républicanisme'],
    'François Hollande':['Social-démocratie','Républicanisme'],
    'François Mitterrand':['Social-démocratie','Républicanisme','Internationalisme'],
    'François Ruffin':['Égalitarisme'],
    'François-Xavier Bellamy':['Démocratie chrétienne'],
    'Gabriel Attal':['Libéralisme','Progressisme','Républicanisme'],
    'Georges Pompidou':['Libéralisme','Républicanisme'],
    'Georges-Jacques Danton':['Républicanisme','Révolutionnarisme','Anticléricalisme'],
    'Gérald Darmanin':['Républicanisme','Laïcisme','Gaullisme'],
    'Gérard Larcher':['Républicanisme','Centrisme','Libéralisme'],
    'Gérault Verny':['Nationalisme'],
    'Hilaire Bouyé':['Conservatisme'],
    'Houria Bouteldja':['Anticolonialisme','Internationalisme'],
    'Hervé Moreau':['Gaullisme','Républicanisme','Conservatisme'],
    'Jacques Attali':['Humanisme'],
    'Jacques Chirac':['Républicanisme','Social-démocratie'],
    'Jean Castex':['Social-démocratie','Républicanisme','Conservatisme'],
    "Jean d'Orléans":['Conservatisme'],
    'Jean-Christophe Napoléon Bonaparte':['Conservatisme','Patriotisme'],
    'Jean-Marc Ayrault':['Social-démocratie','Républicanisme','Laïcisme'],
    'Jean-Marie Le Pen':['Souverainisme','Populisme'],
    'Jean-Paul Marat':['Républicanisme','Révolutionnarisme','Égalitarisme'],
    'Jean-Philippe Tanguy':['Conservatisme'],
    'Jean-Yves Le Gallou':['Populisme'],
    'Juan Branco':['Souverainisme','Euroscepticisme','Frexitisme','Républicanisme'],
    'Julien Odoul':['Souverainisme'],
    'Julien Rochedy':['Patriotisme','Souverainisme'],
    'Jérôme Guedj':['Social-démocratie','Républicanisme'],
    'Laurent Wauquiez':['Gaullisme','Libéralisme économique'],
    'Lazare Carnot':['Républicanisme','Révolutionnarisme','Constitutionnalisme'],
    'Lionel Jospin':['Social-démocratie','Républicanisme','Laïcisme'],
    'Louis Aliot':['Souverainisme'],
    'Louis de Bourbon':['Conservatisme'],
    'Louis-Napoléon Bonaparte':['Autoritarisme','Populisme'],
    'Léon Deffontaines':['Communisme','Égalitarisme'],
    'Manon Aubry':['Antilibéralisme'],
    'Manuel Bompard':['Républicanisme','Égalitarisme'],
    'Manuel Valls':['Républicanisme','Laïcisme'],
    'Marie Toussaint':['Social-écologie'],
    'Marine Tondelier':['Social-écologie','Féminisme','Progressisme'],
    'Marlène Schiappa':['Libéralisme','Social-libéralisme','Progressisme','Républicanisme'],
    'Martine Aubry':['Social-démocratie'],
    'Maximilien Robespierre':['Républicanisme','Égalitarisme','Révolutionnarisme','Anticléricalisme'],
    'Michel Barnier':['Conservatisme'],
    'Nathalie Arthaud':['Internationalisme','Anticapitalisme'],
    'Nicolas Bay':['Souverainisme'],
    'Nicolas Dupont-Aignan':['Patriotisme','Gaullisme','Républicanisme'],
    'Nicolas Sarkozy':['Gaullisme','Républicanisme'],
    'Olivier Faure':['Social-démocratie','Républicanisme'],
    'Olivier Marleix':['Républicanisme'],
    'Paul Barras':['Républicanisme','Constitutionnalisme','Anticléricalisme','Libéralisme'],
    'Paul Secondi':['Républicanisme','Patriotisme','Souverainisme','Humanisme','Centrisme'],
    'Paul-Marie Coûteaux':['Gaullisme','Patriotisme'],
    'Philippe Pétain':['Autoritarisme'],
    'Philippe de Villiers':['Conservatisme'],
    'Pierre Bérégovoy':['Social-démocratie','Républicanisme','Humanisme'],
    'Pierre-Yves Rougeyron':['Patriotisme'],
    'Prisca Thevenot':['Républicanisme','Progressisme','Féminisme'],
    'Rachida Dati':['Républicanisme'],
    'Raphaël Glucksmann':['Social-démocratie','Humanisme','Écologisme','Progressisme'],
    'Raymond Barre':['Centrisme','Libéralisme économique','Républicanisme'],
    'René Coty':['Républicanisme','Centrisme','Constitutionnalisme','Libéralisme économique'],
    'Richard Ferrand':['Libéralisme','Centrisme','Républicanisme'],
    'Rima Hassan':['Anticolonialisme','Internationalisme'],
    'Robert Badinter':['Républicanisme','Progressisme'],
    'Sandrine Rousseau':['Écoféminisme','Social-écologie','Progressisme'],
    'Simone Veil':['Républicanisme','Démocratie chrétienne'],
    'Sophia Chikirou':['Populisme'],
    'Sébastien Chenu':['Souverainisme'],
    'Sébastien Lecornu':['Républicanisme','Libéralisme','Conservatisme','Patriotisme'],
    'Ségolène Royal':['Progressisme','Social-démocratie'],
    'Thomas Portes':['Anticolonialisme'],
    'Valérie Hayer':['Fédéralisme européen','Progressisme','Libéralisme','Républicanisme'],
    'Valérie Pécresse':['Conservatisme','Républicanisme'],
    'Valéry Giscard d’Estaing':['Centrisme','Fédéralisme européen'],
    'Vincent Auriol':['Républicanisme','Social-démocratie','Laïcisme','Internationalisme'],
    'Vincent Lapierre':['Populisme'],
    'Yannick Jadot':['Social-écologie','Progressisme','Animalisme'],
    'Grégory Tabibian':['Individualisme','Révolutionnarisme'],
    'Emmanuel Todd':['Souverainisme','Protectionnisme','Anti-impérialisme','Multipolarisme'],
    'Florence Bergeaud-Blackler':['Laïcisme','Assimilationnisme','Républicanisme'],
    'Tom Benoit':['Euroscepticisme','Antimondialisme','Protectionnisme'],
    'Édith Cresson':['Social-démocratie','Féminisme','Républicanisme'],
    'Édouard Philippe':['Centrisme','Libéralisme','Républicanisme'],
    'Éric Ciotti':['Souverainisme','Nationalisme']
  };

  const normalize = value => String(value||'')
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .toLocaleLowerCase('fr-FR').replace(/[’‘`´']/g,"'")
    .replace(/[^a-z0-9]+/g,' ').trim();
  const canonical = value => POLITICAL_IDEOLOGY_ALIASES[String(value||'').trim()] || String(value||'').trim();
  const people = new Set([
    ...Object.keys(POLITICAL_METER||{}),
    ...Object.keys(POLITICAL_IDEOLOGY_SECONDARY||{})
  ]);
  const applied = {};
  const remaining = [];
  for (const [name, candidates] of Object.entries(additionsByPerson)) {
    if (!people.has(name) || POLITICAL_IDEOLOGY_EXCLUDED?.has?.(name)) continue;
    const primary = POLITICAL_METER[name]?.label ? [POLITICAL_METER[name].label] : [];
    const explicit = Array.isArray(D?.[name]?.ideologies) ? D[name].ideologies : [];
    const secondary = Array.isArray(POLITICAL_IDEOLOGY_SECONDARY[name]) ? POLITICAL_IDEOLOGY_SECONDARY[name] : [];
    const seen = new Set([...primary,...explicit,...secondary].map(canonical).map(normalize));
    const added = [];
    for (const candidate of candidates) {
      const normalized = normalize(canonical(candidate));
      if (!normalized || seen.has(normalized)) continue;
      seen.add(normalized);
      added.push(canonical(candidate));
    }
    if (added.length) {
      POLITICAL_IDEOLOGY_SECONDARY[name] = [...secondary,...added];
      applied[name] = added;
    }
  }
  for (const name of people) {
    if (POLITICAL_IDEOLOGY_EXCLUDED?.has?.(name)) continue;
    const primary = POLITICAL_METER[name]?.label ? [POLITICAL_METER[name].label] : [];
    const explicit = Array.isArray(D?.[name]?.ideologies) ? D[name].ideologies : [];
    const secondary = Array.isArray(POLITICAL_IDEOLOGY_SECONDARY[name]) ? POLITICAL_IDEOLOGY_SECONDARY[name] : [];
    const count = new Set([...primary,...explicit,...secondary].map(canonical).map(normalize)).size;
    if (count < 5) remaining.push({name,count});
  }

  if (POLITICAL_METER_PERSONAL_NOTES) {
    POLITICAL_METER_PERSONAL_NOTES['Emmanuel Todd'] = 'Le repère Libéralisme reprend son auto-description de « libéral de gauche ». Protectionnisme et Souverainisme s’appuient sur ses prises de position explicites en faveur du protectionnisme européen et sur ses analyses de la souveraineté des États-nations. Anti-impérialisme et Multipolarisme résument son analyse critique de l’ordre international dominé par les États-Unis et son intérêt pour un ordre fondé sur plusieurs pôles de puissance. Sources : Emmanuel Todd, « Souverainetés nationales et divergence des populismes » et « Le retour de la question allemande ».';
    POLITICAL_METER_PERSONAL_NOTES['Florence Bergeaud-Blackler'] = 'Souverainisme et Libéralisme reprennent son auto-description. Laïcisme, Assimilationnisme et Républicanisme sont des repères éditoriaux déduits de ses prises de position publiques sur la séparation du religieux et du politique, l’assimilation, les frontières et la primauté de la démocratie sur la théocratie ; ils ne sont pas présentés comme des auto-étiquettes. Source : entretien des Jeunes IHEDN (2025) et biographie professionnelle.';
    POLITICAL_METER_PERSONAL_NOTES['Tom Benoit'] = 'Libéralisme et Souverainisme reprennent le positionnement affiché dans sa présentation éditoriale. Euroscepticisme renvoie à ses critiques de la gouvernance européenne et de l’euro ; Antimondialisme et Protectionnisme résument ses critiques de la mondialisation économique et son plaidoyer pour la souveraineté économique et la protection des économies nationales. Ces repères sont des synthèses de positions publiques, non des auto-descriptions supplémentaires. Sources : Reprenons le contrôle !, France-Soir et entretiens de 2024.';
  }

  if (POLITICAL_METER_PERSONAL_NOTES && POLITICAL_METER_PERSONAL_NOTES['Marlène Schiappa']) {
    POLITICAL_METER_PERSONAL_NOTES['Marlène Schiappa'] = 'Le repère Féminisme repose sur son engagement public et son auto-identification. Les autres bulles renvoient à des orientations associées à la famille politique présidentielle au sein de laquelle elle a exercé ses responsabilités ; elles ne sont pas présentées comme des auto-descriptions personnelles.';
  }
  if (POLITICAL_METER_PERSONAL_NOTES) {
    POLITICAL_METER_PERSONAL_NOTES['Hervé Moreau'] = 'Les repères Gaullisme et droite républicaine reprennent ses déclarations publiques. Les bulles Patriotisme et Souverainisme s’appuient sur son engagement politique et la ligne de son mouvement Notre Nation ; Conservatisme décrit son positionnement dans la droite républicaine. Sources : L’Essor, 2021 et 2025.';
    POLITICAL_METER_PERSONAL_NOTES['Grégory Tabibian'] = 'Les repères Libéralisme, Souverainisme et Individualisme reprennent ses positions exprimées en entretien. Le repère Révolutionnarisme décrit son soutien public à une transformation radicale de l’ordre politique, qu’il présente comme pouvant passer par le vote. Sources : entretiens et prises de position publiques recensés dans PolitiWiki.';
  }
  if (POLITICAL_METER_PERSONAL_NOTES && POLITICAL_METER_PERSONAL_NOTES['Sébastien Lecornu']) {
    POLITICAL_METER_PERSONAL_NOTES['Sébastien Lecornu'] = 'Le repère Gaullisme reprend sa culture politique revendiquée. Les autres bulles résument des courants associés à son positionnement dans la droite républicaine et à ses affiliations politiques ; elles ne constituent pas toutes des auto-descriptions.';
  }

  const panels = document.querySelectorAll('.political-ideology-head p');
  panels.forEach(node => {
    node.textContent = 'Repères établis à partir des prises de position publiques, des programmes et des traditions politiques associées au parcours. Ils ne sont pas nécessairement des auto-descriptions ; leur nombre dépend des éléments documentés.';
  });

  window.LYS_IDEOLOGY_COMPLEMENTS = {
    examined: people.size,
    qualified: people.size - remaining.length,
    updated: Object.keys(applied).length,
    remaining: remaining,
    additions: applied
  };
})();
