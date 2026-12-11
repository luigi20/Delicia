import type { FoodItem } from '../types/food';

export const FOODS_PART_2: FoodItem[] = [
  {
    id: 'espinafre',
    name: 'Espinafre',
    aliases: ['espinafre', 'espinafres'],
    category: 'Hortaliças',
    preparationState: 'Refogado sem óleo / cozido leve',
    botanicalPalette: { bg: '#E6EFEA', fg: '#16452B', accent: '#15803D' },
    summary:
      'Folha verde-escura de baixíssima caloria, riquíssima em vitamina K, ácido fólico (B9), luteína e nitrato natural.',
    calories: {
      per100g: 23,
      portionLabel: '2 colheres de sopa cozidas',
      portionGrams: 50,
      perPortion: 12,
      prepNote:
        'Valores para espinafre cozido sem óleo. Refogar com 1 fio de azeite eleva discretamente as calorias, mas melhora a absorção de betacaroteno e luteína.',
    },
    macrosPer100g: { carbs: 3.8, protein: 2.9, fat: 0.3, fiber: 2.2 },
    nutritionalBenefits: {
      overview:
        'Concentra densidade impressionante de vitaminas e carotenoides em pouquíssimas calorias.',
      highlights: [
        {
          nutrient: 'Vitamina K',
          amountPer100g: '~493 mcg',
          role: 'Essencial para coagulação sanguínea e metabolismo ósseo.',
        },
        {
          nutrient: 'Folato (Vitamina B9)',
          amountPer100g: '146 mcg',
          role: 'Fundamental para síntese de DNA, formação sanguínea e gestação saudável.',
        },
        {
          nutrient: 'Luteína e zeaxantina',
          amountPer100g: 'Carotenoides da folha',
          role: 'Protegem a retina contra danos oxidativos.',
        },
        {
          nutrient: 'Ferro vegetal e magnésio',
          amountPer100g: '3,6 mg Fe · 87 mg Mg',
          role: 'Auxiliam no metabolismo energético (ferro com absorção limitada pelos oxalatos).',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Suporte à saúde ocular e vascular',
        explanation:
          'Alto teor de luteína, folato e nitratos naturais que favorecem a saúde dos vasos e da mácula ocular.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Baixo custo calórico com alto valor nutricional',
        explanation:
          'Enriquece omeletes, arroz, massas e sopas sem adicionar calorias excessivas.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de degeneração macular relacionada à idade',
        mechanism:
          'Luteína e zeaxantina acumulam-se na mácula da retina e filtram luz azul de alta energia.',
        evidenceLevel: 'Moderado',
      },
      {
        condition: 'Regulação pressórica por nitratos dietéticos',
        mechanism:
          'Nitratos vegetais podem ser convertidos em óxido nítrico, favorecendo leve vasodilatação.',
        evidenceLevel: 'Moderado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com apenas 12 kcal em 2 colheres de sopa, acrescenta fibras, cor e volume aos pratos.',
      massa_muscular:
        'Ajuda na ingestão de folato e magnésio em refeições com ovos, frango ou carnes magras.',
      saciedade:
        'Soma fibras vegetais ao prato principal, desacelerando a refeição.',
      alimentacao_equilibrada:
        'Importante notar que, apesar da fama popular, o ferro do espinafre tem baixa absorção por causa do ácido oxálico; deve compor o prato junto a outras fontes.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Cálculos renais de oxalato de cálcio',
        details:
          'O espinafre é um dos vegetais mais ricos em ácido oxálico; pessoas com histórico de pedras nos rins por oxalato devem moderar o consumo e preferir cozido descartando a água.',
        severity: 'Restrição',
      },
      {
        topic: 'Pacientes em uso de varfarina',
        details:
          'Por conter muita vitamina K, exige regularidade de consumo e orientação médica.',
        severity: 'Restrição',
      },
    ],
    consumptionTips: {
      preparation:
        'Escalde rapidamente ou refogue em fogo baixo; descartar a água do cozimento reduz significativamente o excesso de oxalatos.',
      combinations: [
        'Em omeletes com ovos e tomate.',
        'Refogado com alho e fio de azeite para aumentar absorção da luteína.',
        'Com gotas de limão ou fonte de vitamina C.',
      ],
      dailyInclusion:
        'Varie ao longo da semana com outras folhas como couve, rúcula e agrião.',
    },
    sources: [
      { name: 'USDA FoodData Central / TBCA', detail: 'Espinafre cozido sem sal (23 kcal/100 g; folato, vitamina K).' },
      { name: 'National Kidney Foundation', detail: 'Orientação sobre teor de oxalato em espinafre.' },
    ],
  },
  {
    id: 'cenoura',
    name: 'Cenoura',
    aliases: ['cenoura', 'cenouras'],
    category: 'Hortaliças',
    preparationState: 'Crua, ralada ou em palitos',
    botanicalPalette: { bg: '#FAF0E6', fg: '#853B12', accent: '#EA580C' },
    summary:
      'Raiz alaranjada crocante, uma das fontes mais concentradas de betacaroteno (pró-vitamina A) e fibras.',
    calories: {
      per100g: 34,
      portionLabel: '1 unidade média',
      portionGrams: 100,
      perPortion: 34,
      prepNote:
        'Valores para cenoura crua. O cozimento leve com uma pequena quantidade de gordura boa (como azeite) rompe paredes celulares e aumenta a biodisponibilidade do betacaroteno.',
    },
    macrosPer100g: { carbs: 7.7, protein: 1.3, fat: 0.2, fiber: 3.2 },
    nutritionalBenefits: {
      overview:
        'Entrega alto aporte de carotenoides, potássio e fibras com apenas 34 kcal em 100 g.',
      highlights: [
        {
          nutrient: 'Betacaroteno (pró-vitamina A)',
          amountPer100g: '~8.285 mcg',
          role: 'Convertido conforme a demanda em vitamina A, essencial para visão noturna, mucosas e imunidade.',
        },
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '3,2 g',
          role: 'Contribuem para a saciedade e bom funcionamento intestinal.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '315 mg',
          role: 'Atua no equilíbrio hídrico e cardiovascular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Saúde da visão e mucosas',
        explanation:
          'A pró-vitamina A participa diretamente da função da retina e da proteção da pele e mucosas respiratórias e digestivas.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Saúde intestinal e mastigação',
        explanation:
          'Crua em palitos ou ralada exige mastigação ativa e entrega boas fibras.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de hipovitaminose A',
        mechanism:
          'O consumo regular de hortaliças alaranjadas previne deficiência de vitamina A e seus impactos na visão e imunidade.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Palitos de cenoura crua funcionam como lanche crocante de apenas 34 kcal por unidade média.',
      massa_muscular:
        'Soma micronutrientes e fibras às refeições principais com impacto calórico irrelevante.',
      saciedade:
        'Textura firme e 3,2 g de fibras auxiliam no controle do apetite antes do prato principal.',
      alimentacao_equilibrada:
        'Versátil em saladas cruas, refogados, sopas e arroz.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Carotenemia benigna por excesso extremo',
        details:
          'O consumo muito exagerado e diário (especialmente em sucos concentrados) pode causar coloração amarelada inofensiva nas palmas e solas, reversível ao moderar.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Alterne entre crua ralada (para preservar textura e vitamina C) e cozida rapidamente com fio de azeite (para maximizar a absorção de betacaroteno).',
      combinations: [
        'Ralada na salada com azeite extra virgem e limão.',
        'Em palitos crus com homus de grão-de-bico ou pasta de ricota.',
        'Cozida em cubos no arroz ou em sopas de legumes.',
      ],
      dailyInclusion:
        'Meia a 1 cenoura ao dia já contribui fortemente para a ingestão de carotenoides.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Cenoura crua (34 kcal/100 g; 3,2 g fibras; 315 mg potássio).' },
      { name: 'USDA FoodData Central', detail: 'Concentração de betacaroteno.' },
    ],
  },
  {
    id: 'tomate',
    name: 'Tomate',
    aliases: ['tomate', 'tomates', 'tomate cereja', 'molho de tomate'],
    category: 'Hortaliças',
    preparationState: 'Cru, inteiro com sementes',
    botanicalPalette: { bg: '#F7EAE8', fg: '#7F1D1D', accent: '#DC2626' },
    summary:
      'Fruto botânico consumido como hortaliça, hidratante, baixíssimo em calorias e principal fonte alimentar de licopeno.',
    calories: {
      per100g: 15,
      portionLabel: '1 unidade média',
      portionGrams: 100,
      perPortion: 15,
      prepNote:
        'Valores para o tomate cru. Quando cozido para molho caseiro com um fio de azeite, a perda de água concentra calorias (~35–45 kcal/100 g), mas multiplica a absorção de licopeno.',
    },
    macrosPer100g: { carbs: 3.1, protein: 1.1, fat: 0.2, fiber: 1.2 },
    nutritionalBenefits: {
      overview:
        'Com cerca de 95% de água, fornece vitamina C, potássio e o carotenoide licopeno em apenas 15 kcal por unidade média.',
      highlights: [
        {
          nutrient: 'Licopeno',
          amountPer100g: '~2.570 mcg (cru) · maior em molho cozido',
          role: 'Potente antioxidante carotenoide associado à proteção celular e vascular.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '21,2 mg',
          role: 'Atua na proteção celular e auxilia a absorção de ferro vegetal.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '222 mg',
          role: 'Contribui para equilíbrio hidroeletrolítico.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Defesa antioxidante',
        explanation:
          'Licopeno e vitamina C atuam de modo complementar contra radicais livres.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Hidratação e baixíssima densidade energética',
        explanation:
          'Permite ampliar saladas e sanduíches com refrescância e quase zero calorias.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Saúde cardiovascular e saúde prostática',
        mechanism:
          'Estudos observacionais associam consumo frequente de tomate e derivados caseiros ricos em licopeno a menor risco cardiovascular e possível efeito protetor prostático.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Evidências clínicas diretas para prevenção oncológica ainda são inconclusivas; nunca substitui rastreamento ou tratamento médico.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Praticamente livre de restrição calórica em preparações naturais (15 kcal por unidade).',
      massa_muscular:
        'Molhos caseiros de tomate deixam refeições proteicas mais saborosas sem usar cremes calóricos.',
      saciedade:
        'Soma volume líquido e fibras às saladas que antecedem o prato quente.',
      alimentacao_equilibrada:
        'Base indispensável para saladas, vinagretes e molhos caseiros sem aditivos.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Refluxo gastroesofágico e gastrite',
        details:
          'A acidez do tomate (especialmente em molhos concentrados) pode irritar mucosas sensíveis em crises de refluxo.',
        severity: 'Atenção',
      },
      {
        topic: 'Molhos prontos industrializados',
        details:
          'Podem conter excesso de sódio, açúcar adicionado e espessantes; dê preferência ao molho caseiro.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Alterne entre tomate cru em saladas (mais vitamina C) e molho caseiro cozido com fio de azeite (máxima absorção de licopeno).',
      combinations: [
        'Com azeite extra virgem e manjericão (a gordura boa aumenta a absorção do licopeno).',
        'Com feijão e folhas verdes para somar vitamina C.',
        'Recheado ou assado com ervas.',
      ],
      dailyInclusion:
        'Presente diariamente em saladas, sanduíches naturais ou molhos caseiros.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Tomate cru com sementes (15 kcal/100 g; 21,2 mg vitamina C).' },
      { name: 'USDA FoodData Central', detail: 'Teores de licopeno cru vs. cozido.' },
    ],
  },
  {
    id: 'salmao',
    name: 'Salmão grelhado',
    aliases: ['salmao', 'salmão', 'peixe salmao'],
    category: 'Proteínas',
    preparationState: 'Grelhado sem pele e sem adição de óleo',
    botanicalPalette: { bg: '#F7ECE8', fg: '#7C2D12', accent: '#C2410C' },
    summary:
      'Peixe de água fria destacado pelo alto teor de ácidos graxos ômega-3 (EPA e DHA), proteínas completas, vitamina D e selênio.',
    calories: {
      per100g: 243,
      portionLabel: '1 posta média grelhada',
      portionGrams: 120,
      perPortion: 292,
      prepNote:
        'Valores para o salmão grelhado sem óleo. Versões cruas possuem cerca de 170–208 kcal/100 g por conterem mais água; o preparo grelhado concentra proteínas e gorduras.',
    },
    macrosPer100g: { carbs: 0.0, protein: 26.1, fat: 14.5, fiber: 0.0 },
    nutritionalBenefits: {
      overview:
        'Une proteína animal de excelente digestibilidade a gorduras poli-insaturadas marinhas raras na dieta cotidiana.',
      highlights: [
        {
          nutrient: 'Ômega-3 (EPA e DHA)',
          amountPer100g: '~1,8 g a 2,2 g',
          role: 'Modula processos inflamatórios, integra membranas neurais e protege a saúde cardiovascular.',
        },
        {
          nutrient: 'Proteínas completas',
          amountPer100g: '26,1 g',
          role: 'Fornece aminoácidos essenciais para tecido muscular e imunidade.',
        },
        {
          nutrient: 'Vitamina D e B12',
          amountPer100g: '~11 mcg Vit D · 3,2 mcg B12',
          role: 'Rara fonte alimentar natural de vitamina D, essencial para ossos e imunidade.',
        },
        {
          nutrient: 'Astaxantina e selênio',
          amountPer100g: '41 mcg Se',
          role: 'Carotenoide rosado e mineral com forte papel antioxidante.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Proteção cardiovascular e controle inflamatório',
        explanation:
          'EPA e DHA auxiliam na redução de triglicerídeos e favorecem o equilíbrio inflamatório sistêmico.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Saúde cerebral e cognitiva',
        explanation:
          'O DHA é componente estrutural importante do cérebro e da retina.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Hipertrigliceridemia e risco cardiovascular',
        mechanism:
          'O consumo de peixes gordurosos pelo menos 2 vezes por semana é recomendado por diretrizes cardiológicas para redução de risco cardiovascular e triglicerídeos.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Embora tenha maior densidade calórica que peixes brancos, sua proteína + gordura boa gera altíssima saciedade.',
      massa_muscular:
        'Entrega 31 g de proteína em uma posta de 120 g, além de ômega-3 que pode apoiar a recuperação muscular.',
      saciedade:
        'Almoços ou jantares com salmão mantêm saciedade prolongada.',
      alimentacao_equilibrada:
        'Excelente para alternar com frango e ovos, podendo também ser substituído por sardinha ou cavalinha (fontes nacionais acessíveis de ômega-3).',
    },
    restrictionsAndCautions: [
      {
        topic: 'Alergia a peixes',
        details:
          'Contraindicado para pessoas com alergia diagnosticada a pescados.',
        severity: 'Alergênico',
      },
      {
        topic: 'Consumo cru (sashimi) em grupos vulneráveis',
        details:
          'Gestantes, idosos e imunossuprimidos devem optar apenas pela versão bem cozida ou grelhada por segurança microbiológica.',
        severity: 'Restrição',
      },
    ],
    consumptionTips: {
      preparation:
        'Grelhe ou asse em papel-manteiga com limão, endro ou alecrim sem adicionar excesso de óleo, pois o peixe já possui gordura própria.',
      combinations: [
        'Com brócolis no vapor e batata-doce ou arroz integral.',
        'Regado com gotas de limão siciliano e salada de folhas.',
      ],
      dailyInclusion:
        'Busque incluir peixes ricos em ômega-3 (salmão, sardinha ou atum fresco) cerca de 2 vezes por semana.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Salmão sem pele grelhado (243 kcal/100 g; 26,1 g proteína; 14,5 g lipídios).' },
      { name: 'AHA / Sociedade Brasileira de Cardiologia', detail: 'Diretrizes de consumo semanal de peixes ricos em EPA/DHA.' },
    ],
  },
  {
    id: 'azeite-oliva',
    name: 'Azeite de oliva extra virgem',
    aliases: ['azeite', 'azeite de oliva', 'azeite extra virgem'],
    category: 'Gorduras Boas e Sementes',
    preparationState: 'Cru, prensado a frio (finalização de pratos)',
    botanicalPalette: { bg: '#EFF1E4', fg: '#4B5320', accent: '#65A30D' },
    summary:
      'Gordura líquida de referência da dieta mediterrânea, rica em ácido oleico (ômega-9), vitamina E e polifenóis anti-inflamatórios.',
    calories: {
      per100g: 884,
      portionLabel: '1 colher de sopa',
      portionGrams: 10,
      perPortion: 88,
      prepNote:
        'Por ser 100% gordura, possui alta densidade calórica (88 kcal por colher de sopa). Usar cru na finalização preserva ao máximo polifenóis termosensíveis como o oleocantal.',
    },
    macrosPer100g: { carbs: 0.0, protein: 0.0, fat: 100.0, fiber: 0.0 },
    nutritionalBenefits: {
      overview:
        'Composto majoritariamente por gordura monoinsaturada (ácido oleico ~73%) e antioxidantes fenólicos exclusivos da azeitona prensada a frio.',
      highlights: [
        {
          nutrient: 'Ácido oleico (monoinsaturado)',
          amountPer100g: '~73 g',
          role: 'Auxilia na manutenção de colesterol saudável e estabilidade oxidativa.',
        },
        {
          nutrient: 'Polifenóis (oleocantal, hidroxitirosol)',
          amountPer100g: 'Maiores na versão extra virgem fresca',
          role: 'Compostos antioxidantes associados à proteção vascular.',
        },
        {
          nutrient: 'Vitamina E e vitamina K',
          amountPer100g: '14,3 mg Vit E · 60 mcg Vit K',
          role: 'Protegem lipídios contra oxidação.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Proteção cardiovascular comprovada',
        explanation:
          'Padrões alimentares com azeite extra virgem como gordura principal mostram redução consistente de eventos cardiovasculares em grandes ensaios clínicos (como PREDIMED).',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Veículo para vitaminas de vegetais',
        explanation:
          'Um fio de azeite na salada aumenta a absorção das vitaminas A, D, E, K e carotenoides das hortaliças.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Doenças cardiovasculares e hipertensão',
        mechanism:
          'Melhora o perfil lipídico (relação LDL/HDL) e reduz estresse oxidativo endotelial quando substitui manteiga, banha ou margarinas.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Apesar de calórico, pequenas quantidades medidas (1 colher de chá a 1 de sopa por refeição) dão sabor e saciedade sem prejudicar o déficit calórico.',
      massa_muscular:
        'Ajuda a completar metas calóricas com gorduras anti-inflamatórias saudáveis.',
      saciedade:
        'Retarda levemente o esvaziamento gástrico da refeição.',
      alimentacao_equilibrada:
        'Principal escolha para temperar saladas e finalizar pratos quentes.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Excesso por despejo livre no prato',
        details:
          'Despejar diretamente do frasco sem medir pode adicionar 200–300 kcal extras inadvertidamente a uma salada.',
        severity: 'Atenção',
      },
      {
        topic: 'Armazenamento inadequado',
        details:
          'Luz, calor e oxigênio oxidam polifenóis; prefira embalagens de vidro escuro guardadas longe do fogão.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Prefira na versão extra virgem (acidez máxima até 0,8%) para temperar saladas e finalizar pratos já prontos. Evite superaquecer até sair fumaça.',
      combinations: [
        'Com tomate, folhas escuras e cenoura ralada.',
        'Regando peixes assados, legumes no vapor ou feijão.',
      ],
      dailyInclusion:
        'Utilize 1 colher de sopa medida nas refeições principais, substituindo molhos prontos cremosos.',
    },
    sources: [
      { name: 'TACO — UNICAMP / USDA', detail: 'Azeite de oliva (884 kcal/100 g; ~73% monoinsaturados).' },
      { name: 'Estudo PREDIMED / SBC', detail: 'Evidências clínicas sobre azeite extra virgem e saúde cardiovascular.' },
    ],
  },
  {
    id: 'castanha-do-para',
    name: 'Castanha-do-pará (Castanha-do-Brasil)',
    aliases: ['castanha do para', 'castanha-do-para', 'castanha do brasil', 'castanha-do-pará', 'castanhas'],
    category: 'Gorduras Boas e Sementes',
    preparationState: 'Crua, sem casca',
    botanicalPalette: { bg: '#F2ECE4', fg: '#573B23', accent: '#92400E' },
    summary:
      'Oleaginosa amazônica famosa por ser a maior fonte alimentar conhecida de selênio, além de gorduras boas, magnésio e vitamina E.',
    calories: {
      per100g: 643,
      portionLabel: '2 unidades médias',
      portionGrams: 8,
      perPortion: 51,
      prepNote:
        'Por ser uma semente oleaginosa seca e rica em gorduras, a densidade calórica por 100 g é alta, mas a porção habitual de 1 a 2 unidades ao dia soma apenas ~26 a 51 kcal.',
    },
    macrosPer100g: { carbs: 15.1, protein: 14.5, fat: 63.5, fiber: 7.9 },
    nutritionalBenefits: {
      overview:
        'Uma única castanha costuma suprir integralmente a recomendação diária de selênio de um adulto.',
      highlights: [
        {
          nutrient: 'Selênio',
          amountPer100g: '~1.917 mcg (~75–95 mcg por unidade)',
          role: 'Mineral essencial para enzimas antioxidantes (glutationa peroxidase) e funcionamento da tireoide.',
        },
        {
          nutrient: 'Gorduras insaturadas',
          amountPer100g: '63,5 g lipídios totais',
          role: 'Contribuem para saúde cardiovascular e saciedade.',
        },
        {
          nutrient: 'Magnésio e zinco',
          amountPer100g: '365 mg Mg · 4,2 mg Zn',
          role: 'Importantes para metabolismo celular e imunidade.',
        },
        {
          nutrient: 'Vitamina E',
          amountPer100g: '5,7 mg',
          role: 'Antioxidante lipossolúvel.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Suporte antioxidante e função tireoidiana',
        explanation:
          'O selênio participa da conversão periférica dos hormônios tireoidianos e da defesa antioxidante celular.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Controle lipídico em pequenas porções',
        explanation:
          'Ensaios pequenos com castanha-do-pará mostram melhora de marcadores antioxidantes e HDL/LDL.',
        evidenceLevel: 'Moderado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de deficiência de selênio',
        mechanism:
          '1 a 2 castanhas por dia corrigem rapidamente baixos níveis séricos de selênio sem necessidade de suplementos.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Porção controlada de 2 unidades (~51 kcal) ajuda a controlar a fome entre refeições com mínima carga glicêmica.',
      massa_muscular:
        'Fornece micronutrientes recuperadores e energia limpa.',
      saciedade:
        'Combinada a uma fruta (maçã ou banana), evita picos de fome logo após o lanche.',
      alimentacao_equilibrada:
        'Prática e altamente nutritiva em pequenas doses diárias.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Risco de toxicidade por excesso de selênio (selenose)',
        details:
          'Não consuma punhados grandes diariamente! O limite máximo tolerável para adultos é de 400 mcg/dia — mais de 4 ou 5 unidades diárias por longo período pode levar a excesso de selênio (queda de cabelo, unhas frágeis).',
        severity: 'Restrição',
      },
      {
        topic: 'Alergia a oleaginosas',
        details:
          'Pode desencadear reações alérgicas graves em pessoas alérgicas a castanhas e nozes.',
        severity: 'Alergênico',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma in natura, sem sal adicionado, armazenando em pote fechado e fresco para não rançar.',
      combinations: [
        '2 unidades junto com uma maçã ou pera no lanche da tarde.',
        'Picada sobre iogurte natural ou salada.',
      ],
      dailyInclusion:
        'Mantenha a dose educativa segura de 1 a 2 unidades por dia.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Castanha-do-brasil crua (643 kcal/100 g; 14,5 g proteína; 7,9 g fibras).' },
      { name: 'NIH Office of Dietary Supplements', detail: 'Teores de selênio e limite máximo tolerável (400 mcg/dia).' },
    ],
  },
  {
    id: 'chia',
    name: 'Semente de chia',
    aliases: ['chia', 'semente de chia', 'sementes de chia'],
    category: 'Gorduras Boas e Sementes',
    preparationState: 'Semente seca inteira (ideal consumir hidratada)',
    botanicalPalette: { bg: '#EAECEB', fg: '#2C3531', accent: '#1E6B45' },
    summary:
      'Pequena semente altamente rica em fibras solúveis formadoras de gel, ômega-3 vegetal (ALA), cálcio e proteína.',
    calories: {
      per100g: 486,
      portionLabel: '1 colher de sopa',
      portionGrams: 15,
      perPortion: 73,
      prepNote:
        'Valores da semente seca. Hidratada em água, leite ou iogurte ela absorve até 10x seu peso em líquido sem alterar as calorias originais da semente.',
    },
    macrosPer100g: { carbs: 42.1, protein: 16.5, fat: 30.7, fiber: 34.4 },
    nutritionalBenefits: {
      overview:
        'Quase todo o carboidrato da chia é composto por fibras alimentares, acompanhado de boa concentração de cálcio, magnésio e ácido alfa-linolênico (ALA).',
      highlights: [
        {
          nutrient: 'Fibras formadoras de mucilagem',
          amountPer100g: '34,4 g (~5,2 g por colher de sopa)',
          role: 'Formam um gel no trato digestivo que prolonga a saciedade e suaviza a absorção de açúcares.',
        },
        {
          nutrient: 'Ômega-3 vegetal (ALA)',
          amountPer100g: '~17,8 g',
          role: 'Ácido graxo essencial vegetal com papel anti-inflamatório (conversão parcial para EPA/DHA).',
        },
        {
          nutrient: 'Cálcio e magnésio',
          amountPer100g: '631 mg Ca · 335 mg Mg',
          role: 'Apoiam a saúde óssea e função muscular.',
        },
        {
          nutrient: 'Proteína vegetal',
          amountPer100g: '16,5 g',
          role: 'Complementa preparações matinais e veganas.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Regulação intestinal e glicêmica',
        explanation:
          'O gel de fibras solúveis auxilia na formação fecal e atenua picos de glicose quando misturado a frutas ou carboidratos.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Fonte vegetal de cálcio',
        explanation:
          'Útil especialmente para pessoas com baixa ingestão de laticínios.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Constipação e controle glicêmico',
        mechanism:
          'Aumento do aporte de fibras solúveis e insolúveis melhora o ritmo intestinal quando acompanhado de água suficiente.',
        evidenceLevel: 'Moderado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Expande no estômago quando hidratada, promovendo saciedade com ~73 kcal por colher de sopa.',
      massa_muscular:
        'Adiciona fibras e minerais a shakes e iogurtes proteicos.',
      saciedade:
        'Uma das campeãs em saciedade para café da manhã e lanches.',
      alimentacao_equilibrada:
        'Fácil de incorporar em líquidos, frutas, iogurtes e saladas.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Nunca ingerir seca às colheradas sem líquido',
        details:
          'Por absorver água rapidamente e inchar, ingerir chia seca pura pode causar risco de engasgo ou obstrução esofágica em pessoas com disfagia. Sempre hidrate ou misture em alimentos úmidos e beba água.',
        severity: 'Restrição',
      },
    ],
    consumptionTips: {
      preparation:
        'Deixe hidratar por 15 a 30 minutos em iogurte, leite, bebida vegetal ou água com frutas antes de consumir ("pudim de chia").',
      combinations: [
        'Hidratada com iogurte natural, morangos ou banana.',
        'Polvilhada sobre mamão amassado ou mingau de aveia.',
      ],
      dailyInclusion:
        '1 colher de sopa ao dia já oferece cerca de 5 g de fibras.',
    },
    sources: [
      { name: 'USDA FoodData Central', detail: 'Semente de chia seca (486 kcal/100 g; 34,4 g fibras; 16,5 g proteína).' },
      { name: 'TBCA — USP', detail: 'Referência complementar de sementes oleaginosas.' },
    ],
  },
  {
    id: 'iogurte-natural',
    name: 'Iogurte natural integral',
    aliases: ['iogurte', 'iogurte natural', 'iogurte desnatado', 'coalhada'],
    category: 'Laticínios',
    preparationState: 'Integral, sem açúcar e sem aromatizantes (2 ingredientes)',
    botanicalPalette: { bg: '#EFF1EF', fg: '#304037', accent: '#1E6B45' },
    summary:
      'Alimento fermentado rico em proteínas lácteas, cálcio altamente biodisponível, vitamina B12 e bactérias láticas benéficas.',
    calories: {
      per100g: 61,
      portionLabel: '1 pote individual',
      portionGrams: 170,
      perPortion: 104,
      prepNote:
        'Valores para iogurte natural integral sem açúcar (apenas leite e fermento lácteo). Iogurtes saborizados, com calda ou "tipo grego" adoçado podem dobrar as calorias por adição de açúcar.',
    },
    macrosPer100g: { carbs: 4.7, protein: 3.5, fat: 3.3, fiber: 0.0 },
    nutritionalBenefits: {
      overview:
        'Combina proteínas de alto valor biológico (caseína e soro do leite) com cálcio de ótima absorção e microrganismos da fermentação.',
      highlights: [
        {
          nutrient: 'Cálcio biodisponível',
          amountPer100g: '143 mg (~243 mg por pote)',
          role: 'Fundamental para mineralização óssea e contração muscular.',
        },
        {
          nutrient: 'Proteínas lácteas completas',
          amountPer100g: '3,5 g (~6 g por pote)',
          role: 'Oferecem aminoácidos essenciais de absorção gradual.',
        },
        {
          nutrient: 'Culturas vivas (fermentos)',
          amountPer100g: 'Lactobacillus e Streptococcus',
          role: 'A fermentação reduz parte da lactose e contribui para o ecossistema intestinal.',
        },
        {
          nutrient: 'Vitamina B12 e fósforo',
          amountPer100g: '0,4 mcg B12 · 95 mg P',
          role: 'Apoiam função neurológica e estrutura óssea.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Saúde óssea ao longo da vida',
        explanation:
          'Entrega cálcio, fósforo e proteínas que atuam em conjunto na manutenção da densidade mineral óssea.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Melhor tolerância digestiva que o leite comum',
        explanation:
          'As bactérias do fermento degradam parte da lactose durante a produção, tornando-o muitas vezes mais bem tolerado em intolerâncias leves.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de osteopenia e osteoporose',
        mechanism:
          'A ingestão regular de cálcio biodisponível associado a proteínas ajuda a atingir a meta mineral diária para preservação óssea.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Prevenção de diabetes tipo 2',
        mechanism:
          'Estudos observacionais apontam associação inversa entre consumo de iogurte sem açúcar adicionado e risco de diabetes tipo 2.',
        evidenceLevel: 'Moderado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com ~104 kcal por pote de 170 g e zero açúcar adicionado, substitui sobremesas e lanches ultraprocessados.',
      massa_muscular:
        'Ótima base proteica para combinar com frutas, aveia ou proteína em pó.',
      saciedade:
        'A combinação de caseína (digestão mais lenta) com gordura láctea natural traz saciedade estável.',
      alimentacao_equilibrada:
        'Serve tanto para preparações doces (com frutas) quanto salgadas (molho de salada com limão e ervas).',
    },
    restrictionsAndCautions: [
      {
        topic: 'Alergia à proteína do leite de vaca (APLV)',
        details:
          'Totalmente contraindicado para pessoas com APLV.',
        severity: 'Alergênico',
      },
      {
        topic: 'Intolerância severa à lactose',
        details:
          'Embora tenha menos lactose que o leite, pessoas muito sensíveis devem optar por versões zero lactose ou vegetais fortificadas com cálcio.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Leia a lista de ingredientes no rótulo: o ideal é conter apenas leite (ou leite reconstituído) e fermento lácteo.',
      combinations: [
        'Com morango, banana ou maçã picada e aveia.',
        'Como molho leve para saladas com hortelã, limão, alho e azeite.',
      ],
      dailyInclusion:
        '1 pote no café da manhã ou lanche da tarde com frutas e sementes.',
    },
    sources: [
      { name: 'TBCA — USP / USDA', detail: 'Iogurte natural integral sem açúcar (61 kcal/100 g; 143 mg cálcio).' },
      { name: 'Guia Alimentar (MS)', detail: 'Distinção entre iogurte natural e bebidas lácteas açucaradas.' },
    ],
  },
  {
    id: 'lentilha',
    name: 'Lentilha',
    aliases: ['lentilha', 'lentilhas'],
    category: 'Leguminosas',
    preparationState: 'Cozida em água, sem sal e sem óleo',
    botanicalPalette: { bg: '#EFEBE4', fg: '#57452C', accent: '#92400E' },
    summary:
      'Leguminosa de cozimento rápido, rica em proteínas vegetais, fibras prebióticas, ferro e ácido fólico.',
    calories: {
      per100g: 93,
      portionLabel: '1 concha média',
      portionGrams: 120,
      perPortion: 112,
      prepNote:
        'Valores para lentilha cozida simples (TACO). Adições de calabresa, bacon ou grande quantidade de óleo elevam o valor calórico e as gorduras saturadas.',
    },
    macrosPer100g: { carbs: 16.3, protein: 6.3, fat: 0.5, fiber: 7.9 },
    nutritionalBenefits: {
      overview:
        'Apresenta ótima concentração de proteínas e fibras por caloria, sendo excelente alternativa ou complemento ao feijão.',
      highlights: [
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '7,9 g',
          role: 'Regulam trânsito intestinal e atenuam picos glicêmicos.',
        },
        {
          nutrient: 'Proteína vegetal',
          amountPer100g: '6,3 g',
          role: 'Base proteica fundamental em refeições vegetarianas e variadas.',
        },
        {
          nutrient: 'Folato (B9) e ferro',
          amountPer100g: '181 mcg B9 · 1,5 mg Fe',
          role: 'Apoiam formação celular e transporte de oxigênio.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Estabilidade glicêmica sustentada',
        explanation:
          'Possui índice glicêmico baixo, liberando energia de modo uniforme após a refeição.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Suporte cardiovascular e intestinal',
        explanation:
          'Rica em polifenóis e fibras solúveis que auxiliam no controle de lipídios sanguíneos.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Diabetes tipo 2 e dislipidemias',
        mechanism:
          'Substituir parte dos carboidratos refinados por lentilhas reduz a excursão glicêmica pós-prandial e ajuda no controle do LDL.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Uma concha média (112 kcal) oferece quase 9,5 g de fibras, mantendo saciedade longa.',
      massa_muscular:
        'Combinada ao arroz integral ou quinoa, entrega bom espectro de aminoácidos essenciais.',
      saciedade:
        'Excelente retenção de saciedade durante a tarde.',
      alimentacao_equilibrada:
        'Não exige panela de pressão e cozinha rapidamente após breve remolho.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Desconforto abdominal (FODMAPs)',
        details:
          'Como outras leguminosas, contém galacto-oligossacarídeos; deixar de molho por 6–8 h e descartar a água reduz bastante a formação de gases.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Deixe de molho por algumas horas, descarte a água e cozinhe por 15–20 minutos com louro, alho e cebola.',
      combinations: [
        'Em saladas frias com tomate, cebola roxa, salsinha e limão (vitamina C melhora absorção do ferro).',
        'Com arroz e vegetais no lugar do feijão tradicional.',
      ],
      dailyInclusion:
        'Alterne com feijão e grão-de-bico durante a semana para ampliar variedade nutricional.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Lentilha cozida (93 kcal/100 g; 6,3 g proteína; 7,9 g fibras).' },
      { name: 'USDA FoodData Central', detail: 'Teor de folato.' },
    ],
  },
  {
    id: 'grao-de-bico',
    name: 'Grão-de-bico',
    aliases: ['grao de bico', 'grão-de-bico', 'grão de bico', 'homus'],
    category: 'Leguminosas',
    preparationState: 'Cozido em água sem sal',
    botanicalPalette: { bg: '#F5EFE4', fg: '#684B1D', accent: '#B45309' },
    summary:
      'Leguminosa saborosa e versátil, fonte de proteínas vegetais, fibras, folato, magnésio e triptofano.',
    calories: {
      per100g: 164,
      portionLabel: '4 colheres de sopa',
      portionGrams: 100,
      perPortion: 164,
      prepNote:
        'Valores para grão-de-bico cozido drenado (sem caldo). Preparações como homus (com tahine e azeite) ou versão assada crocante concentram mais calorias por porção.',
    },
    macrosPer100g: { carbs: 27.4, protein: 8.9, fat: 2.6, fiber: 7.6 },
    nutritionalBenefits: {
      overview:
        'Mais concentrado em proteína e energia do que o feijão com caldo, é excelente base estrutural de pratos e pastas.',
      highlights: [
        {
          nutrient: 'Proteína vegetal',
          amountPer100g: '8,9 g',
          role: 'Contribui para síntese tecidual e saciedade.',
        },
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '7,6 g',
          role: 'Apoiam controle glicêmico e microbiota.',
        },
        {
          nutrient: 'Folato, ferro e manganês',
          amountPer100g: '172 mcg B9 · 2,9 mg Fe',
          role: 'Essenciais para metabolismo energético e formação sanguínea.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Saciedade prolongada e controle metabólico',
        explanation:
          'A matriz densa de fibras + amido + proteína produz digestão lenta e resposta glicêmica equilibrada.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Manejo do perfil lipídico e glicemia',
        mechanism:
          'O consumo regular de grão-de-bico integra estratégias alimentares eficazes para redução discreta do LDL e estabilidade glicêmica.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Mesmo com 164 kcal em 100 g cozidos, substitui carnes gordas ou pães em pastas (homus) com altíssima saciedade.',
      massa_muscular:
        'Excelente suporte proteico-energético, especialmente em dietas vegetarianas e veganas.',
      saciedade:
        'Mantém energia estável e reduz fome entre as refeições.',
      alimentacao_equilibrada:
        'Vai bem em saladas, ensopados, assado como snack ou batido como homus.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Fermentação intestinal',
        details:
          'Exige remolho de 12 horas com troca de água para reduzir oligossacarídeos fermentáveis.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Deixe de molho por 12 horas, descarte a água e cozinhe em pressão por 15–20 minutos.',
      combinations: [
        'Batido com limão, alho e fio de azeite para fazer homus caseiro.',
        'Em saladas com tomate, pepino, salsinha e azeite.',
      ],
      dailyInclusion:
        'Use de 3 a 4 colheres de sopa nas saladas ou no lugar do feijão algumas vezes na semana.',
    },
    sources: [
      { name: 'USDA FoodData Central / TBCA', detail: 'Grão-de-bico cozido sem sal (164 kcal/100 g; 8,9 g proteína; 7,6 g fibras).' },
    ],
  },
  {
    id: 'mandioca',
    name: 'Mandioca (Aipim / Macaxeira)',
    aliases: ['mandioca', 'aipim', 'macaxeira'],
    category: 'Cereais e Tubérculos',
    preparationState: 'Cozida em água, sem sal e sem manteiga',
    botanicalPalette: { bg: '#F4F1EB', fg: '#574B3A', accent: '#A16207' },
    summary:
      'Raiz brasileira tradicional, naturalmente sem glúten, fonte de energia rápida a moderada, vitamina C e potássio.',
    calories: {
      per100g: 125,
      portionLabel: '1 pedaço médio cozido',
      portionGrams: 100,
      perPortion: 125,
      prepNote:
        'Valores da TACO para mandioca cozida apenas em água. A mandioca frita por imersão chega a 300 kcal/100 g devido à absorção de óleo.',
    },
    macrosPer100g: { carbs: 30.1, protein: 0.6, fat: 0.3, fiber: 1.6 },
    nutritionalBenefits: {
      overview:
        'Fornece energia limpa de fácil digestão e é naturalmente isenta de glúten.',
      highlights: [
        {
          nutrient: 'Carboidratos de digestão acessível',
          amountPer100g: '30,1 g',
          role: 'Reposição energética eficiente para atividades diárias e exercícios.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '11,1 mg (mesmo após cozida)',
          role: 'Auxilia na imunidade e proteção celular.',
        },
        {
          nutrient: 'Potássio e cálcio',
          amountPer100g: '100 mg K · 19 mg Ca',
          role: 'Contribuem para equilíbrio eletrolítico.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Alternativa energética sem glúten',
        explanation:
          'Opção natural, regional e não processada para quem tem doença celíaca ou sensibilidade ao glúten.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Doença celíaca',
        mechanism:
          'Por ser naturalmente livre de glúten, integra com segurança a base energética de pessoas celíacas.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Cozida (125 kcal/100 g), encaixa-se bem em porções moderadas substituindo pães e massas; evite a versão frita.',
      massa_muscular:
        'Excelente carboidrato pré e pós-treino quando combinado a carne magra, frango ou ovos.',
      saciedade:
        'Quando acompanhada de fibras (salada) e proteína, sustenta bem a energia.',
      alimentacao_equilibrada:
        'Alimento cultural brasileiro valorizado pelo Guia Alimentar.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Nunca consumir crua (mandioca brava vs. mansa)',
        details:
          'Mesmo a mandioca mansa deve ser consumida bem cozida; variedades bravas contêm glicosídeos cianogênicos tóxicos se não processadas adequadamente.',
        severity: 'Restrição',
      },
      {
        topic: 'Carga glicêmica em porções grandes',
        details:
          'Pessoas com diabetes devem moderar a porção e sempre associar a proteínas e verduras.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Cozinhe em água até ficar macia ou asse com ervas na airfryer com mínimo de azeite em vez de fritar em óleo.',
      combinations: [
        'Cozida no café da manhã com ovo mexido.',
        'Em caldos caseiros com couve e frango desfiado.',
      ],
      dailyInclusion:
        '1 pedaço médio (100 g) no café da manhã ou acompanhando refeições principais.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Mandioca cozida (125 kcal/100 g; 30,1 g carboidratos; 1,6 g fibras).' },
    ],
  },
  {
    id: 'couve',
    name: 'Couve-manteiga',
    aliases: ['couve', 'couve manteiga', 'couve-manteiga'],
    category: 'Hortaliças',
    preparationState: 'Crua, lavada e picada fina',
    botanicalPalette: { bg: '#E6EFE6', fg: '#174A24', accent: '#15803D' },
    summary:
      'Folha verde-escura brasileiríssima, destaque para cálcio de boa absorção (baixo oxalato), vitamina C, vitamina K e fibras.',
    calories: {
      per100g: 27,
      portionLabel: '2 folhas médias picadas',
      portionGrams: 40,
      perPortion: 11,
      prepNote:
        'Valores para couve crua. Refogar com excesso de óleo ou bacon altera completamente o perfil de calorias e gorduras.',
    },
    macrosPer100g: { carbs: 4.3, protein: 2.9, fat: 0.5, fiber: 3.1 },
    nutritionalBenefits: {
      overview:
        'Diferente do espinafre, a couve possui baixo teor de oxalato, tornando seu cálcio muito mais aproveitável pelo organismo.',
      highlights: [
        {
          nutrient: 'Cálcio vegetal biodisponível',
          amountPer100g: '131 mg',
          role: 'Contribui efetivamente para a saúde óssea, especialmente em quem consome poucos laticínios.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '96,7 mg (crua)',
          role: 'Potente antioxidante que ajuda também na absorção do ferro do feijão.',
        },
        {
          nutrient: 'Vitamina K e carotenoides',
          amountPer100g: 'Luteína e betacaroteno',
          role: 'Apoiam coagulação, ossos e saúde ocular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Apoio à saúde óssea e antioxidante',
        explanation:
          'Fornece cálcio absorvível, vitamina K e vitamina C em apenas 11 kcal por porção.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de déficit de cálcio em dietas sem lácteos',
        mechanism:
          'Por ter baixo teor de oxalatos, a fração absorvida do cálcio da couve chega a superar a de diversas outras folhas verdes.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Praticamente livre de impacto calórico (11 kcal em 2 folhas), enriquece o volume das refeições.',
      massa_muscular:
        'Ajuda na ingestão de minerais e compostos antioxidantes.',
      saciedade:
        'Suas 3,1 g de fibras/100 g aumentam a mastigação quando consumida crua em saladas.',
      alimentacao_equilibrada:
        'Companheira ideal do prato de arroz com feijão.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Pacientes usando varfarina',
        details:
          'Rica em vitamina K; mantenha frequência estável e converse com o médico sobre seu consumo.',
        severity: 'Restrição',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma crua bem picadinha e temperada com limão para preservar ao máximo os 96 mg de vitamina C, ou apenas dê um susto rápido no vapor/alho sem queimar.',
      combinations: [
        'Crua fininha com arroz, feijão e gotas de limão.',
        'Em caldos leves nos últimos 2 minutos de cozimento.',
      ],
      dailyInclusion:
        '2 folhas por dia já adicionam vitamina C, cálcio e fibras ao almoço ou jantar.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Couve manteiga crua (27 kcal/100 g; 131 mg cálcio; 96,7 mg vitamina C).' },
    ],
  },
  {
    id: 'beterraba',
    name: 'Beterraba',
    aliases: ['beterraba', 'beterrabas'],
    category: 'Hortaliças',
    preparationState: 'Cozida em água, sem sal e sem casca',
    botanicalPalette: { bg: '#F4E8EE', fg: '#6B123C', accent: '#9D174D' },
    summary:
      'Raiz de cor intensa rica em betalaínas antioxidantes, folato e nitratos inorgânicos naturais estudados no desempenho físico e vascular.',
    calories: {
      per100g: 32,
      portionLabel: '3 fatias médias cozidas',
      portionGrams: 70,
      perPortion: 22,
      prepNote:
        'Valores para beterraba cozida (TACO). A versão crua tem cerca de 49 kcal/100 g por conter menos umidade após cocção em água.',
    },
    macrosPer100g: { carbs: 7.2, protein: 1.3, fat: 0.1, fiber: 1.9 },
    nutritionalBenefits: {
      overview:
        'Combina baixas calorias a pigmentos exclusivos (betalaínas) e nitratos vegetais naturais.',
      highlights: [
        {
          nutrient: 'Nitratos naturais',
          amountPer100g: 'Alta concentração vegetal',
          role: 'Convertidos no corpo em óxido nítrico, favorecendo o relaxamento dos vasos sanguíneos.',
        },
        {
          nutrient: 'Betalaínas',
          amountPer100g: 'Pigmentos roxo-avermelhados',
          role: 'Compostos com atividade antioxidante e anti-inflamatória.',
        },
        {
          nutrient: 'Folato e potássio',
          amountPer100g: '80 mcg B9 · 243 mg K',
          role: 'Apoiam formação sanguínea e controle vascular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Suporte à vasodilatação e fluxo sanguíneo',
        explanation:
          'A via nitrato–nitrito–óxido nítrico contribui para melhor eficiência vascular em repouso e durante exercícios aeróbios.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Hipertensão arterial leve (coadjuvante alimentar)',
        mechanism:
          'Ensaios clínicos demonstram redução discreta da pressão arterial após consumo regular de beterraba ou suco de beterraba rico em nitratos.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Atua apenas como apoio dentro do estilo de vida saudável e nunca substitui medicação.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com apenas 22 kcal por porção de 3 fatias, traz cor, doçura suave e fibras à salada.',
      massa_muscular:
        'Utilizada por praticantes de corrida e musculação pelo potencial de melhorar eficiência de oxigenação.',
      saciedade:
        'Fibras e textura firme auxiliam na composição de saladas completas.',
      alimentacao_equilibrada:
        'Fácil de consumir crua ralada ou cozida em cubos.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Urina ou fezes avermelhadas (betúria)',
        details:
          'É comum e benigno notar urina ou fezes rosadas após comer beterraba, devido à excreção natural do pigmento.',
        severity: 'Atenção',
      },
      {
        topic: 'Oxalatos em cálculos renais',
        details:
          'Possui teor moderado a elevado de oxalatos; quem tem histórico de cálculos renais por oxalato de cálcio deve evitar excessos.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Cozinhe inteira e com casca (retirando depois de morna) ou no vapor para perder menos pigmentos e nutrientes na água.',
      combinations: [
        'Ralada crua na salada com cenoura, limão e azeite.',
        'Cozida em cubos com folhas verdes e queijo branco.',
      ],
      dailyInclusion:
        '3 fatias ou meia unidade ralada nas saladas ao longo da semana.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Beterraba cozida (32 kcal/100 g; 243 mg potássio).' },
      { name: 'Journal of Nutrition / ACSM', detail: 'Estudos sobre nitrato dietético da beterraba e função vascular.' },
    ],
  },
  {
    id: 'melancia',
    name: 'Melancia',
    aliases: ['melancia', 'melancias'],
    category: 'Frutas',
    preparationState: 'Crua, polpa fresca sem sementes',
    botanicalPalette: { bg: '#F7EAEA', fg: '#7F1D1D', accent: '#E11D48' },
    summary:
      'Fruta altamente hidratante (~91% de água), refrescante, fonte de licopeno e do aminoácido citrulina com baixo teor calórico.',
    calories: {
      per100g: 33,
      portionLabel: '1 fatia média',
      portionGrams: 200,
      perPortion: 66,
      prepNote:
        'Valores para a fruta fresca em fatia. Mesmo tendo índice glicêmico alto isolado, sua baixa concentração de carboidratos por grama gera carga glicêmica baixa em porções habituais (1 fatia de 200 g).',
    },
    macrosPer100g: { carbs: 8.1, protein: 0.9, fat: 0.0, fiber: 0.1 },
    nutritionalBenefits: {
      overview:
        'Destaca-se pela hidratação quase pura associada a carotenoides antioxidantes e citrulina.',
      highlights: [
        {
          nutrient: 'Água (~91%)',
          amountPer100g: '90,7 g',
          role: 'Contribui significativamente para a hidratação em dias quentes.',
        },
        {
          nutrient: 'Licopeno',
          amountPer100g: '~4.530 mcg',
          role: 'Antioxidante carotenoide mais concentrado que no próprio tomate cru.',
        },
        {
          nutrient: 'L-Citrulina',
          amountPer100g: 'Aminoácido natural',
          role: 'Estudado como precursor de óxido nítrico e suporte vascular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Hidratação e recuperação pós-calor',
        explanation:
          'Fornece água, potássio e pequena quantidade de carboidrato refrescante após exposição ao calor ou exercício.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Aporte antioxidante de licopeno',
        explanation:
          'Licopeno biodisponível na melancia madura auxilia na defesa celular.',
        evidenceLevel: 'Moderado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Desempenho vascular e fadiga pós-treino (citrulina)',
        mechanism:
          'A L-citrulina participa do ciclo da ureia e produção de óxido nítrico, com estudos avaliando redução discreta de dor muscular pós-esforço.',
        evidenceLevel: 'Em estudo',
        limitationNote:
          'Benefícios ergogênicos dependem de volumes maiores de suco concentrado nos estudos, não apenas de uma fatia eventual.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Uma fatia grande de 200 g soma apenas ~66 kcal e ajuda a matar a vontade de algo doce e gelado.',
      massa_muscular:
        'Ótima para reidratação após treinos intensos no verão.',
      saciedade:
        'Como tem pouca fibra (0,1 g/100 g), o efeito de saciedade é imediato pelo volume de água, mas dura menos se comida isolada — combine com sementes se quiser prolongar.',
      alimentacao_equilibrada:
        'Sobremesa leve perfeita para os meses mais quentes.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Síndrome do Intestino Irritável (FODMAPs)',
        details:
          'Contém excesso de frutose e manitol em relação à glicose, podendo causar desconforto em pessoas muito sensíveis a FODMAPs.',
        severity: 'Atenção',
      },
      {
        topic: 'Porções muito grandes em diabetes',
        details:
          'Embora 1 fatia tenha baixa carga glicêmica, comer várias fatias de uma só vez eleva rapidamente a glicose ingerida.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma fresca e gelada em cubos ou fatias, evitando coar em suco e mantendo a porção em 1 fatia média.',
      combinations: [
        'Com queijo minas frescal e folhas de hortelã em salada de verão.',
        'Polvilhada com sementes de chia ou acompanhada de um punhado pequeno de castanhas.',
      ],
      dailyInclusion:
        '1 fatia média como sobremesa ou lanche hidratante no meio da tarde.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Melancia crua (33 kcal/100 g; 8,1 g carboidratos).' },
      { name: 'USDA FoodData Central', detail: 'Referência de licopeno e L-citrulina.' },
    ],
  },
];
