/* LYS V228 — Complément des bulles « Croyances » des pictogrammes « Croyances ».
   Ce fichier ne modifie aucun champ biographique (naissance, union, formation,
   fonction, mandat, affiliations ou texte de biographie). Il ajoute uniquement
   la propriété beliefBubble lue par la petite bulle de repères biographiques. */
(function () {
  if (typeof D === 'undefined' || !D) return;

  const ICONS = Object.freeze({
    catholic: 'assets/croyances/catholicisme.png',
    christian: 'assets/croyances/christianisme.png',
    judaism: 'assets/croyances/judaisme.webp',
    islam: 'assets/croyances/islam.png',
    freemasonry: 'assets/croyances/franc-maconnerie.png',
    agnostic: 'assets/croyances/agnostique.png',
    orthodox: 'assets/croyances/orthodoxie.png',
    buddhist: 'assets/croyances/bouddhisme.png',
    laicard: 'assets/croyances/laicard.webp'
  });

  /* Les libellés restent volontairement courts dans l'interface.
     Les notes de source sont conservées dans les données, mais ne sont pas affichées. */
  const assignments = {
    'Marion Maréchal': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'La Vie — déclarations personnelles sur sa foi et sa pratique'
    },
    'Jean-Marie Le Pen': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Le Monde — baptême catholique et attachement à cette identité'
    },
    'Simone Veil': {
      label: 'Judaïsme', icon: ICONS.judaism,
      source: 'info.gouv.fr — identité juive, approche laïque et culturelle'
    },
    'Shannon Seban': {
      label: 'Judaïsme', icon: ICONS.judaism,
      source: 'La Dépêche — déclaration publique d’identité juive'
    },
    'Paul-Marie Coûteaux': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Le Parisien — se décrit comme « catholique et romain »'
    },
    'Philippe de Villiers': {
      label: 'Catholique laïque', icon: ICONS.catholic,
      source: 'Philippe de Villiers — se décrit comme « catholique laïque »'
    },
    'François Asselineau': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Houria Bouteldja': {
      label: 'Musulmane', icon: ICONS.islam,
      source: 'Ehko — se définit comme musulmane'
    },
    'Alain Soral': {
      label: 'Culture catholique', icon: ICONS.catholic,
      source: 'Égalité et Réconciliation — référence à une culture catholique revendiquée'
    },
    'Louis Aliot': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Le Monde — catholique non pratiquant'
    },
    'Julien Rochedy': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Déclaration personnelle rapportée dans une vidéo publiée sur Dailymotion'
    },
    'Jean-Eudes Gannat': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Le Monde — profil public'
    },
    "Jean d'Orléans": {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'France Catholique — foi chrétienne de confession catholique'
    },
    'Louis de Bourbon': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Jubilé de la Vendée — foi catholique publiquement revendiquée'
    },
    'Francis Lalanne': {
      label: 'Chrétien', icon: ICONS.christian,
      source: 'L’1visible — foi chrétienne exprimée; confession non précisée'
    },
    'Jean-Luc Mélenchon': {
      label: 'Franc-maçon', icon: ICONS.freemasonry,
      source: 'Le Parisien — entrée au Grand Orient de France en 1983'
    },
    'Jean-Paul Marat': {
      label: 'Franc-maçon', icon: ICONS.freemasonry,
      source: 'Persée — initiation à Londres et certificat maçonnique daté de 1774'
    },
    'Alain Juillet': {
      label: 'Franc-maçon', icon: ICONS.freemasonry,
      source: 'Le Temps — ancien grand maître de la Grande Loge de l’Alliance maçonnique française'
    },
    'Hervé Moreau': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Olivier Faure': {
      label: 'Laïcard', icon: ICONS.laicard,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Juan Branco': {
      label: 'Agnostique', icon: ICONS.agnostic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Georges Kuzmanovic': {
      label: 'Orthodoxe', icon: ICONS.orthodox,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Antoine Léaument': {
      label: 'Laïcard', icon: ICONS.laicard,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Nicolas Dupont-Aignan': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'François Bayrou': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Robert Badinter': {
      label: 'Juif non pratiquant', icon: ICONS.judaism,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Raymond Barre': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Fabien Roussel': {
      label: 'Laïcard', icon: ICONS.laicard,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Bernard Tapie': {
      label: 'Catholique', icon: ICONS.catholic,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Mathilde Panot': {
      label: 'Laïcard', icon: ICONS.laicard,
      source: 'Indication fournie par le propriétaire du site'
    },
    'Édouard Philippe': {
      label: 'Agnostique', icon: ICONS.agnostic,
      source: 'Indication fournie par le propriétaire du site'
    }
  };


  /* Compléments fournis directement par le propriétaire du site (V224). */
  Object.assign(assignments, {
    "Jean-Christophe Napoléon Bonaparte": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Paul Secondi": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Jean-Luc Mélenchon": { label: "Ex-franc-maçon", icon: ICONS.freemasonry, source: "Indication fournie par le propriétaire du site" },
    "Jordan Bardella": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "David Lisnard": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Pierre Bérégovoy": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Marine Tondelier": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Éric Ciotti": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Valérie Pécresse": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Nathalie Arthaud": { label: "Athée", icon: 'assets/croyances/atheisme.png', source: "Indication fournie par le propriétaire du site" },
    "Dominique de Villepin": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Florian Philippot": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Raphaël Glucksmann": { label: "Juif non pratiquant", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Gabriel Attal": { label: "Orthodoxe non pratiquant", icon: ICONS.orthodox, source: "Indication fournie par le propriétaire du site" },
    "Rachida Dati": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "François Ruffin": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Olivier Marleix": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Manon Aubry": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Clémentine Autain": { label: "Catholique non pratiquant", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Lionel Jospin": { label: "Protestant non pratiquant", icon: 'assets/croyances/protestantisme.png', source: "Indication fournie par le propriétaire du site" },
    "Charles Pasqua": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Dieudonné M'Bala M'Bala": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Francis Lalanne": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Caroline Galactéros": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Laurent Wauquiez": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Patrick Sébastien": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Benjamin Nart": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Sandrine Rousseau": { label: "Athée", icon: 'assets/croyances/atheisme.png', source: "Indication fournie par le propriétaire du site" },
    "Charles Gave": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Yaël Braun-Pivet": { label: "Juive non pratiquante", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Alain Juillet": { label: "Ex-franc-maçon", icon: ICONS.freemasonry, source: "Indication fournie par le propriétaire du site" },
    "Valéry Giscard d’Estaing": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Emmanuel Macron": { label: "Agnostique", icon: ICONS.agnostic, extraTag: { label: "Franc-maçonnerie", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Jacques Chirac": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "François Hollande": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Élisabeth Borne": { label: "Juive non pratiquante", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Sébastien Lecornu": { label: "Catholique non pratiquant", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Bernard Cazeneuve": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Jean-Yves Le Gallou": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Michel Barnier": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Bally Bagayoko": { label: "Musulman", icon: ICONS.islam, source: "Indication fournie par le propriétaire du site" },
    "Édouard Husson": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jean-Noël Barrot": { label: "Catholique non pratiquant", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jon de Lorraine": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Teddy Riner": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Claire Géronimi": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Marlène Schiappa": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Aurore Bergé": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Rima Hassan": { label: "Musulmane", icon: ICONS.islam, source: "Indication fournie par le propriétaire du site" },
    "Idriss Aberkane": { label: "Musulman", icon: ICONS.islam, source: "Indication fournie par le propriétaire du site" }
  });



  /* Compléments fournis par le propriétaire du site (V225). */
  Object.assign(assignments, {
    "Marion Sigaut": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Alain Soral": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jean Castex": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Nicolas Bay": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jérémie Patrier-Leitus": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Julien Odoul": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Charles Alloncle": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Natacha Polony": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Jean-Philippe Tanguy": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Ségolène Royal": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Christine Lagarde": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Roselyne Bachelot": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Sébastien Chenu": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Hanane Mansouri": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Sophia Chikirou": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Vincent Jeanbrun": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Emmanuel Todd": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Georges Matharan": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Bernard Arnault": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Bernard-Henri Lévy": { label: "Judaïsme", icon: ICONS.judaism, extraTag: { label: "Invitation pour conférence", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Jacques Attali": { label: "Judaïsme", icon: ICONS.judaism, extraTag: { label: "Invité pour conférence", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Alexandre Allegret-Pilot": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Aleksandar Nikolic": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Alain Peyrefitte": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Anasse Kazib": { label: "Musulman", icon: ICONS.islam, source: "Indication fournie par le propriétaire du site" }
  });


  /* Compléments fournis par le propriétaire du site (V227). */
  Object.assign(assignments, {
    "Brigitte Macron (née Trogneux)": { label: "Catholique non pratiquante", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Bernadette Chirac (née Chodron de Courcel)": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Anne-Aymone Giscard d’Estaing (née Sauvage de Brantes)": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Béatrice Rosen": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Claude Pompidou (née Cahour)": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Charbel Lakisse": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Danielle Mitterrand (née Gouze)": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Édith Cresson": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Fabrice Epelboin": { label: "Athée", icon: 'assets/croyances/atheisme.png', source: "Indication fournie par le propriétaire du site" },
    "Clémence Guetté": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Gérault Verny": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Gérald Darmanin": { label: "Catholique non pratiquant", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Grégory Tabibian": { label: "Agnostique", icon: ICONS.agnostic, extraTag: { label: "Ex-franc-maçon", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Carla Bruni": { label: "Catholique non pratiquante", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "François-Xavier Bellamy": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Florence Bergeaud-Blackler": { label: "Athée", icon: 'assets/croyances/atheisme.png', source: "Indication fournie par le propriétaire du site" },
    "Jean-Marc Ayrault": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Hilaire Bouyé": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jérôme Guedj": { label: "Judaïsme", icon: ICONS.judaism, extraTag: { label: "Invité pour conférence", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Laurent Nuñez": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Léon Deffontaines": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Manuel Bompard": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Philippe de Villiers": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Marie-France Garaud": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Martine Aubry": { label: "Laïcarde", icon: ICONS.laicard, extraTag: { label: "Invité pour conférence", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Marie Toussaint": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Manuel Valls": { label: "Laïcard", icon: ICONS.laicard, extraTag: { label: "Ex-franc-maçon", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" },
    "Prisca Thevenot": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Pierre-Yves Rougeyron": { label: "Bouddhiste", icon: ICONS.buddhist, source: "Indication fournie par le propriétaire du site" },
    "Pierre-Guillaume Mercadal": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" }
  });


  /* Compléments fournis par le propriétaire du site (V228). */
  Object.assign(assignments, {
    "Ersilia Soudais": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Stanislas Rigault": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Stéphane Bern": { label: "Juif non pratiquant", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Thierry Mariani": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Richard Ferrand": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Régis Le Sommier": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Thomas Portes": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Tom Benoit": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Valérie Trierweiler": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Valérie Hayer": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Vincent Lapierre": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Xenia Fedorova": { label: "Orthodoxe", icon: ICONS.orthodox, source: "Indication fournie par le propriétaire du site" },
    "Yannick Jadot": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Yvonne de Gaulle (née Vendroux)": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Olivia Maurel": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Laurence Trochu": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Karl Zéro": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Marguerite Stern": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Daniel Cohn-Bendit": { label: "Juif non pratiquant", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Karim Bouchagour": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Jack Lang": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Christiane Taubira": { label: "Laïcarde", icon: ICONS.laicard, extraTag: { label: "Invitée pour conférence", icon: ICONS.freemasonry }, source: "Indication fournie par le propriétaire du site" }
  });


  /* Compléments fournis par le propriétaire du site (V229). */
  Object.assign(assignments, {
    "Alexis Poulin": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Edwige Diaz": { label: "Laïcarde", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Rodolphe Cart": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Jean-François Copé": { label: "Juif non pratiquant", icon: ICONS.judaism, source: "Indication fournie par le propriétaire du site" },
    "Michel Onfray": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Ferghane Azihari": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Pascal Boniface": { label: "Laïcard", icon: ICONS.laicard, source: "Indication fournie par le propriétaire du site" },
    "Philippe Poutou": { label: "Athée", icon: "assets/croyances/atheisme.png", source: "Indication fournie par le propriétaire du site" },
    "Pierre Conesa": { label: "Agnostique", icon: ICONS.agnostic, source: "Indication fournie par le propriétaire du site" },
    "Christine Boutin": { label: "Catholique", icon: ICONS.catholic, source: "Indication fournie par le propriétaire du site" },
    "Christelle Néant": { label: "Orthodoxe", icon: ICONS.orthodox, source: "Indication fournie par le propriétaire du site" }
  });

  const applied = [];
  const missing = [];
  for (const [name, info] of Object.entries(assignments)) {
    const profile = D[name];
    if (!profile || typeof profile !== 'object') {
      missing.push(name);
      continue;
    }
    profile.beliefBubble = { label: info.label, icon: info.icon };
    if (info.extraTag) profile.beliefExtraTag = { label: info.extraTag.label, icon: info.extraTag.icon };
    else delete profile.beliefExtraTag;
    if (info.source) profile.beliefSourceNote = info.source;
    applied.push(name);
  }


  /* Complément biographique ciblé : Pierre Bérégovoy.
     Les données existantes sont conservées et les champs manquants sont complétés. */
  if (D['Pierre Bérégovoy']) {
    const pierre = D['Pierre Bérégovoy'];
    Object.assign(pierre, {
      birth: '23 décembre 1925',
      death: '1er mai 1993',
      marriage: 'Gilberte Bonnet (mariage le 13 novembre 1948)',
      children: 'Trois enfants : Catherine, Lise et Pierre',
      studies: 'Brevet élémentaire · CAP d’ajusteur · CAP de dessinateur industriel · diplôme de l’École d’organisation scientifique du travail',
      parties: 'SFIO · Parti socialiste autonome · Parti socialiste unifié · Parti socialiste',
      dates: 'Premier ministre (2 avril 1992 – 29 mars 1993) · député de la Nièvre (1986–1993) · maire de Nevers (1983–1993)',
      family: 'Fils d’Adrien Bérégovoy, commerçant d’origine ukrainienne, et d’Irène Baudelin. Il épouse Gilberte Bonnet le 13 novembre 1948 ; le couple a trois enfants.',
      history: 'Pierre Bérégovoy (23 décembre 1925 – 1er mai 1993) est un homme politique français issu d’un milieu modeste. Né à Déville-lès-Rouen, il commence sa vie professionnelle comme ouvrier ajusteur-fraiseur puis cheminot. Engagé dans la Résistance pendant la Seconde Guerre mondiale, il rejoint ensuite la SFIO et les organisations syndicales. Il participe à la création du Parti socialiste autonome puis du Parti socialiste unifié, avant de rejoindre le Parti socialiste en 1969. Proche collaborateur de François Mitterrand, il devient secrétaire général de la présidence de la République en 1981, puis ministre des Affaires sociales, ministre de l’Économie et des Finances et enfin Premier ministre du 2 avril 1992 au 29 mars 1993.',
      achievements: 'Secrétaire général de la présidence de la République (1981–1982) · ministre des Affaires sociales et de la Solidarité nationale (1982–1984) · ministre de l’Économie, des Finances et du Budget (1984–1986 puis 1988–1992) · maire de Nevers (1983–1993) · député de la Nièvre (1986–1988 et 1993) · Premier ministre (1992–1993).',
      power: 'À Matignon, Pierre Bérégovoy conduit le gouvernement dans un contexte de ralentissement économique et de préparation de l’échéance législative de 1993. Sa ligne économique est associée à la stabilité monétaire, à la maîtrise des dépenses publiques et à la continuité du franc fort. Son gouvernement défend également la construction européenne et met en avant la solidarité sociale dans un contexte de rigueur budgétaire.',
      chronology: '1925 : naissance à Déville-lès-Rouen · 1943–1944 : engagement dans la Résistance · 1948 : mariage avec Gilberte Bonnet · 1958 : participe à la fondation du Parti socialiste autonome · 1960 : participe à la fondation du PSU · 1969 : rejoint le Parti socialiste · 1981 : secrétaire général de l’Élysée · 1982–1984 : ministre des Affaires sociales · 1984–1986 et 1988–1992 : ministre de l’Économie et des Finances · 1983–1993 : maire de Nevers · 2 avril 1992–29 mars 1993 : Premier ministre · 1er mai 1993 : décès.',
      context: 'Son parcours illustre l’ascension d’un responsable politique issu du monde ouvrier et syndical jusqu’aux plus hautes fonctions de l’État. Son expérience de terrain, ses relations avec les syndicats et sa proximité avec François Mitterrand structurent son rôle au sein du Parti socialiste et des gouvernements de la gauche au pouvoir après 1981.',
      legacy: 'Pierre Bérégovoy reste associé à la période des gouvernements socialistes de 1981 à 1993, à la politique économique du franc fort et à son passage à Matignon en 1992–1993. Sa mémoire politique est également liée à son parcours personnel, depuis le monde ouvrier normand jusqu’à la direction du gouvernement.',
      sources: [
        ...(pierre.sources || []),
        ['Gouvernement — Pierre Bérégovoy, biographie officielle', 'https://www.info.gouv.fr/les-anciens-premiers-et-premieres-ministres-de-la-ve-republique/pierre-beregovoy'],
        ['Ministère de l’Économie — Archives économiques et financières, Pierre Bérégovoy', 'https://www.economie.gouv.fr/saef/pierre-beregovoy'],
        ['Assemblée nationale — Base Sycomore, Pierre Bérégovoy', 'https://www2.assemblee-nationale.fr/sycomore/fiche/656'],
        ['BnF — Notice d’autorité Pierre Bérégovoy (1925–1993)', 'https://catalogue.bnf.fr/ark:/12148/cb120240673']
      ].filter((item, index, array) => array.findIndex(other => other[1] === item[1]) === index)
    });
    /* Les autres profils politiques utilisent les sections standard de politicalProfileHtml.
       On conserve ici les mêmes champs (history, achievements, power, chronology, context, legacy),
       sans bioSections/profileFacts personnalisés qui donnaient à cette fiche un rendu différent. */
    delete pierre.profileFacts;
    delete pierre.bioSections;
    delete pierre.deepDescriptionHtml;
  }

  /* L'ancienne mention maçonnique de Vincent Auriol reposait sur une confusion
     entre l'éducation religieuse de sa mère et une appartenance personnelle.
     Elle est donc retirée de la fiche. */
  if (D['Vincent Auriol']) {
    delete D['Vincent Auriol'].beliefBubble;
    delete D['Vincent Auriol'].religion_maconnique;
    delete D['Vincent Auriol'].religion_sources;
    delete D['Vincent Auriol'].beliefSourceNote;
  }
  if (typeof POLITICAL_PERSONAL_DATA !== 'undefined' && POLITICAL_PERSONAL_DATA['Vincent Auriol']) {
    delete POLITICAL_PERSONAL_DATA['Vincent Auriol'].religion_maconnique;
    delete POLITICAL_PERSONAL_DATA['Vincent Auriol'].religion_sources;
  }

  window.LYS_CROYANCES_COMPLEMENTS = {
    applied,
    missing,
    removedUnsupportedAttribution: ['Vincent Auriol'],
    deliberatelyNotDisplayed: {
      'Emmanuel-Joseph Sieyès': 'Appartenance probable, preuve archivistique à établir',
      'Paul Barras': 'Appartenance non établie',
      'Georges-Jacques Danton': 'Preuve nominative insuffisante',
      'Maximilien Robespierre': 'Déisme documenté, appartenance maçonnique non établie',
      'Lazare Carnot': 'Biographie d’époque indiquant explicitement qu’il n’était pas franc-maçon',
      'Julien Odoul': 'Aucune croyance juive attribuée; déclaration contraire rapportée',
      'Pierre-Yves Rougeyron': 'Appartenance bouddhiste non établie',
      'Karim Bouchagour': 'Confession musulmane non établie'
    }
  };
})();
