/* LYS · Module Situation · Commerce, énergie et grandes entreprises · V251 · Carte métropolitaine épurée · 08/12/2026 */
(function () {
  'use strict';

  const COMMERCE_DATA = {
    period: 'Novembre 2025 – octobre 2026',
    exportsTotal: 629321,
    importsTotal: 723281,
    products: [
      { id: 'industrie', name: 'Autres produits industriels', icon: '🏭', exports: 258826, imports: 275672, detail: 'Produits industriels divers : chimie, pharmacie, parfums, métallurgie, textile, bois-papier, plastiques et autres fabrications.' },
      { id: 'transport', name: 'Matériels de transport', icon: '✈️', exports: 126501, imports: 121924, detail: 'Aéronautique, automobile, navires et autres matériels de transport.' },
      { id: 'equipements', name: 'Équipements mécaniques et électroniques', icon: '💻', exports: 120799, imports: 156050, detail: 'Machines, matériels électriques, équipements électroniques et informatiques.' },
      { id: 'agro', name: 'Industries agroalimentaires', icon: '🍷', exports: 64201, imports: 62160, detail: 'Produits alimentaires et boissons transformés. L’emoji illustre la famille agroalimentaire et ne signifie pas que le vin constitue à lui seul cette valeur.' },
      { id: 'energie', name: 'Hydrocarbures, extraction, électricité et déchets', icon: '🛢️', exports: 23067, imports: 57464, detail: 'Hydrocarbures naturels, autres produits des industries extractives, électricité et déchets.' },
      { id: 'agriculture', name: 'Produits agricoles, sylvicoles et de la pêche', icon: '🌾', exports: 19261, imports: 19849, detail: 'Produits agricoles, sylvicoles, pêche et aquaculture. Le blé est un exemple de produit de cette famille.' },
      { id: 'raffines', name: 'Produits pétroliers raffinés et coke', icon: '⛽', exports: 12358, imports: 25688, detail: 'Produits pétroliers raffinés et coke.' },
      { id: 'culture', name: 'Édition, communication et biens culturels', icon: '🖼️', exports: 4307, imports: 4481, detail: 'Regroupement des produits de l’édition et de la communication, des plans et dessins techniques, et des objets d’art, d’antiquité et de collection.' }
    ],
    energy2025: {
      primaryProduction: 1603.05,
      imports: 1509.39,
      exports: 486.57,
      electricityProduction: 547.5,
      nuclear: 373.0,
      hydro: 62.4,
      wind: 49.6,
      solar: 32.9,
      fossil: 18.7,
      fossilShareApprox: 3.4,
      decarbonizedShare: 95.2,
      netElectricityExports: 92.3
    },
    electricityTrend: [
      { year: '2019', total: 536.0, decarb: 91.0, renewable: 20.2, fossilTwh: null },
      { year: '2020', total: 499.7, decarb: 91.2, renewable: 24.1, fossilTwh: null },
      { year: '2021', total: 522.4, decarb: 91.4, renewable: 22.4, fossilTwh: null },
      { year: '2022', total: 446.3, decarb: 87.4, renewable: 24.9, fossilTwh: null },
      { year: '2023', total: 494.7, decarb: 92.4, renewable: 27.6, fossilTwh: null },
      { year: '2024', total: 539.3, decarb: 95.0, renewable: 27.9, fossilTwh: 19.9 },
      { year: '2025', total: 547.5, decarb: 95.2, renewable: 27.0, fossilTwh: 18.7 }
    ]
  };

  const FRANCE_METROPOLE_PATH = "M572.2,428.4 571.6,428.3 571.7,428.6 571.4,428.7 570.5,428.7 570.1,429.0 570.2,428.4 569.8,427.9 570.6,427.7 570.7,427.5 570.6,427.1 571.6,426.4 571.5,426.2 571.2,426.2 571.0,425.4 570.5,425.6 570.3,425.4 569.9,425.1 569.5,425.3 569.5,424.9 569.2,425.0 569.6,424.6 569.2,424.6 569.5,424.5 569.4,424.0 569.3,424.0 569.3,423.6 568.9,423.6 570.7,422.9 570.3,422.4 569.6,422.3 569.5,422.2 569.8,422.0 569.7,421.7 569.4,421.7 569.0,422.0 568.8,421.3 569.1,421.4 569.2,421.2 569.5,421.1 569.5,420.6 570.1,420.6 570.1,420.3 570.0,420.1 570.2,420.1 570.3,419.7 569.9,419.6 570.1,419.0 570.7,418.8 570.6,418.6 570.7,418.3 570.5,418.0 570.7,417.8 570.7,418.2 571.1,418.0 571.2,418.2 571.4,418.2 571.7,418.0 571.6,417.4 572.4,417.3 572.5,416.9 573.0,416.7 574.1,416.6 574.6,416.3 574.5,415.8 575.3,415.1 575.7,415.0 576.2,415.1 576.4,414.9 577.4,415.8 577.9,414.8 577.8,413.8 577.3,413.3 577.7,412.7 577.4,412.2 577.8,411.7 577.5,410.7 577.7,410.4 578.5,410.3 579.0,410.7 578.8,411.1 579.5,413.5 579.2,415.7 580.4,417.7 580.6,419.6 580.6,420.5 581.0,421.9 581.2,424.4 579.7,427.3 579.6,428.6 579.9,431.5 579.6,431.8 579.8,432.1 579.6,432.5 579.3,432.5 579.4,432.8 579.0,432.9 578.9,432.7 578.6,433.2 578.8,433.4 579.0,433.0 579.6,433.2 579.4,433.8 578.6,434.3 578.7,434.5 578.5,434.8 578.8,434.8 578.8,435.0 578.6,435.3 578.7,435.3 578.1,435.7 578.1,436.4 578.6,435.9 578.1,437.0 577.6,437.0 577.0,436.5 576.6,436.6 576.9,435.8 576.2,435.8 576.3,435.3 575.8,435.7 575.8,435.5 575.7,435.6 575.3,435.3 575.1,435.5 574.8,435.2 574.4,435.3 574.3,435.0 573.9,435.1 573.8,434.8 573.4,434.9 573.4,434.5 572.7,434.3 572.8,434.0 572.5,433.7 572.6,433.2 572.8,432.9 573.0,433.1 573.6,432.8 573.7,432.4 574.1,432.1 573.2,432.0 572.8,431.7 572.4,432.0 572.3,431.3 571.5,431.7 571.4,431.4 570.9,431.5 571.7,430.8 571.4,430.4 571.8,430.5 572.3,429.9 571.9,429.7 572.3,429.6 572.2,429.0 572.4,428.9 572.2,428.4Z M424.0,324.9 424.5,325.3 424.8,325.2 424.8,325.4 424.9,325.6 424.8,325.2 424.5,325.3 424.1,324.8 425.1,324.6 424.6,324.5 424.8,324.3 424.5,324.5 424.2,324.3 424.6,324.1 424.0,324.3 423.6,324.2 424.4,323.6 423.7,323.8 423.8,323.4 423.5,323.7 423.6,323.5 423.3,323.7 423.1,324.0 422.7,324.0 423.0,323.7 422.3,323.9 422.9,323.1 424.0,322.6 424.5,322.2 424.5,322.2 423.0,322.9 422.7,322.8 422.6,323.0 422.4,322.9 421.9,323.0 421.5,323.3 421.3,323.2 420.7,323.5 420.0,323.2 419.7,323.2 419.6,323.5 418.9,323.5 418.9,323.0 419.0,323.0 418.8,323.0 419.1,322.7 418.8,322.1 419.2,321.3 419.7,321.3 419.2,321.2 419.1,320.8 419.5,320.1 419.8,319.9 420.0,320.0 420.0,319.7 420.9,319.6 421.2,319.8 421.2,320.1 421.6,320.0 421.8,320.2 422.1,320.2 421.8,320.0 421.3,319.9 421.2,319.7 421.0,319.7 421.2,319.2 421.2,319.4 421.8,319.4 422.1,319.6 421.5,319.2 421.6,319.0 421.9,319.0 421.8,318.9 422.1,318.9 422.3,319.1 422.9,318.9 423.4,319.0 423.0,318.7 423.0,318.6 424.2,318.4 424.5,318.6 424.3,318.9 424.5,319.1 424.4,319.0 424.7,318.9 425.6,318.9 425.3,318.8 425.7,318.4 426.3,318.2 426.7,318.5 426.9,318.4 427.1,318.8 427.0,318.5 427.1,318.5 427.3,318.5 427.3,318.5 427.3,318.5 427.3,318.5 427.1,318.5 427.2,318.2 427.7,317.9 427.7,318.1 427.9,317.9 428.1,318.0 428.0,318.3 428.0,318.8 428.2,318.8 428.1,319.2 428.5,318.8 428.9,318.9 428.7,319.0 428.7,319.3 429.2,319.6 428.9,320.0 429.2,320.0 429.1,318.9 429.3,319.1 429.3,318.6 429.6,318.3 429.6,318.5 429.7,318.2 430.0,318.5 430.6,318.4 431.1,318.8 431.5,318.7 431.4,318.9 431.5,319.1 431.4,319.2 431.3,319.3 431.6,319.1 431.7,318.9 431.8,319.2 432.2,319.1 432.2,318.3 433.1,318.3 433.3,318.2 432.6,318.2 432.5,317.8 432.2,317.8 432.2,317.8 432.3,317.3 432.8,317.1 432.8,316.7 433.0,316.8 433.0,316.7 433.2,316.5 433.2,316.8 433.5,316.6 433.7,316.9 434.0,316.9 433.8,317.2 433.9,317.3 434.4,317.2 434.4,317.0 435.1,316.7 435.7,316.8 436.1,316.3 436.3,316.4 436.2,316.9 436.3,316.8 436.3,317.1 436.4,317.1 436.8,316.6 437.7,316.4 437.5,317.0 437.8,317.0 437.2,318.0 437.2,318.2 437.4,318.0 437.7,317.2 438.4,317.2 438.5,317.5 438.0,317.8 438.3,317.9 438.2,318.0 438.3,318.1 439.0,318.1 439.2,318.4 439.0,318.9 439.5,319.3 439.6,319.7 440.2,320.1 440.2,321.0 441.3,321.8 441.0,322.2 441.3,322.1 441.2,322.3 441.6,322.8 441.6,322.1 442.2,322.4 442.1,322.1 443.0,321.2 443.4,321.2 443.9,320.9 443.8,320.5 444.3,320.4 444.6,320.7 445.6,319.9 445.9,320.3 445.4,321.0 445.6,321.2 446.3,320.6 446.3,321.2 446.7,321.6 446.5,321.9 446.5,322.4 446.9,321.3 447.0,321.8 447.3,321.7 447.1,321.5 447.4,321.2 447.6,321.4 447.4,320.9 448.5,320.9 448.4,321.1 448.6,321.1 448.6,321.5 449.0,321.8 448.8,322.0 449.2,322.5 449.0,322.8 449.0,323.2 448.9,323.2 448.8,323.3 449.1,323.2 449.2,322.8 449.4,322.9 449.5,322.6 449.2,322.6 449.3,322.4 449.1,321.8 449.4,322.0 449.3,321.7 448.8,321.6 448.9,321.3 448.7,320.8 449.1,320.5 449.1,320.2 449.6,320.3 449.5,320.1 449.7,319.9 450.0,320.2 450.7,319.9 450.8,320.4 450.5,320.6 450.4,321.1 450.7,321.4 451.4,321.7 453.9,321.3 454.5,321.6 455.1,321.2 455.8,321.2 455.8,321.4 455.9,321.5 455.8,321.2 455.4,321.0 455.7,320.6 455.7,320.5 455.7,320.5 455.7,320.5 455.7,320.5 455.7,320.5 455.7,320.5 455.6,320.7 454.9,321.0 454.9,320.8 454.3,320.5 454.1,319.8 453.7,319.5 453.7,318.3 453.5,318.0 453.3,318.0 453.6,317.8 453.9,316.6 454.0,316.5 453.9,316.8 454.0,317.1 454.2,316.5 453.9,316.3 454.1,315.0 454.3,314.9 454.6,315.1 454.3,314.8 454.0,314.8 453.8,315.3 453.7,314.9 453.6,313.9 453.8,313.2 453.6,311.8 454.1,311.8 453.7,311.6 453.5,311.9 453.0,310.7 453.2,310.8 452.9,310.6 452.8,310.2 453.0,310.0 452.7,309.7 452.6,310.0 452.0,309.2 452.2,309.3 452.1,309.1 451.7,309.2 451.4,307.0 451.1,306.7 451.6,306.0 451.6,305.1 451.4,304.6 450.6,304.3 450.7,303.4 451.1,303.5 451.2,303.8 451.6,303.7 451.9,304.1 453.3,304.4 453.4,304.7 453.9,304.7 454.0,305.0 454.2,304.7 454.3,304.9 455.4,304.7 455.6,304.2 456.6,304.1 457.7,304.3 458.0,305.8 457.8,305.7 457.7,306.1 457.5,306.3 457.6,306.1 457.3,306.1 457.2,306.8 458.6,309.3 458.3,310.0 458.0,310.2 457.8,310.4 457.7,310.3 457.8,310.5 458.6,309.8 459.0,310.1 459.0,310.4 458.7,310.6 458.7,310.7 459.2,310.5 459.0,309.9 459.3,309.5 460.4,309.3 461.1,309.4 461.9,310.0 462.8,310.2 466.6,310.6 467.5,311.2 468.1,311.4 468.1,311.5 468.3,311.6 468.1,311.7 468.1,311.9 468.4,311.7 468.3,311.5 469.7,311.3 469.6,311.5 471.7,310.3 472.2,309.7 473.2,309.4 474.4,309.3 474.4,309.0 472.9,309.0 472.1,308.7 471.9,308.5 472.4,308.7 472.7,308.6 472.0,308.5 471.6,308.0 472.7,305.2 473.2,304.7 474.5,304.3 477.2,302.6 479.3,302.3 481.1,301.7 481.8,301.7 483.6,300.9 486.2,298.9 486.7,297.6 487.2,297.1 487.5,297.0 487.5,297.3 487.8,297.5 488.2,297.4 488.7,297.7 488.7,297.1 488.1,297.0 487.9,296.3 487.3,296.2 487.5,294.6 488.2,294.6 488.2,294.7 488.4,294.8 488.2,294.5 487.7,294.4 487.5,294.0 487.8,291.8 488.0,292.0 488.4,292.3 487.8,291.2 487.7,288.8 488.1,288.8 488.1,288.0 487.9,286.4 488.5,286.3 489.4,285.4 490.5,285.0 490.7,284.7 491.1,284.8 493.1,284.2 493.3,284.3 493.9,283.7 494.4,283.9 495.7,283.5 496.1,283.7 496.0,283.6 497.8,283.0 498.1,284.4 498.4,284.6 498.7,285.3 498.2,285.8 498.4,285.9 498.3,286.9 498.5,286.9 498.7,287.5 499.0,287.3 499.6,287.5 500.3,288.9 500.6,289.1 500.9,288.9 501.5,289.4 501.9,288.5 503.0,288.0 503.4,288.1 503.6,287.8 504.0,287.9 504.5,288.8 504.4,288.9 505.1,289.3 505.1,289.7 504.9,290.0 505.3,291.0 505.4,292.1 506.3,292.7 507.0,292.4 507.3,292.0 507.8,292.1 507.6,292.7 508.7,292.6 509.3,293.2 509.4,294.1 509.2,294.6 509.8,295.7 509.8,295.4 510.0,295.6 510.2,294.9 510.8,294.8 510.9,295.0 511.1,294.9 511.8,295.3 513.0,294.8 513.6,295.5 514.0,295.6 514.2,296.4 514.5,296.3 514.3,296.1 514.5,295.9 515.0,296.2 515.1,296.5 514.4,297.1 514.4,297.9 514.1,298.4 514.9,298.4 514.9,298.8 515.2,299.3 514.9,299.7 514.5,299.8 514.3,300.2 514.5,300.6 514.3,300.9 514.9,301.1 514.9,301.3 516.1,301.0 517.5,301.5 518.3,301.3 518.9,300.7 520.1,300.5 520.0,300.0 520.1,299.6 519.9,299.4 520.0,299.1 521.4,297.7 521.5,297.9 521.9,297.9 522.1,298.2 521.8,298.5 521.9,299.0 521.7,298.8 521.6,299.3 521.4,299.3 521.6,299.8 521.1,300.9 521.1,301.1 521.7,301.2 522.1,301.9 521.8,302.6 522.0,303.3 521.8,303.7 522.4,303.9 523.3,303.6 523.4,303.9 524.3,304.2 524.7,305.0 525.1,305.0 525.1,305.3 525.9,305.4 526.2,305.2 526.9,305.9 526.6,306.3 526.7,306.6 527.1,306.2 527.9,306.8 528.0,307.2 528.2,307.2 528.1,307.5 528.3,307.7 528.2,308.0 528.4,308.3 529.2,308.0 529.3,307.8 529.9,308.2 530.2,307.4 531.3,307.6 531.6,307.2 532.0,307.6 532.2,307.5 532.3,307.9 532.6,308.2 533.4,308.1 533.7,308.3 533.8,308.9 534.5,308.9 534.6,308.6 535.1,308.8 535.3,308.2 535.6,308.2 535.8,307.9 536.5,307.8 536.9,307.9 537.1,308.3 537.5,308.5 537.9,308.6 537.9,308.5 538.2,308.5 538.5,308.3 539.7,309.0 539.9,309.2 539.7,309.5 540.4,310.0 540.3,310.3 540.0,310.2 540.1,310.4 540.6,311.0 541.2,311.4 541.1,311.7 541.4,311.9 541.5,312.4 541.8,312.3 541.9,312.5 541.7,312.8 542.0,313.2 542.4,313.1 543.0,313.4 543.3,312.9 543.0,312.4 543.3,312.2 543.6,312.4 544.1,312.2 544.3,312.5 544.5,312.3 544.9,312.7 545.1,312.6 545.1,313.0 545.4,313.9 545.7,313.6 545.6,313.3 545.9,313.1 545.9,313.4 546.1,313.4 546.5,313.7 546.8,313.5 546.9,313.7 547.4,313.5 547.9,313.7 548.3,313.2 548.6,313.2 548.6,312.7 549.4,312.5 549.4,312.8 550.0,312.7 550.1,313.0 550.0,313.2 550.4,313.8 550.8,314.1 551.5,314.2 551.6,314.5 552.0,314.6 552.2,314.4 552.9,314.5 553.3,314.2 554.1,314.7 554.3,314.4 554.6,314.5 554.7,314.2 555.2,314.7 556.0,314.8 556.5,315.2 557.6,315.3 557.7,315.5 557.9,315.3 558.0,315.5 557.6,315.7 557.1,316.7 556.7,318.1 556.5,318.4 556.0,318.5 555.9,319.0 555.5,319.0 555.4,319.6 554.7,320.6 554.2,321.0 553.8,322.0 553.9,323.1 553.6,323.5 553.3,325.0 553.5,326.1 552.9,326.6 552.7,327.9 551.9,329.6 551.8,330.9 552.5,331.9 551.9,333.5 551.9,334.1 551.7,335.1 551.9,335.9 551.5,336.4 551.7,337.0 552.5,337.9 552.4,338.3 552.2,338.3 551.6,338.9 551.6,339.1 551.9,339.1 551.8,339.3 551.5,339.2 551.7,339.6 551.5,339.9 550.9,339.7 550.7,340.0 551.1,340.1 550.4,340.8 549.8,340.6 548.9,341.0 548.7,340.7 548.0,340.7 548.3,339.9 548.0,340.0 547.6,339.8 547.0,340.0 546.3,339.8 546.0,340.0 546.2,340.6 545.5,341.0 545.5,341.4 545.3,341.5 544.9,342.3 546.4,341.9 546.8,342.1 546.9,342.5 546.4,342.7 546.3,343.2 545.7,343.4 545.9,344.0 544.7,345.3 544.8,345.3 544.8,345.5 543.6,346.3 543.6,346.6 543.2,346.8 543.1,347.0 543.4,347.3 542.8,347.7 542.3,348.3 541.1,348.8 541.0,348.6 540.3,349.4 540.7,350.0 540.7,350.6 540.4,351.3 540.7,351.6 540.7,351.9 539.8,352.7 538.8,353.3 537.0,355.2 537.5,355.7 536.7,357.0 536.8,357.4 536.6,357.8 537.8,358.6 537.1,359.9 537.4,360.4 537.1,360.7 536.7,360.6 535.7,361.1 535.6,361.4 536.0,361.6 535.6,362.4 536.0,362.2 536.4,362.4 536.6,362.1 537.6,362.2 538.1,361.8 538.1,361.6 538.5,361.2 539.3,360.8 539.4,360.3 539.3,360.1 539.0,360.4 538.6,360.0 538.8,359.2 539.3,358.5 539.7,358.4 540.3,358.9 540.5,358.6 541.2,358.3 541.3,358.0 541.6,357.8 542.0,357.9 544.0,357.6 544.8,357.8 544.9,358.0 544.5,358.5 545.6,359.6 545.0,360.9 545.1,361.2 544.9,361.5 545.0,361.9 546.1,362.1 545.9,363.3 546.1,363.4 546.6,363.0 547.2,364.0 547.5,364.1 547.6,364.4 547.5,364.5 547.8,364.7 547.9,365.3 547.5,365.7 547.4,366.1 546.8,366.5 546.1,366.6 546.0,366.9 545.7,366.7 545.4,366.8 545.3,367.7 545.4,368.6 545.9,369.1 546.5,369.2 546.7,369.7 547.3,369.6 547.7,369.8 547.4,370.7 547.7,370.9 547.8,372.0 548.4,372.1 548.3,372.5 549.0,372.5 549.1,373.1 549.9,373.5 549.7,373.9 549.7,374.2 549.4,374.5 549.4,374.8 549.2,374.8 549.5,375.9 548.9,376.7 548.5,376.5 547.6,376.8 547.4,377.4 546.8,377.5 546.8,378.0 546.3,378.2 545.4,377.7 545.1,378.1 544.4,378.1 543.8,378.7 544.3,379.2 544.4,380.0 545.2,380.1 545.3,380.4 545.2,380.5 545.5,380.9 545.3,381.3 545.5,381.3 545.4,381.8 546.0,382.0 546.0,382.2 546.7,382.6 547.3,382.7 547.5,382.4 548.3,382.7 548.6,383.0 548.3,383.5 548.6,383.8 548.7,384.5 549.2,384.7 549.3,385.2 548.8,385.1 548.0,385.4 547.9,385.8 548.1,386.3 547.9,386.3 547.6,387.3 547.1,387.4 546.9,387.8 547.2,388.6 548.0,389.4 547.4,389.5 547.4,390.5 547.8,390.6 548.3,391.3 548.2,391.5 548.7,391.7 548.9,392.5 549.3,392.6 549.7,392.5 550.5,392.9 550.7,392.8 551.0,392.9 551.4,393.4 551.7,393.3 552.1,393.8 552.9,393.7 553.0,394.2 553.4,394.0 553.9,394.2 553.9,393.9 554.2,393.9 555.4,393.4 556.1,393.5 556.2,393.0 556.8,393.0 556.6,393.7 557.2,394.4 557.2,394.8 557.1,395.1 556.7,395.4 556.8,395.9 556.6,396.3 555.7,396.7 555.6,397.6 554.9,398.0 555.3,399.4 554.9,399.7 554.9,400.0 554.5,399.9 554.0,400.5 553.4,400.5 553.2,400.7 553.1,401.0 553.3,401.1 553.1,401.3 552.9,400.8 552.8,401.1 552.6,400.9 552.0,401.2 551.8,401.8 551.6,401.8 551.7,401.8 551.6,401.7 551.6,401.6 551.6,401.6 551.1,401.7 550.9,402.0 550.8,402.8 551.0,403.1 551.0,403.5 550.8,403.5 550.8,403.3 550.5,403.1 549.8,403.7 549.6,403.5 548.9,403.7 548.6,404.1 548.9,404.4 548.6,404.6 548.5,405.2 548.2,405.5 547.8,405.5 547.8,405.8 547.5,405.7 547.0,405.9 546.5,405.7 546.1,406.5 546.2,406.9 545.7,407.1 545.7,407.5 545.3,407.6 544.6,408.2 544.9,408.4 545.4,408.2 545.6,408.3 545.8,408.1 546.0,408.2 545.6,408.7 545.7,409.1 545.9,409.3 545.5,409.5 545.5,409.9 545.3,409.8 545.2,410.0 545.0,409.7 544.5,409.6 543.7,410.2 543.3,410.1 543.1,410.3 542.4,410.4 542.2,410.8 542.2,411.3 541.8,411.2 541.2,410.8 540.2,411.0 539.8,411.4 539.7,412.1 540.0,412.3 539.7,412.4 539.0,412.3 539.5,412.1 539.4,411.6 538.8,411.4 538.2,411.6 538.2,411.4 538.0,411.2 537.0,411.3 537.1,411.0 537.0,410.9 536.5,411.0 536.5,411.3 536.8,411.3 536.7,411.6 537.2,411.6 537.3,411.8 536.9,411.9 536.6,411.7 536.3,412.2 535.9,412.2 535.5,411.9 535.7,411.4 535.6,411.1 535.2,411.1 535.3,410.9 535.2,410.7 535.0,410.9 534.5,410.6 534.3,410.7 534.2,410.1 533.4,410.0 533.2,410.5 532.8,410.2 532.4,409.6 532.0,409.9 531.5,409.7 531.4,409.9 530.1,409.7 530.4,409.0 530.1,408.6 530.2,408.4 530.3,408.4 530.4,408.4 530.2,408.4 530.1,407.8 529.9,407.6 530.0,407.6 529.6,407.3 528.7,407.9 526.4,407.9 525.8,406.9 525.9,406.8 527.5,406.8 528.6,405.7 528.3,405.3 527.7,405.9 527.2,404.8 526.4,404.8 526.2,404.3 525.9,405.6 526.5,405.8 526.6,406.7 525.8,406.8 525.8,406.9 525.6,406.4 525.2,406.3 524.6,406.7 524.8,406.4 524.6,406.5 524.2,406.0 524.5,406.7 524.4,406.8 523.9,406.4 524.3,406.8 524.0,406.9 524.2,407.0 523.7,407.1 523.7,407.1 524.2,407.1 524.1,407.3 524.6,407.6 524.9,407.0 525.0,407.1 524.4,407.9 524.0,408.0 523.4,407.7 522.0,407.8 521.1,407.5 520.7,407.1 521.1,406.9 521.1,406.6 520.5,406.1 519.6,406.0 518.9,406.2 516.4,405.9 515.6,405.5 515.5,405.3 515.8,405.1 515.6,405.1 515.8,404.9 515.5,404.6 515.1,404.4 514.0,404.7 512.9,405.3 510.8,407.1 510.0,407.3 508.5,409.1 508.5,409.0 508.2,409.1 507.2,408.9 505.8,409.7 504.6,410.8 503.7,412.2 503.2,413.2 502.9,414.6 503.1,414.9 503.0,415.6 502.8,415.8 503.0,415.7 502.8,419.7 503.0,421.0 504.1,421.4 503.9,421.6 504.0,421.9 504.3,422.0 504.6,422.6 503.5,422.8 502.9,422.1 502.0,422.2 501.8,421.9 501.5,422.4 500.9,422.2 500.8,422.4 500.5,422.3 500.0,423.0 499.7,423.1 499.5,422.8 499.2,422.9 498.5,423.2 498.5,423.4 498.3,423.5 498.5,424.0 498.5,424.2 497.4,423.9 497.1,424.0 496.9,424.3 496.2,424.2 495.6,423.6 495.6,423.3 494.8,423.2 494.2,422.8 493.9,422.8 493.5,422.6 492.9,422.9 492.2,422.9 491.5,423.8 490.6,424.0 490.0,423.5 489.7,422.3 489.2,422.4 488.4,421.8 487.3,421.6 487.2,421.2 487.4,420.6 487.9,420.3 487.2,420.1 487.4,419.7 485.7,419.5 485.1,419.0 484.8,419.1 484.3,419.0 484.3,419.6 483.8,419.8 483.5,418.9 483.2,418.7 483.2,418.4 482.8,418.2 482.9,417.9 481.6,417.9 481.4,417.7 480.6,418.0 480.2,417.7 480.2,417.3 479.6,416.7 478.4,416.7 478.2,416.4 477.8,416.6 476.9,416.0 476.0,415.8 475.2,415.4 474.6,415.8 474.7,416.3 474.4,416.7 474.7,416.8 474.3,417.1 474.6,417.2 474.8,417.6 474.7,418.2 473.8,417.9 473.7,418.1 473.0,417.9 472.8,418.1 472.4,417.9 471.7,418.1 471.0,417.5 470.2,418.3 469.8,418.0 469.8,417.6 468.9,417.2 468.3,417.6 467.8,417.5 467.4,417.8 466.9,417.7 466.8,417.9 466.5,418.0 466.0,417.8 465.9,417.4 465.5,417.3 464.9,416.1 464.5,416.2 463.1,415.2 462.9,415.4 462.7,415.3 462.2,415.9 461.9,415.8 461.5,416.0 460.8,415.4 460.5,416.0 460.0,416.2 460.0,415.8 459.6,415.7 459.6,415.3 458.8,414.4 458.5,414.5 458.1,414.2 458.2,413.4 458.0,413.0 457.3,413.3 456.1,413.0 455.7,413.2 454.9,412.4 454.1,412.3 453.7,411.9 453.4,412.2 453.2,411.7 452.4,411.3 452.0,411.5 451.5,411.1 452.0,410.3 451.2,410.4 450.9,411.7 449.9,411.3 449.5,410.7 450.3,410.1 450.5,409.3 450.7,409.1 450.8,408.1 450.5,407.7 450.1,407.8 449.0,407.3 448.6,407.4 448.5,408.0 448.1,407.9 447.9,407.4 448.0,407.0 447.1,406.9 446.7,407.1 446.6,406.6 446.1,406.2 446.0,405.9 447.3,405.5 447.5,405.7 448.3,405.0 450.3,401.8 452.1,394.7 452.3,394.7 452.1,394.6 453.2,389.2 453.3,387.6 453.9,386.5 454.2,385.6 454.6,385.5 454.7,385.8 455.0,385.8 455.0,385.9 456.0,385.7 456.4,385.9 456.2,385.4 455.6,385.0 456.0,385.1 454.7,383.7 454.4,383.9 454.5,384.1 453.8,384.8 453.6,386.1 453.4,385.8 455.1,375.5 455.4,372.3 456.1,371.0 457.3,370.8 457.0,370.1 456.7,370.2 455.9,369.7 455.0,368.8 454.6,368.9 454.8,369.2 455.1,369.1 455.1,369.2 454.7,369.2 454.6,368.6 454.6,367.5 454.9,367.2 455.8,367.2 455.5,366.3 456.2,366.1 456.6,365.4 456.6,365.0 456.3,364.9 456.6,364.7 456.3,364.1 456.8,364.1 456.9,364.0 456.9,363.3 456.5,363.1 456.5,362.5 456.0,362.2 456.2,362.2 456.2,361.9 455.7,361.7 455.8,361.5 455.3,361.6 455.1,361.5 455.3,361.4 454.9,361.3 455.4,360.9 455.5,360.5 456.5,359.8 456.3,359.0 456.6,358.9 456.5,358.7 456.2,358.9 455.9,358.6 455.9,358.8 455.5,358.8 455.4,359.6 454.1,358.2 454.5,359.2 453.8,358.2 452.6,358.2 452.1,357.2 450.6,356.9 450.7,356.7 450.0,356.3 449.1,355.6 449.1,355.4 449.1,355.5 449.1,355.7 448.9,355.6 448.5,353.7 447.7,352.3 447.4,352.3 446.8,351.3 445.6,350.1 445.5,349.0 445.8,348.9 446.1,348.5 446.5,348.3 447.0,347.1 447.6,346.9 446.8,345.7 444.7,345.0 445.0,344.7 445.6,344.5 445.8,344.0 445.6,343.4 445.7,342.9 445.5,342.7 444.3,343.3 443.4,342.5 442.9,342.6 443.1,342.4 442.9,342.4 442.9,342.5 443.0,342.8 442.8,342.8 441.6,342.2 441.9,342.1 442.1,342.4 442.5,342.3 442.0,342.0 442.1,341.4 441.6,340.8 442.6,340.3 443.0,340.3 442.7,340.1 442.8,339.8 442.4,339.8 442.4,339.0 443.2,339.0 443.2,339.2 443.6,339.0 443.6,338.9 443.0,339.0 442.0,338.4 441.8,338.7 441.3,338.5 441.1,338.7 440.6,338.5 440.4,338.9 439.9,338.6 438.9,338.9 438.5,338.6 438.3,338.1 438.0,338.0 438.1,337.8 437.9,337.9 437.8,337.8 438.3,337.6 438.6,338.0 438.6,337.9 438.9,337.9 438.9,337.7 439.1,337.8 439.1,338.0 439.3,337.8 439.4,338.1 439.9,338.0 440.1,337.1 439.5,336.7 439.9,336.9 439.8,336.6 439.8,336.8 439.7,336.4 439.4,336.7 438.8,336.8 438.6,336.6 438.5,337.1 438.3,336.9 438.2,337.3 438.0,337.1 437.9,337.2 437.8,336.9 437.7,337.2 437.6,336.8 437.8,336.5 437.5,336.5 437.3,336.0 437.6,336.7 437.3,336.8 437.5,337.0 437.4,337.1 437.8,337.7 437.5,337.5 437.4,337.7 437.1,337.1 437.1,337.4 436.9,337.4 436.8,337.0 436.8,337.4 436.6,337.2 435.9,337.4 435.9,337.2 436.0,337.1 435.6,336.8 435.6,337.2 435.8,337.2 435.5,337.9 435.9,338.9 435.5,338.8 435.2,338.0 435.5,337.7 435.5,337.1 434.8,336.0 434.9,335.7 435.1,335.8 434.9,335.6 435.5,335.3 435.0,335.3 434.9,335.1 435.0,335.4 434.7,335.7 434.8,336.0 434.0,335.3 433.2,335.1 433.6,335.0 434.1,335.2 434.1,334.9 433.2,334.8 433.5,334.7 433.4,334.4 433.7,334.4 434.1,333.9 434.2,333.8 434.1,333.5 434.1,333.9 433.6,334.3 433.5,334.3 433.4,334.0 433.3,334.0 433.4,334.3 433.0,334.9 432.2,335.0 431.5,333.8 431.6,333.3 431.4,333.8 430.5,333.6 430.2,333.4 429.9,333.5 429.5,333.0 429.8,332.8 430.3,332.8 429.7,332.7 429.3,333.0 429.2,332.3 429.2,333.1 428.1,333.1 427.6,332.3 427.7,332.1 427.4,332.0 427.6,331.9 427.5,331.7 427.3,331.7 427.1,331.4 427.2,331.1 427.1,331.3 426.7,331.2 426.8,331.9 426.1,332.0 425.6,331.7 425.9,331.8 425.8,331.6 425.5,331.7 425.2,331.2 425.3,331.1 425.1,331.0 425.1,330.6 425.2,330.6 425.4,330.6 425.5,330.4 425.5,330.4 425.6,330.4 425.6,330.5 425.7,330.5 425.9,330.6 425.9,330.6 425.6,330.5 425.8,330.3 425.5,330.4 425.7,330.0 425.4,329.7 425.6,329.9 425.4,330.0 425.4,330.5 425.1,330.6 425.0,331.1 424.7,330.9 424.7,331.1 425.2,331.2 425.3,331.6 424.7,331.9 424.7,331.4 424.4,331.4 424.6,331.7 424.4,331.6 424.5,332.0 424.8,332.1 424.5,332.5 423.5,332.7 423.5,332.5 423.3,332.6 423.2,332.5 422.4,332.4 422.4,332.1 422.7,331.9 422.7,331.5 422.1,329.7 421.0,328.9 421.0,328.6 420.6,329.0 420.0,328.5 419.3,328.5 418.8,328.2 419.2,328.2 419.1,327.8 419.5,327.9 419.7,327.7 420.9,327.8 421.1,327.6 421.6,327.7 422.4,327.4 423.0,327.5 423.6,327.8 423.8,327.6 424.0,326.9 423.8,326.7 423.7,326.1 423.0,325.9 423.0,325.7 422.4,325.5 422.4,325.3 421.7,325.3 421.4,326.0 421.2,326.3 421.0,326.3 421.1,325.7 420.9,325.2 421.2,325.0 421.1,324.9 420.4,324.8 420.5,324.6 420.4,324.4 421.0,324.5 421.0,323.9 421.3,323.6 421.5,323.6 421.2,324.2 421.4,324.5 421.8,324.1 421.6,324.3 421.7,324.6 422.7,324.4 422.7,324.7 423.0,324.8 424.1,324.5 424.3,324.6 424.0,324.9Z M490.0,422.0 490.0,422.3 490.6,422.4 490.3,422.1 490.4,421.7 490.0,422.0Z";

  const fmtMd = (value) => (value / 1000).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' Md€';
  const fmtMdExact = (value) => (value / 1000).toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 }) + ' Md€';
  const fmtTwh = (value) => value.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' TWh';
  const fmtPct = (value) => value.toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' %';

  function createSection() {
    if (document.getElementById('situation')) return document.getElementById('situation');

    const section = document.createElement('section');
    section.id = 'situation';
    section.className = 'lys-commerce-section lys-situation-section';
    section.setAttribute('aria-labelledby', 'lys-commerce-title');
    section.innerHTML = `
      <div class="lys-commerce-inner">
        <div class="lys-commerce-heading">
          <div>
            <span class="lys-commerce-kicker">SITUATION DE LA FRANCE · ÉCHANGES, ÉNERGIE &amp; ÉCONOMIE</span>
            <h2 id="lys-commerce-title">Situation de la France</h2>
            <p class="lys-commerce-intro">Ce que la France vend au monde, ce qu’elle achète, et les ressources énergétiques qu’elle produit, importe et exporte. Les dimensions des secteurs radiaux suivent les montants des échanges.</p>
          </div>
          <div class="lys-commerce-date-stamp"><span>ACTUALISATION</span><strong>08.12.2026</strong><small>Dernières données publiées</small></div>
        </div>

        <div class="lys-commerce-kpis" aria-label="Chiffres clés du commerce extérieur">
          <article class="lys-commerce-kpi is-export"><span>↗ Exportations de biens</span><strong>${fmtMd(COMMERCE_DATA.exportsTotal)}</strong><small>${COMMERCE_DATA.period} · FAB</small></article>
          <article class="lys-commerce-kpi is-import"><span>↘ Importations de biens</span><strong>${fmtMd(COMMERCE_DATA.importsTotal)}</strong><small>${COMMERCE_DATA.period} · CAF</small></article>
          <article class="lys-commerce-kpi is-balance"><span>Solde commercial indicatif</span><strong>−${fmtMd(COMMERCE_DATA.importsTotal - COMMERCE_DATA.exportsTotal)}</strong><small>Écart Export FAB / Import CAF</small></article>
        </div>

        <div class="lys-commerce-main-grid">
          <article class="lys-commerce-panel lys-commerce-radial-panel">
            <div class="lys-commerce-panel-head">
              <div><span class="lys-commerce-overline">BALANCE DES MARCHANDISES</span><h3>Les flux commerciaux français</h3></div>
              <div class="lys-commerce-direction-legend"><span><i class="lys-commerce-dot export"></i> Exportations</span><span><i class="lys-commerce-dot import"></i> Importations</span></div>
            </div>
            <div class="lys-commerce-radial-wrap" id="lysCommerceRadialWrap">
              <svg id="lysCommerceRadial" class="lys-commerce-radial" viewBox="0 0 1000 720" role="img" aria-label="Infographie radiale : exportations françaises à gauche, importations à droite, carte de France métropolitaine au centre.">
                <defs>
                  <radialGradient id="lysCommerceCore" cx="45%" cy="40%" r="70%"><stop offset="0" stop-color="#304b65"/><stop offset=".68" stop-color="#162b40"/><stop offset="1" stop-color="#0c1928"/></radialGradient>
                  <linearGradient id="lysCommerceMapFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0ad"/><stop offset=".48" stop-color="#d9bc62"/><stop offset="1" stop-color="#a98134"/></linearGradient>
                  <filter id="lysCommerceMapGlow" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="2.2" result="mapBlur"/><feMerge><feMergeNode in="mapBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                  <linearGradient id="lysCommerceExportGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8bd2e5"/><stop offset="1" stop-color="#287ca2"/></linearGradient>
                  <linearGradient id="lysCommerceImportGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dc65"/><stop offset="1" stop-color="#ad861b"/></linearGradient>
                  <filter id="lysCommerceGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                </defs>
                <g class="lys-commerce-rings" aria-hidden="true">
                  <circle cx="500" cy="360" r="122"/><circle cx="500" cy="360" r="186"/><circle cx="500" cy="360" r="250"/><circle cx="500" cy="360" r="314"/>
                  <path d="M500 45V675M185 360H815"/>
                </g>
                <text class="lys-commerce-side-label export-label" x="170" y="58">EXPORTATIONS · SORTIES</text>
                <text class="lys-commerce-side-label import-label" x="830" y="58" text-anchor="end">IMPORTATIONS · ENTRÉES</text>
                <g id="lysCommerceExportSectors"></g>
                <g id="lysCommerceImportSectors"></g>
                <g id="lysCommerceMapGroup">
                  <circle cx="500" cy="360" r="115" fill="url(#lysCommerceCore)" stroke="#d8c477" stroke-width="1.55"/>
                  <circle cx="500" cy="360" r="106" fill="none" stroke="#8ea4b7" stroke-opacity=".20" stroke-dasharray="2 7"/>
                  <circle cx="500" cy="360" r="98" fill="none" stroke="#e1cb7b" stroke-opacity=".12" stroke-width="1"/>
                  <g id="lysCommerceFranceMap" aria-label="Silhouette de la France métropolitaine et de la Corse"></g>
                </g>
              </svg>
              <div class="lys-commerce-tooltip" id="lysCommerceTooltip" role="status" aria-live="polite" hidden></div>
            </div>
            <div class="lys-commerce-category-table" id="lysCommerceCategoryTable" aria-label="Détail des exportations et importations par famille de produits"></div>
            <p class="lys-commerce-chart-note">Chaque famille est représentée des deux côtés : longueur radiale à gauche pour les exportations, à droite pour les importations. Survolez ou sélectionnez un secteur pour afficher le détail. Les émojis servent de repères visuels pour des familles de produits, pas de mesure d’un produit isolé.</p>
          </article>

          <aside class="lys-commerce-panel lys-commerce-energy-panel">
            <div class="lys-commerce-panel-head"><div><span class="lys-commerce-overline">BILAN ÉNERGÉTIQUE · 2025</span><h3>Produire, recevoir, exporter</h3></div><span class="lys-commerce-energy-mark">⚡</span></div>
            <p class="lys-commerce-energy-intro">Trois flux à distinguer : l’énergie produite sur le territoire, les approvisionnements venus de l’étranger et les flux exportés.</p>
            <div class="lys-commerce-flow-list">
              <div class="lys-commerce-flow-item produced"><span class="lys-commerce-flow-icon">🏭</span><div><small>Production primaire nationale</small><strong>1 603 TWh</strong><em>Nucléaire, renouvelables et faible production fossile</em></div></div>
              <div class="lys-commerce-flow-item received"><span class="lys-commerce-flow-icon">📥</span><div><small>Importations énergétiques</small><strong>1 509 TWh</strong><em>Approvisionnements de toutes formes d’énergie</em></div></div>
              <div class="lys-commerce-flow-item sent"><span class="lys-commerce-flow-icon">📤</span><div><small>Exportations énergétiques</small><strong>487 TWh</strong><em>Flux exportés, toutes formes d’énergie confondues</em></div></div>
            </div>
            <div class="lys-commerce-energy-legend" aria-label="Légende des flux énergétiques"><span><i class="produced"></i> Production intérieure</span><span><i class="received"></i> Énergie reçue</span><span><i class="sent"></i> Énergie vendue / exportée</span></div>
            <div class="lys-commerce-electricity-callout">
              <div class="lys-commerce-electricity-head"><span>⚡ ÉLECTRICITÉ · FRANCE MÉTROPOLITAINE</span><strong>2025</strong></div>
              <div class="lys-commerce-electricity-total"><strong>547,5 TWh</strong><span>produits</span></div>
              <div class="lys-commerce-electricity-stats">
                <div><b>95,2 %</b><small>production bas-carbone</small></div>
                <div><b>92,3 TWh</b><small>solde exportateur net</small></div>
                <div><b>18,7 TWh</b><small>production thermique fossile</small></div>
              </div>
            </div>
            <div class="lys-commerce-electricity-mix">
              <span class="lys-commerce-overline">QUELQUES FILIÈRES DE PRODUCTION ÉLECTRIQUE · 2025</span>
              <div><span>⚛️ Nucléaire</span><b>373,0 TWh</b></div>
              <div><span>💧 Hydraulique</span><b>62,4 TWh</b></div>
              <div><span>🌬️ Éolien</span><b>49,6 TWh</b></div>
              <div><span>☀️ Solaire</span><b>32,9 TWh</b></div>
              <div><span>♻️ Thermique renouvelable &amp; déchets</span><b>10,9 TWh</b></div>
              <div><span>🔥 Thermique fossile</span><b>18,7 TWh</b></div>
            </div>
          </aside>
        </div>

        <article class="lys-commerce-panel lys-commerce-trend-panel">
          <div class="lys-commerce-panel-head">
            <div><span class="lys-commerce-overline">ÉVOLUTION DU MIX ÉLECTRIQUE</span><h3>L’évolution du mix électrique français</h3><p class="lys-commerce-trend-subtitle">Parts du mix électrique en France métropolitaine (2019–2025) et production fossile (TWh, 2024–2025).</p></div>
            <div class="lys-commerce-trend-legend"><span><i class="decarb"></i> Décarbonée (%)</span><span><i class="renewable"></i> Renouvelable (%)</span><span><i class="nondecarb"></i> Hors décarboné (%)</span><span><i class="fossil"></i> Thermique fossile (TWh)</span></div>
          </div>
          <div class="lys-commerce-line-wrap"><svg id="lysCommerceEnergyLine" class="lys-commerce-line" viewBox="0 0 900 390" role="img" aria-label="Courbes des parts décarbonée, renouvelable et non décarbonée de l’électricité entre 2019 et 2025, avec production thermique fossile en TWh pour 2024 et 2025."></svg></div>
          <p class="lys-commerce-chart-note">La série « hors décarboné » est le complément à 100 % de la part décarbonée publiée par RTE ; elle ne doit pas être assimilée uniquement aux énergies fossiles. La courbe fossile utilise un axe secondaire en TWh et n’affiche que 2024 et 2025, seules valeurs comparatives reproduites ici : 19,9 puis 18,7 TWh.</p>
        </article>

        <div class="lys-commerce-sources">
          <span>Sources et méthode</span>
          <a href="https://lekiosque.finances.gouv.fr/site_fr/A129/data_cvs.asp?r=1&amp;serie=S1002" target="_blank" rel="noopener noreferrer">Douanes · échanges par produits</a>
          <a href="https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/chiffres-cles-energie/20-bilans-de-lenergie-en-france" target="_blank" rel="noopener noreferrer">SDES · bilan énergétique 2025</a>
          <a href="https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production" target="_blank" rel="noopener noreferrer">RTE · production électrique</a>
          <a href="https://analysesetdonnees.rte-france.com/bilan-electrique-2025/echanges" target="_blank" rel="noopener noreferrer">RTE · échanges d’électricité</a>
          <small>Commerce : cumul de 12 mois, novembre 2025 à octobre 2026, données brutes estimées, hors matériel militaire et données sous le seuil ; exportations FAB et importations CAF. Énergie : bilan physique 2025, données provisoires pour certains indicateurs. Périmètres et unités précisés dans chaque bloc.</small>
        </div>
        <div id="lysWealthSection" class="lys-wealth-section"></div>
      </div>`;

    // Chaque rubrique de LYS doit être une section directe de <main>.
    // Le routeur principal construit sa liste avec main > section[id] :
    // placer Commerce ailleurs le rendrait visible dans toutes les rubriques.
    const main = document.querySelector('main');
    if (main) main.appendChild(section);
    else document.body.appendChild(section);
    return section;
  }

  function addNavLink() {
    const nav = document.querySelector('header nav[aria-label="Navigation principale"]') || document.querySelector('header nav');
    if (!nav || nav.querySelector('a[href="#situation"]')) return;
    const link = document.createElement('a');
    link.href = '#situation';
    link.textContent = 'Situation';
    link.setAttribute('aria-label', 'Voir la situation économique et énergétique de la France');
    const carte = nav.querySelector('a[href="#carte"]');
    if (carte) carte.insertAdjacentElement('afterend', link);
    else nav.appendChild(link);
  }

  function arcPoint(cx, cy, r, angle) {
    const rad = angle * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function sectorPath(cx, cy, r1, r2, start, end) {
    const p1 = arcPoint(cx, cy, r1, start);
    const p2 = arcPoint(cx, cy, r2, start);
    const p3 = arcPoint(cx, cy, r2, end);
    const p4 = arcPoint(cx, cy, r1, end);
    const large = (end - start) > 180 ? 1 : 0;
    return `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} L ${p2[0].toFixed(2)} ${p2[1].toFixed(2)} A ${r2} ${r2} 0 ${large} 1 ${p3[0].toFixed(2)} ${p3[1].toFixed(2)} L ${p4[0].toFixed(2)} ${p4[1].toFixed(2)} A ${r1} ${r1} 0 ${large} 0 ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} Z`;
  }

  function drawRadial() {
    const svg = document.getElementById('lysCommerceRadial');
    if (!svg) return;
    const exportGroup = svg.querySelector('#lysCommerceExportSectors');
    const importGroup = svg.querySelector('#lysCommerceImportSectors');
    const max = Math.max(...COMMERCE_DATA.products.flatMap(p => [p.exports, p.imports]));
    const cx = 500, cy = 360, baseRadius = 126, maxLength = 184, half = 5.55;

    const tooltip = document.getElementById('lysCommerceTooltip');
    const wrap = document.getElementById('lysCommerceRadialWrap');

    function drawSide(group, key, isExport) {
      const ordered = [...COMMERCE_DATA.products].sort((a, b) => b[key] - a[key]);
      const start = isExport ? 112 : -52;
      ordered.forEach((product, index) => {
        const angle = start + index * 19.5;
        const value = product[key];
        const outer = baseRadius + (value / max) * maxLength;
        const d = sectorPath(cx, cy, baseRadius, outer, angle - half, angle + half);
        const val = fmtMdExact(value);
        const other = isExport ? product.imports : product.exports;
        const title = `${product.name}\n${isExport ? 'Exportations' : 'Importations'} : ${val}\n${isExport ? 'Importations' : 'Exportations'} : ${fmtMdExact(other)}\nPériode : ${COMMERCE_DATA.period}`;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('class', `lys-commerce-sector ${isExport ? 'is-export' : 'is-import'}`);
        path.setAttribute('fill', isExport ? 'url(#lysCommerceExportGrad)' : 'url(#lysCommerceImportGrad)');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('tabindex', '0');
        path.setAttribute('role', 'img');
        path.setAttribute('aria-label', title.replace(/\n/g, '. '));
        path.dataset.tip = title;
        const titleNode = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        titleNode.textContent = title;
        path.appendChild(titleNode);
        group.appendChild(path);

        const iconPoint = arcPoint(cx, cy, outer + 20, angle);
        const iconGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        iconGroup.setAttribute('class', 'lys-commerce-icon-marker');
        iconGroup.setAttribute('aria-hidden', 'true');
        const iconDisc = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        iconDisc.setAttribute('cx', iconPoint[0].toFixed(1));
        iconDisc.setAttribute('cy', iconPoint[1].toFixed(1));
        iconDisc.setAttribute('r', '12.4');
        iconDisc.setAttribute('class', 'lys-commerce-icon-disc');
        iconGroup.appendChild(iconDisc);
        const emoji = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        emoji.setAttribute('x', iconPoint[0].toFixed(1));
        emoji.setAttribute('y', iconPoint[1].toFixed(1));
        emoji.setAttribute('class', 'lys-commerce-sector-emoji');
        emoji.setAttribute('text-anchor', 'middle');
        emoji.setAttribute('dominant-baseline', 'middle');
        emoji.textContent = product.icon;
        iconGroup.appendChild(emoji);
        group.appendChild(iconGroup);
      });
    }

    drawSide(exportGroup, 'exports', true);
    drawSide(importGroup, 'imports', false);

    if (wrap && tooltip) {
      const showTip = (event, target) => {
        const text = target && target.dataset ? target.dataset.tip : '';
        if (!text) return;
        tooltip.textContent = text;
        tooltip.hidden = false;
        if (event && typeof event.clientX === 'number' && event.clientX) {
          const box = wrap.getBoundingClientRect();
          const x = Math.max(8, Math.min(box.width - 255, event.clientX - box.left + 12));
          const y = Math.max(8, Math.min(box.height - 88, event.clientY - box.top + 10));
          tooltip.style.left = x + 'px';
          tooltip.style.top = y + 'px';
        } else {
          tooltip.style.left = '50%';
          tooltip.style.top = '50%';
          tooltip.style.transform = 'translate(-50%,-50%)';
        }
      };
      const hideTip = () => { tooltip.hidden = true; tooltip.style.transform = ''; };
      svg.addEventListener('pointerover', (event) => {
        const target = event.target.closest('.lys-commerce-sector');
        if (target) showTip(event, target);
      });
      svg.addEventListener('pointermove', (event) => {
        const target = event.target.closest('.lys-commerce-sector');
        if (target && !tooltip.hidden) showTip(event, target);
      });
      svg.addEventListener('pointerout', (event) => {
        if (event.target.closest('.lys-commerce-sector')) hideTip();
      });
      svg.addEventListener('focusin', (event) => {
        const target = event.target.closest('.lys-commerce-sector');
        if (target) showTip(null, target);
      });
      svg.addEventListener('focusout', hideTip);
      svg.addEventListener('click', (event) => {
        const target = event.target.closest('.lys-commerce-sector');
        if (target) showTip(event, target);
      });
    }
  }

  function drawFranceMap() {
    const target = document.getElementById('lysCommerceFranceMap');
    if (!target) return;
    target.replaceChildren();
    // Le tracé est centré sur (500, 360) dans le viewBox général.
    // Une légère mise à l'échelle lui donne plus de présence sans toucher aux secteurs.
    target.setAttribute('transform', 'translate(500 360) scale(1.24) translate(-500 -360)');

    // Silhouette unique issue de la fusion des contours métropolitains.
    // Les limites départementales et régionales ont été dissoutes avant l'intégration.
    const NS = 'http://www.w3.org/2000/svg';
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', FRANCE_METROPOLE_PATH);
    path.setAttribute('class', 'lys-commerce-france-silhouette');
    path.setAttribute('fill', 'url(#lysCommerceMapFill)');
    path.setAttribute('fill-rule', 'evenodd');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    path.setAttribute('aria-hidden', 'true');
    target.appendChild(path);
  }

  function renderCategoryTable() {
    const holder = document.getElementById('lysCommerceCategoryTable');
    if (!holder) return;
    holder.innerHTML = `
      <div class="lys-commerce-table-head"><span>Familles de marchandises</span><span>Exportations</span><span>Importations</span><span>Solde</span></div>
      ${COMMERCE_DATA.products.map(product => {
        const balance = product.exports - product.imports;
        const positive = balance >= 0;
        return `<div class="lys-commerce-table-row" tabindex="0" title="${product.detail.replace(/"/g, '&quot;')}">
          <span class="lys-commerce-product-name"><b>${product.icon}</b><span>${product.name}<small>${product.detail}</small></span></span>
          <strong>${fmtMd(product.exports)}</strong><strong>${fmtMd(product.imports)}</strong><strong class="${positive ? 'positive' : 'negative'}">${positive ? '+' : '−'}${fmtMd(Math.abs(balance))}</strong>
        </div>`;
      }).join('')}`;
  }

  function drawEnergyLine() {
    const svg = document.getElementById('lysCommerceEnergyLine');
    if (!svg) return;
    const data = COMMERCE_DATA.electricityTrend;
    const W = 900, H = 390, left = 66, right = 72, top = 24, bottom = 54;
    const plotW = W - left - right, plotH = H - top - bottom;
    const x = index => left + index * (plotW / (data.length - 1));
    const y = value => top + (100 - value) * plotH / 100;
    const NS = 'http://www.w3.org/2000/svg';
    const make = (name, attrs, text) => {
      const node = document.createElementNS(NS, name);
      Object.entries(attrs || {}).forEach(([key, value]) => node.setAttribute(key, value));
      if (text !== undefined) node.textContent = text;
      return node;
    };
    svg.innerHTML = '';
    [0, 20, 40, 60, 80, 100].forEach(value => {
      const yy = y(value);
      svg.appendChild(make('line', { x1: left, y1: yy, x2: W - right, y2: yy, class: 'lys-commerce-gridline' }));
      svg.appendChild(make('text', { x: left - 12, y: yy + 4, 'text-anchor': 'end', class: 'lys-commerce-axis-label' }, value + ' %'));
    });
    data.forEach((row, i) => svg.appendChild(make('text', { x: x(i), y: H - 19, 'text-anchor': 'middle', class: 'lys-commerce-axis-label' }, row.year)));
    [0, 10, 20, 30].forEach(value => {
      const yy = top + (30 - value) * plotH / 30;
      svg.appendChild(make('text', { x: W - right + 12, y: yy + 4, 'text-anchor': 'start', class: 'lys-commerce-axis-label lys-commerce-axis-right' }, value + ' TWh'));
    });

    const series = [
      { key: 'decarb', label: 'Part décarbonée', cls: 'decarb', values: data.map(d => d.decarb) },
      { key: 'renewable', label: 'Part renouvelable', cls: 'renewable', values: data.map(d => d.renewable) },
      { key: 'nondecarb', label: 'Part non décarbonée', cls: 'nondecarb', values: data.map(d => 100 - d.decarb) }
    ];
    series.forEach(line => {
      const d = line.values.map((value, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(value).toFixed(1)}`).join(' ');
      svg.appendChild(make('path', { d, class: `lys-commerce-line-path ${line.cls}` }));
      line.values.forEach((value, i) => {
        const dot = make('circle', { cx: x(i), cy: y(value), r: 5, class: `lys-commerce-line-dot ${line.cls}`, tabindex: 0, role: 'img', 'aria-label': `${line.label}, ${data[i].year} : ${fmtPct(value)}` });
        dot.appendChild(make('title', {}, `${line.label} · ${data[i].year} : ${fmtPct(value)}`));
        svg.appendChild(dot);
      });
    });
    const fossilRows = data.map((row, i) => ({ row, i })).filter(item => Number.isFinite(item.row.fossilTwh));
    if (fossilRows.length) {
      const fossilY = value => top + (30 - value) * plotH / 30;
      const fossilPath = fossilRows.map((item, index) => `${index ? 'L' : 'M'}${x(item.i).toFixed(1)},${fossilY(item.row.fossilTwh).toFixed(1)}`).join(' ');
      svg.appendChild(make('path', { d: fossilPath, class: 'lys-commerce-line-path fossil' }));
      fossilRows.forEach(({ row, i }) => {
        const dot = make('circle', { cx: x(i), cy: fossilY(row.fossilTwh), r: 5.5, class: 'lys-commerce-line-dot fossil', tabindex: 0, role: 'img', 'aria-label': `Production thermique fossile, ${row.year} : ${fmtTwh(row.fossilTwh)}` });
        dot.appendChild(make('title', {}, `Production thermique fossile · ${row.year} : ${fmtTwh(row.fossilTwh)}`));
        svg.appendChild(dot);
      });
    }
    svg.appendChild(make('text', { x: left, y: 13, class: 'lys-commerce-chart-unit' }, 'PART DE LA PRODUCTION ÉLECTRIQUE (%)'));
    svg.appendChild(make('text', { x: W - right + 10, y: 13, class: 'lys-commerce-chart-unit lys-commerce-axis-right' }, 'FOSSILE'));
  }


  const WEALTH_PROFILES = [{"name":"Vincent Bolloré","portrait":"assets/situation/richesses/vincent-bollore.jpg","role":"Industriel · contrôle familial et participations","description":"Le groupe Bolloré indique être contrôlé directement et indirectement par Vincent Bolloré et sa famille. Les participations listées ci-dessous sont celles déclarées par Bolloré SE au 31 décembre 2025 ; elles ne signifient pas que Vincent Bolloré exerce personnellement la direction opérationnelle de chacune de ces sociétés.","sourceLabel":"Bolloré · portefeuille de participations et document d’enregistrement universel","sourceUrl":"https://www.bollore.com/fr/portefeuille-de-participation/","companies":[{"name":"Bolloré SE","short":"Bolloré","domain":"bollore.com","url":"https://www.bollore.com/","role":"Groupe contrôlé par Vincent Bolloré et sa famille. La présidence-directrice générale du groupe est exercée par Cyrille Bolloré en 2026.","detail":"Le document d’enregistrement universel indique que le groupe est contrôlé directement et indirectement par Vincent Bolloré et sa famille. Il s’agit d’un lien de contrôle familial, à distinguer de la fonction de direction opérationnelle actuellement exercée par d’autres membres de la famille.","sourceLabel":"Document d’enregistrement universel Bolloré","sourceUrl":"https://www.bollore.com/wp-content/uploads/2025/04/boll24t035_deu_fr_2024_mel.pdf"},{"name":"Canal+","short":"Canal+","domain":"canalplus.com","url":"https://www.canalplus.com/","role":"Participation de Bolloré SE : 30,4 % au 31 décembre 2025.","detail":"Le portefeuille officiel de Bolloré SE recensait une participation de 30,4 % dans Canal+ au 31 décembre 2025.","sourceLabel":"Bolloré · activités et participations","sourceUrl":"https://www.bollore.com/fr/activites-et-participations-2/communication/"},{"name":"Havas","short":"Havas","domain":"havas.com","url":"https://www.havas.com/","role":"Participation de Bolloré SE : 30,4 % au 31 décembre 2025.","detail":"Bolloré SE déclarait détenir 30,4 % du capital et des droits de vote d’Havas au 31 décembre 2025.","sourceLabel":"Bolloré · activités et participations","sourceUrl":"https://www.bollore.com/fr/activites-et-participations-2/communication/"},{"name":"Louis Hachette Group","short":"Louis Hachette","domain":"louishachettegroup.com","url":"https://www.louishachettegroup.com/","role":"Participation de Bolloré SE : 30,4 % au 31 décembre 2025.","detail":"Bolloré SE déclarait détenir 30,4 % du capital et des droits de vote de Louis Hachette Group au 31 décembre 2025.","sourceLabel":"Bolloré · activités et participations","sourceUrl":"https://www.bollore.com/fr/activites-et-participations-2/communication/"},{"name":"Vivendi","short":"Vivendi","domain":"vivendi.com","url":"https://www.vivendi.com/","role":"Participation de Bolloré SE : 29,3 % au 31 décembre 2025.","detail":"La participation de Bolloré SE dans Vivendi était de 29,3 % au 31 décembre 2025, après la scission de Vivendi SE.","sourceLabel":"Bolloré · activités et participations","sourceUrl":"https://www.bollore.com/fr/activites-et-participations-2/communication/"},{"name":"Universal Music Group","short":"UMG","domain":"universalmusic.com","url":"https://www.universalmusic.com/","role":"Participation de Bolloré SE : 18,4 % au 31 décembre 2025.","detail":"Bolloré SE déclarait détenir 18,4 % du capital et des droits de vote d’Universal Music Group au 31 décembre 2025.","sourceLabel":"Bolloré · activités et participations","sourceUrl":"https://www.bollore.com/fr/activites-et-participations-2/communication/"}]},{"name":"Pierre-Édouard Stérin","portrait":"assets/situation/richesses/pierre-edouard-sterin.jpg","role":"Entrepreneur · fondateur de Smartbox et d’Otium Capital","description":"Entrepreneur et investisseur. Il a créé Smartbox en 2003, puis Otium Capital en 2009 pour réinvestir les dividendes de son activité entrepreneuriale.","sourceLabel":"Otium Capital · équipe et histoire du groupe","sourceUrl":"https://www.otiumcapital.com/equipe/","companies":[{"name":"Smartbox","short":"Smartbox","domain":"smartbox.com","url":"https://www.smartbox.com/fr/","role":"Fondateur en 2003.","detail":"Otium Capital retrace la création de Smartbox par Pierre-Édouard Stérin en 2003.","sourceLabel":"Otium Capital · histoire","sourceUrl":"https://www.otiumcapital.com/a-propos/"},{"name":"Otium Capital","short":"Otium","domain":"otiumcapital.com","url":"https://www.otiumcapital.com/","role":"Fondateur et président.","detail":"Le site officiel d’Otium Capital présente Pierre-Édouard Stérin comme fondateur et président. La société investit dans des entreprises et accompagne des entrepreneurs.","sourceLabel":"Otium Capital · équipe","sourceUrl":"https://www.otiumcapital.com/equipe/"}]},{"name":"Alain Wertheimer","portrait":"assets/situation/richesses/alain-wertheimer.jpg","role":"Copropriétaire familial · Chanel","description":"Alain Wertheimer et son frère Gérard sont les propriétaires de la maison Chanel. Les deux frères sont généralement présentés ensemble dans les sources consacrées à l’actionnariat de la maison.","sourceLabel":"Le Monde · enquête sur les propriétaires de Chanel","sourceUrl":"https://www.lemonde.fr/en/summer-reads/article/2024/08/23/chanel-s-secretive-owners-the-wertheimers_6720656_183.html","companies":[{"name":"Chanel","short":"CHANEL","domain":"chanel.com","url":"https://www.chanel.com/fr/","role":"Copropriétaire avec son frère Gérard Wertheimer.","detail":"Une enquête du Monde publiée en 2024 indique que la maison Chanel est détenue à 100 % par Alain et Gérard Wertheimer. La société demeure privée.","sourceLabel":"Le Monde · Les propriétaires de Chanel","sourceUrl":"https://www.lemonde.fr/en/summer-reads/article/2024/08/23/chanel-s-secretive-owners-the-wertheimers_6720656_183.html"}]},{"name":"Gérard Wertheimer","portrait":"assets/situation/richesses/gerard-wertheimer.jpg","role":"Copropriétaire familial · Chanel","description":"Gérard Wertheimer et son frère Alain détiennent la maison Chanel. Cette fiche présente leur lien commun à l’entreprise sans attribuer à chacun une fonction exécutive non établie par les sources consultées.","sourceLabel":"Le Monde · enquête sur les propriétaires de Chanel","sourceUrl":"https://www.lemonde.fr/en/summer-reads/article/2024/08/23/chanel-s-secretive-owners-the-wertheimers_6720656_183.html","companies":[{"name":"Chanel","short":"CHANEL","domain":"chanel.com","url":"https://www.chanel.com/fr/","role":"Copropriétaire avec son frère Alain Wertheimer.","detail":"Une enquête du Monde publiée en 2024 indique que la maison Chanel est détenue à 100 % par Alain et Gérard Wertheimer. La société demeure privée.","sourceLabel":"Le Monde · Les propriétaires de Chanel","sourceUrl":"https://www.lemonde.fr/en/summer-reads/article/2024/08/23/chanel-s-secretive-owners-the-wertheimers_6720656_183.html"}]},{"name":"Axel Dumas","portrait":"assets/situation/richesses/axel-dumas.jpg","role":"Dirigeant · Hermès","description":"Membre de la famille Hermès et dirigeant du groupe. Les documents de gouvernance d’Hermès le présentent comme président exécutif, chargé de la stratégie et de la gestion opérationnelle.","sourceLabel":"Hermès · gouvernance et direction du groupe","sourceUrl":"https://finance.hermes.com/fr/direction-du-groupe/","companies":[{"name":"Hermès International","short":"HERMÈS","domain":"hermes.com","url":"https://www.hermes.com/fr/fr/","role":"Président exécutif et gérant.","detail":"Le document d’enregistrement universel 2025 d’Hermès présente Axel Dumas comme président exécutif. Il est un descendant direct d’Émile-Maurice Hermès.","sourceLabel":"Hermès · données clés de la direction","sourceUrl":"https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-03/1774270570/extract-urd-2025_key-data-on-executive-management-and-governing-bodies.pdf"}]},{"name":"Éric Trappier","portrait":"assets/situation/richesses/eric-trappier.jpg","role":"Dirigeant industriel · aéronautique et défense","description":"Dirigeant du secteur aéronautique et de défense. Les bulles distinguent ses fonctions de direction et ses mandats de gouvernance ; elles ne signifient pas que toutes les sociétés citées lui appartiennent.","sourceLabel":"Dassault Aviation et Dassault Systèmes · gouvernance","sourceUrl":"https://www.dassault-aviation.com/fr/groupe/nous-connaitre/comite-de-direction/","companies":[{"name":"Dassault Aviation","short":"DASSAULT AVIATION","domain":"dassault-aviation.com","url":"https://www.dassault-aviation.com/fr/","role":"Président-directeur général depuis 2013.","detail":"La page officielle du comité de direction de Dassault Aviation présente Éric Trappier comme président-directeur général.","sourceLabel":"Dassault Aviation · comité de direction","sourceUrl":"https://www.dassault-aviation.com/fr/groupe/nous-connaitre/comite-de-direction/"},{"name":"Groupe Industriel Marcel Dassault","short":"GIMD","domain":"dassault.fr","url":"https://dassault.fr/","role":"Président depuis 2025.","detail":"La notice de gouvernance de Dassault Systèmes indique qu’Éric Trappier préside le Groupe Industriel Marcel Dassault depuis 2025.","sourceLabel":"Dassault Systèmes · profil d’Éric Trappier","sourceUrl":"https://investor.3ds.com/board-member/eric-trappier"},{"name":"Thales","short":"THALES","domain":"thalesgroup.com","url":"https://www.thalesgroup.com/fr","role":"Administrateur et membre du comité stratégique et RSE selon la notice de gouvernance de Dassault Systèmes.","detail":"La notice de gouvernance d’Éric Trappier publiée par Dassault Systèmes mentionne ses fonctions d’administrateur de Thales. Ce lien est un mandat de gouvernance, pas une participation personnelle déclarée.","sourceLabel":"Dassault Systèmes · profil d’Éric Trappier","sourceUrl":"https://investor.3ds.com/board-member/eric-trappier"},{"name":"Dassault Falcon Jet","short":"FALCON JET","domain":"dassaultfalconjet.com","url":"https://www.dassaultfalconjet.com/","role":"Président et administrateur selon la notice de gouvernance du Groupe Dassault.","detail":"La notice de gouvernance du Groupe Dassault répertorie Éric Trappier parmi les dirigeants de Dassault Falcon Jet.","sourceLabel":"Dassault Systèmes · profil d’Éric Trappier","sourceUrl":"https://investor.3ds.com/board-member/eric-trappier"}]},{"name":"Martin Bouygues","portrait":"assets/situation/richesses/martin-bouygues.jpg","role":"Dirigeant familial · groupe Bouygues","description":"Président du conseil d’administration de Bouygues. Les entreprises secondaires présentées sont des filiales ou pôles du groupe, et non des participations personnelles distinctes.","sourceLabel":"Bouygues · profil de Martin Bouygues et activités du groupe","sourceUrl":"https://www.bouygues.com/gouvernance/martin-bouygues/","companies":[{"name":"Bouygues","short":"BOUYGUES","domain":"bouygues.com","url":"https://www.bouygues.com/","role":"Président du conseil d’administration depuis février 2021.","detail":"La biographie officielle de Bouygues indique que Martin Bouygues préside le conseil d’administration depuis février 2021.","sourceLabel":"Bouygues · Martin Bouygues","sourceUrl":"https://www.bouygues.com/gouvernance/martin-bouygues/"},{"name":"Colas","short":"COLAS","domain":"colas.com","url":"https://www.colas.com/","role":"Filiale du groupe Bouygues · routes et infrastructures.","detail":"Colas figure parmi les six filiales et grands pôles présentés par le groupe Bouygues.","sourceLabel":"Bouygues · filiales et activités","sourceUrl":"https://www.bouygues.com/bouygues-en-bref/"},{"name":"Bouygues Construction","short":"CONSTRUCTION","domain":"bouygues-construction.com","url":"https://www.bouygues-construction.com/","role":"Filiale du groupe Bouygues · construction et travaux publics.","detail":"Bouygues Construction est présentée comme une division du groupe Bouygues.","sourceLabel":"Bouygues · filiales et activités","sourceUrl":"https://www.bouygues.com/bouygues-en-bref/"},{"name":"Equans","short":"EQUANS","domain":"equans.com","url":"https://www.equans.com/","role":"Filiale du groupe Bouygues · énergies et services.","detail":"Equans a rejoint le groupe Bouygues en 2022 et constitue son pôle Énergies & Services.","sourceLabel":"Bouygues · filiales et activités","sourceUrl":"https://www.bouygues.com/bouygues-en-bref/"},{"name":"Bouygues Telecom","short":"BOUYGUES TELECOM","domain":"bouyguestelecom.fr","url":"https://www.bouyguestelecom.fr/","role":"Filiale du groupe Bouygues · télécommunications.","detail":"Bouygues Telecom est l’activité télécoms du groupe Bouygues, lancée en 1996.","sourceLabel":"Bouygues · filiales et activités","sourceUrl":"https://www.bouygues.com/bouygues-en-bref/"},{"name":"TF1","short":"TF1","domain":"tf1.fr","url":"https://www.tf1.fr/","role":"Pôle médias du groupe Bouygues.","detail":"TF1 figure parmi les activités médias du groupe Bouygues. La participation du groupe indiquée dans sa présentation institutionnelle est de 47 %.","sourceLabel":"Bouygues · filiales et activités","sourceUrl":"https://www.bouygues.com/bouygues-en-bref/"}]},{"name":"Xavier Niel","portrait":"assets/situation/richesses/xavier-niel.jpg","role":"Entrepreneur · télécommunications et numérique","description":"Entrepreneur à l’origine de Free et président du conseil d’administration d’iliad. Le document d’enregistrement universel 2025 décrit le contrôle du groupe iliad par Maya, holding détenue par le groupe familial Niel.","sourceLabel":"iliad · document d’enregistrement universel 2025","sourceUrl":"https://www.iliad.fr/media/Iliad_DEU_2025_FR_240426_da32cc9496.pdf","companies":[{"name":"iliad","short":"iliad","domain":"iliad.fr","url":"https://www.iliad.fr/","role":"Président du conseil d’administration ; le groupe familial Niel contrôle iliad via la holding Maya.","detail":"Le document d’enregistrement universel 2025 indique que Maya, détenue par le groupe familial Niel, contrôle indirectement iliad. Xavier Niel préside le groupe stratégique.","sourceLabel":"iliad · document d’enregistrement universel 2025","sourceUrl":"https://www.iliad.fr/media/Iliad_DEU_2025_FR_240426_da32cc9496.pdf"},{"name":"Free","short":"FREE","domain":"free.fr","url":"https://www.free.fr/","role":"Marque et opérateur fondés par Xavier Niel en 1999.","detail":"Le document de gouvernance d’iliad rappelle que Xavier Niel a lancé Free en 1999 et la Freebox en 2002.","sourceLabel":"iliad · gouvernance et parcours de Xavier Niel","sourceUrl":"https://www.iliad.fr/media/ILIAD_DEU_24042025_FR_7aae442c70.pdf"},{"name":"École 42","short":"42","domain":"42.fr","url":"https://42.fr/","role":"Co-fondateur de l’association 42 en 2013.","detail":"Le document de gouvernance d’iliad présente la création de l’association 42 à Paris en 2013 par Xavier Niel.","sourceLabel":"iliad · gouvernance et parcours de Xavier Niel","sourceUrl":"https://www.iliad.fr/media/ILIAD_DEU_24042025_FR_7aae442c70.pdf"}]},{"name":"Françoise Bettencourt Meyers","portrait":"assets/situation/richesses/francoise-bettencourt-meyers.jpg","role":"Actionnaire familiale · L’Oréal et Téthys","description":"Françoise Bettencourt Meyers préside Téthys, société holding de la famille Bettencourt Meyers, présentée par L’Oréal comme son principal actionnaire. La relation est donc familiale et patrimoniale.","sourceLabel":"L’Oréal Finance · gouvernance et actionnariat","sourceUrl":"https://www.loreal-finance.com/fr/gouvernance","companies":[{"name":"L’Oréal","short":"L’ORÉAL","domain":"loreal.com","url":"https://www.loreal.com/fr/","role":"La famille Bettencourt Meyers est le principal actionnaire via Téthys.","detail":"La page de gouvernance de L’Oréal indique que Téthys est la holding de la famille Bettencourt Meyers et le principal actionnaire du groupe.","sourceLabel":"L’Oréal Finance · gouvernance","sourceUrl":"https://www.loreal-finance.com/fr/gouvernance"},{"name":"Téthys","short":"TÉTHYS","domain":"loreal-finance.com","url":"https://www.loreal-finance.com/fr/gouvernance","role":"Présidente de la holding familiale.","detail":"Téthys est la société holding de la famille Bettencourt Meyers. L’Oréal indique que Françoise Bettencourt Meyers en est la présidente.","sourceLabel":"L’Oréal Finance · gouvernance","sourceUrl":"https://www.loreal-finance.com/fr/gouvernance"}]},{"name":"Patrick Pouyanné","portrait":"assets/situation/richesses/patrick-pouyanne.jpg","role":"Dirigeant · énergie","description":"Dirigeant du secteur énergétique. Son lien documenté avec TotalEnergies est une fonction de président-directeur général, et non une présentation comme propriétaire du groupe.","sourceLabel":"TotalEnergies · biographie officielle et gouvernance","sourceUrl":"https://totalenergies.com/fr/compagnie/identite/gouvernance/patrick-pouyanne","companies":[{"name":"TotalEnergies","short":"TOTALENERGIES","domain":"totalenergies.com","url":"https://totalenergies.com/fr","role":"Président-directeur général ; mandat renouvelé en 2024 jusqu’en 2027.","detail":"La page de gouvernance de TotalEnergies présente Patrick Pouyanné comme président-directeur général et indique le renouvellement de son mandat jusqu’en 2027.","sourceLabel":"TotalEnergies · Patrick Pouyanné","sourceUrl":"https://totalenergies.com/fr/compagnie/identite/gouvernance/patrick-pouyanne"}]},{"name":"Rodolphe Saadé","portrait":"assets/situation/richesses/rodolphe-saade.jpg","role":"Dirigeant familial · transport maritime et médias","description":"Président-directeur général de CMA CGM. Le groupe CMA Media, rattaché à CMA CGM, réunit plusieurs médias nationaux et régionaux.","sourceLabel":"CMA CGM · gouvernance et filiales","sourceUrl":"https://www.cmacgm-group.com/fr/groupe/gouvernance/rodolphe-saade","companies":[{"name":"CMA CGM","short":"CMA CGM","domain":"cmacgm-group.com","url":"https://www.cmacgm-group.com/fr","role":"Président-directeur général depuis novembre 2017.","detail":"La biographie officielle de CMA CGM présente Rodolphe Saadé comme président-directeur général depuis novembre 2017.","sourceLabel":"CMA CGM · Rodolphe Saadé","sourceUrl":"https://www.cmacgm-group.com/fr/groupe/gouvernance/rodolphe-saade"},{"name":"CMA Media","short":"CMA MEDIA","domain":"cmacgm-group.com","url":"https://www.cmacgm-group.com/fr/","role":"Pôle médias du groupe CMA CGM.","detail":"CMA CGM présente CMA Media comme son pôle média, réunissant RMC-BFM et plusieurs titres de presse nationaux et régionaux.","sourceLabel":"CMA CGM · filiales et marques","sourceUrl":"https://www.cmacgm-group.com/fr/filiales"},{"name":"RMC-BFM","short":"RMC / BFM","domain":"bfmtv.com","url":"https://www.bfmtv.com/","role":"Ensemble de médias rattaché à CMA Media.","detail":"Le groupe CMA CGM indique que CMA Media regroupe RMC-BFM.","sourceLabel":"CMA CGM · filiales et marques","sourceUrl":"https://www.cmacgm-group.com/fr/filiales"},{"name":"La Provence","short":"LA PROVENCE","domain":"laprovence.com","url":"https://www.laprovence.com/","role":"Titre de presse rattaché à CMA Media.","detail":"La Provence figure parmi les titres de presse du portefeuille CMA Media présenté par CMA CGM.","sourceLabel":"CMA CGM · filiales et marques","sourceUrl":"https://www.cmacgm-group.com/fr/filiales"},{"name":"La Tribune","short":"LA TRIBUNE","domain":"latribune.fr","url":"https://www.latribune.fr/","role":"Titre de presse rattaché à CMA Media.","detail":"La Tribune figure parmi les titres de presse de CMA Media présentés par CMA CGM.","sourceLabel":"CMA CGM · filiales et marques","sourceUrl":"https://www.cmacgm-group.com/fr/filiales"}]},{"name":"François Pinault","portrait":"assets/situation/richesses/francois-pinault.jpg","role":"Fondateur · holding familiale Artémis","description":"François Pinault a fondé Artémis en 1992. Le groupe patrimonial de la famille Pinault présente un portefeuille d’actifs dans le luxe, les médias, les services et la culture.","sourceLabel":"Groupe Artémis · présentation et participations","sourceUrl":"https://www.groupeartemis.com/fr/presentation/groupe/","companies":[{"name":"Artémis","short":"ARTÉMIS","domain":"groupeartemis.com","url":"https://www.groupeartemis.com/","role":"Holding patrimoniale familiale fondée par François Pinault en 1992.","detail":"Le site officiel d’Artémis décrit la société comme la holding patrimoniale de la famille Pinault, fondée en 1992 par François Pinault.","sourceLabel":"Groupe Artémis · présentation","sourceUrl":"https://www.groupeartemis.com/fr/presentation/groupe/"},{"name":"Kering","short":"KERING","domain":"kering.com","url":"https://www.kering.com/fr/","role":"Participation du portefeuille Artémis.","detail":"Kering figure dans les participations publiées par le groupe Artémis.","sourceLabel":"Groupe Artémis · participations","sourceUrl":"https://www.groupeartemis.com/"},{"name":"Christie’s","short":"CHRISTIE’S","domain":"christies.com","url":"https://www.christies.com/","role":"Participation du portefeuille Artémis.","detail":"Christie’s figure dans les participations publiées par le groupe Artémis.","sourceLabel":"Groupe Artémis · participations","sourceUrl":"https://www.groupeartemis.com/"},{"name":"Ponant","short":"PONANT","domain":"ponant.com","url":"https://www.ponant.com/","role":"Participation du portefeuille Artémis.","detail":"Ponant figure dans les participations publiées par le groupe Artémis.","sourceLabel":"Groupe Artémis · participations","sourceUrl":"https://www.groupeartemis.com/"},{"name":"Stade Rennais","short":"STADE RENNAIS","domain":"staderennais.com","url":"https://www.staderennais.com/","role":"Club figurant dans l’écosystème Artémis.","detail":"Le groupe Artémis présente également le Stade Rennais parmi les actifs et projets du groupe familial.","sourceLabel":"Groupe Artémis","sourceUrl":"https://www.groupeartemis.com/"}]},{"name":"Matthieu Pigasse","portrait":"assets/situation/richesses/matthieu-pigasse.jpg","role":"Investisseur et dirigeant · médias et culture","description":"Matthieu Pigasse préside le groupe Combat. Les liens présentés concernent les activités du groupe dans les médias, la musique et les festivals ; ils ne comprennent pas Le Monde, dont il a cédé ses parts en 2023.","sourceLabel":"Combat · présentation du groupe ; Billboard France · profil","sourceUrl":"https://www.combat.fr/","companies":[{"name":"Combat","short":"COMBAT","domain":"combat.fr","url":"https://www.combat.fr/","role":"Président du groupe Combat.","detail":"Le site officiel de Combat présente le groupe comme l’union de plusieurs activités culturelles, dont Radio Nova, Les Inrockuptibles et Rock en Seine. Matthieu Pigasse y est présenté comme président.","sourceLabel":"Combat · site officiel","sourceUrl":"https://www.combat.fr/"},{"name":"Radio Nova","short":"NOVA","domain":"nova.fr","url":"https://www.nova.fr/","role":"Marque média du groupe Combat.","detail":"Radio Nova fait partie des activités du groupe Combat présentées sur le site officiel.","sourceLabel":"Combat · site officiel","sourceUrl":"https://www.combat.fr/"},{"name":"Les Inrockuptibles","short":"LES INROCKS","domain":"lesinrocks.com","url":"https://www.lesinrocks.com/","role":"Titre culturel du groupe Combat.","detail":"Les Inrockuptibles figurent parmi les activités du groupe Combat.","sourceLabel":"Combat · site officiel","sourceUrl":"https://www.combat.fr/"},{"name":"Rock en Seine","short":"ROCK EN SEINE","domain":"rockenseine.com","url":"https://www.rockenseine.com/","role":"Festival dans l’écosystème Combat.","detail":"Combat indique que Rock en Seine fait partie de son ensemble d’activités culturelles et musicales.","sourceLabel":"Combat · site officiel","sourceUrl":"https://www.combat.fr/"}]},{"name":"Bernard Arnault","portrait":"assets/situation/richesses/bernard-arnault.jpg","role":"Dirigeant familial · LVMH et Groupe Arnault","description":"Bernard Arnault est un dirigeant d’entreprise. Il préside et dirige LVMH, et préside également le conseil de surveillance du Groupe Arnault, sa holding familiale. Sa fiche est déplacée de Politique vers Situation car elle relève de l’économie et des entreprises.","sourceLabel":"LVMH · gouvernance de Bernard Arnault","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance/bernard-arnault","companies":[{"name":"LVMH","short":"LVMH","domain":"lvmh.com","url":"https://www.lvmh.com/fr/","role":"Président-directeur général depuis 1989.","detail":"La biographie officielle de LVMH indique que Bernard Arnault est président-directeur général du groupe depuis janvier 1989.","sourceLabel":"LVMH · Bernard Arnault","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance/bernard-arnault"},{"name":"Groupe Arnault","short":"GROUPE ARNAULT","domain":"lvmh.com","url":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance/bernard-arnault","role":"Président du conseil de surveillance de la holding familiale.","detail":"La biographie officielle de LVMH précise que Bernard Arnault préside le conseil de surveillance de Groupe Arnault S.E., sa holding familiale.","sourceLabel":"LVMH · Bernard Arnault","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance/bernard-arnault"},{"name":"Christian Dior","short":"DIOR","domain":"dior.com","url":"https://www.dior.com/fr_fr","role":"Maison fondatrice de la stratégie de groupe, contrôlée au travers de la structure LVMH / Groupe Arnault.","detail":"La biographie de LVMH retrace le rôle de Christian Dior comme pierre angulaire de la réorganisation de Financière Agache par Bernard Arnault.","sourceLabel":"LVMH · Bernard Arnault","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance/bernard-arnault"},{"name":"Les Échos","short":"LES ÉCHOS","domain":"lesechos.fr","url":"https://www.lesechos.fr/","role":"Titre de presse du pôle médias de LVMH.","detail":"Les Échos fait partie du pôle médias mentionné dans la fiche de gouvernance et de présentation du groupe LVMH.","sourceLabel":"LVMH · gouvernance","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance"},{"name":"Le Parisien","short":"LE PARISIEN","domain":"leparisien.fr","url":"https://www.leparisien.fr/","role":"Titre de presse du pôle médias de LVMH.","detail":"Le Parisien figure parmi les titres de presse associés au pôle médias du groupe LVMH.","sourceLabel":"LVMH · gouvernance","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance"},{"name":"Radio Classique","short":"RADIO CLASSIQUE","domain":"radioclassique.fr","url":"https://www.radioclassique.fr/","role":"Radio appartenant au pôle médias de LVMH.","detail":"Radio Classique est citée parmi les actifs médias associés à LVMH.","sourceLabel":"LVMH · gouvernance","sourceUrl":"https://www.lvmh.com/fr/notre-groupe/notre-gouvernance"}]}];

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const companyLogoUrl = domain => `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
  const companyInitials = name => String(name || '').split(/\s+/).filter(Boolean).slice(0,2).map(p=>p[0]).join('').toUpperCase();

  function renderWealthSection(section) {
    const mount = section && section.querySelector('#lysWealthSection');
    if (!mount || mount.dataset.rendered === 'true') return;
    mount.dataset.rendered = 'true';

    const profileCards = WEALTH_PROFILES.map((profile, profileIndex) => {
      const n = profile.companies.length;
      const positions = profile.companies.map((company, i) => {
        let angle;
        let rx = 39, ry = 38;
        if (n === 1) return { x: 50, y: 13 };
        if (n === 2) angle = -90 + i * 180;
        else angle = -90 + i * (360 / n);
        const rad = angle * Math.PI / 180;
        return { x: 50 + rx * Math.cos(rad), y: 50 + ry * Math.sin(rad) };
      });
      const connectors = positions.map(p => `<line x1="50" y1="50" x2="${p.x.toFixed(2)}" y2="${p.y.toFixed(2)}" />`).join('');
      const nodes = profile.companies.map((company, companyIndex) => {
        const p = positions[companyIndex];
        const label = company.short || company.name;
        return `<button class="lys-wealth-company-node" type="button" data-profile-index="${profileIndex}" data-company-index="${companyIndex}" style="left:${p.x.toFixed(2)}%;top:${p.y.toFixed(2)}%" aria-label="Afficher le lien entre ${escapeHtml(profile.name)} et ${escapeHtml(company.name)}">
          <span class="lys-wealth-logo-wrap"><img src="${companyLogoUrl(company.domain)}" alt="" loading="lazy" decoding="async"><span class="lys-wealth-logo-fallback">${escapeHtml(companyInitials(company.name))}</span></span>
          <span class="lys-wealth-company-label">${escapeHtml(label)}</span>
        </button>`;
      }).join('');
      return `<article class="lys-wealth-person-card">
        <header class="lys-wealth-person-head">
          <span class="lys-wealth-index">${String(profileIndex + 1).padStart(2,'0')}</span>
          <div><h4>${escapeHtml(profile.name)}</h4><p>${escapeHtml(profile.role)}</p></div>
        </header>
        <div class="lys-wealth-orbit" aria-label="Entreprises et groupes liés à ${escapeHtml(profile.name)}">
          <svg class="lys-wealth-connectors" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g>${connectors}</g></svg>
          <div class="lys-wealth-portrait-core"><img src="${escapeHtml(profile.portrait)}" alt="Portrait de ${escapeHtml(profile.name)}" loading="lazy" decoding="async"></div>
          ${nodes}
        </div>
        <p class="lys-wealth-person-description">${escapeHtml(profile.description)}</p>
        <a class="lys-wealth-source-link" href="${escapeHtml(profile.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(profile.sourceLabel)} ↗</a>
      </article>`;
    }).join('');

    mount.innerHTML = `
      <div class="lys-wealth-heading">
        <div><span class="lys-commerce-overline">PATRIMOINE ÉCONOMIQUE · ENTREPRISES &amp; PARTICIPATIONS</span><h3>Fortunes et grands dirigeants</h3></div>
        <p>Portraits et groupes économiques associés. Cliquez sur un logo pour consulter la nature du lien, une explication et la source correspondante.</p>
      </div>
      <div class="lys-wealth-method-note"><strong>Lecture des bulles :</strong> les liens peuvent correspondre à une fonction de direction, une fondation, une participation familiale ou un mandat de gouvernance. Cette présentation n’est pas un classement de fortunes et ne signifie pas que chaque personne possède directement toutes les entreprises affichées.</div>
      <div class="lys-wealth-grid">${profileCards}</div>
      <dialog class="lys-wealth-company-dialog" id="lysWealthCompanyDialog" aria-label="Détail d’une entreprise">
        <div class="lys-wealth-dialog-card">
          <button type="button" class="lys-wealth-dialog-close" aria-label="Fermer">×</button>
          <div id="lysWealthDialogContent"></div>
        </div>
      </dialog>`;

    // Graceful fallback if a company's website does not expose a usable favicon.
    mount.querySelectorAll('.lys-wealth-logo-wrap img').forEach(img => {
      img.addEventListener('load', () => img.closest('.lys-wealth-logo-wrap')?.classList.add('has-logo'), { once: true });
      img.addEventListener('error', () => img.remove(), { once: true });
    });

    const dialog = mount.querySelector('#lysWealthCompanyDialog');
    const dialogContent = mount.querySelector('#lysWealthDialogContent');
    const closeButton = mount.querySelector('.lys-wealth-dialog-close');
    mount.addEventListener('click', event => {
      const button = event.target.closest('.lys-wealth-company-node');
      if (!button) return;
      const profile = WEALTH_PROFILES[Number(button.dataset.profileIndex)];
      const company = profile && profile.companies[Number(button.dataset.companyIndex)];
      if (!profile || !company || !dialog || !dialogContent) return;
      const logo = `<span class="lys-wealth-dialog-logo"><img src="${companyLogoUrl(company.domain)}" alt="" onerror="this.style.display='none'"><b>${escapeHtml(companyInitials(company.name))}</b></span>`;
      dialogContent.innerHTML = `
        <div class="lys-wealth-dialog-kicker">LIEN ÉCONOMIQUE DOCUMENTÉ</div>
        <div class="lys-wealth-dialog-head">${logo}<div><h3>${escapeHtml(company.name)}</h3><p>${escapeHtml(profile.name)}</p></div></div>
        <div class="lys-wealth-dialog-role">${escapeHtml(company.role)}</div>
        <p class="lys-wealth-dialog-detail">${escapeHtml(company.detail)}</p>
        <div class="lys-wealth-dialog-actions"><a href="${escapeHtml(company.url)}" target="_blank" rel="noopener noreferrer">Site de l’entreprise ↗</a><a href="${escapeHtml(company.sourceUrl || profile.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(company.sourceLabel || profile.sourceLabel)} ↗</a></div>`;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open','');
    });
    closeButton?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }

  function init() {
    addNavLink();
    const situationSection = createSection();
    renderWealthSection(situationSection);
    drawRadial();
    renderCategoryTable();
    drawEnergyLine();

    const renderMap = () => drawFranceMap();
    if (document.getElementById('lysDepartmentGeoJSON')) renderMap();
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderMap, { once: true });
    else renderMap();

    const anchorLinks = document.querySelectorAll('header nav a[href="#situation"]');
    anchorLinks.forEach(link => link.addEventListener('click', () => {
      const section = document.getElementById('situation');
      if (section) section.classList.add('lys-commerce-arrived');
    }));
  }

  // Le routeur doit découvrir Situation avant de construire sa liste de pages.
  if (document.querySelector('main') && document.querySelector('header nav')) init();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
