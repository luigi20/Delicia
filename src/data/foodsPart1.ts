import appleImage from '../assets/images/food_apple_fuji_1797026297917.jpg';
import avocadoImage from '../assets/images/food_avocado_hass_1797026298431.jpg';
import pearImage from '../assets/images/food_pear_williams_1797026298292.jpg';
import sweetPotatoImage from '../assets/images/food_sweet_potato_1797026299655.jpg';
import type { FoodItem } from '../types/food';

export const FOODS_PART_1: FoodItem[] = [
  {
    id: 'maca',
    name: 'Maçã (Fuji / Gala)',
    aliases: ['maca', 'maçã', 'maca fuji', 'maca gala', 'maca verde', 'macas', 'maçãs'],
    category: 'Frutas',
    preparationState: 'Crua, com casca',
    imageUrl: appleImage,
    botanicalPalette: { bg: '#F4EAE8', fg: '#7A271A', accent: '#B42318' },
    summary:
      'Fruta de baixa densidade calórica, rica em pectina (fibra solúvel) e compostos fenólicos concentrados principalmente na casca.',
    calories: {
      per100g: 56,
      portionLabel: '1 unidade média com casca',
      portionGrams: 130,
      perPortion: 73,
      prepNote:
        'Valores referentes à maçã crua com casca. Ao descascar, perde-se parte das fibras e flavonoides; versões desidratadas ou em suco concentram açúcares por porção e reduzem a saciedade.',
    },
    macrosPer100g: { carbs: 15.2, protein: 0.3, fat: 0.0, fiber: 1.3 },
    nutritionalBenefits: {
      overview:
        'A maçã combina carboidratos naturais com fibras solúveis (pectina) e antioxidantes polifenólicos como a quercetina.',
      highlights: [
        {
          nutrient: 'Pectina (fibra solúvel)',
          amountPer100g: '1,3 g (fibras totais)',
          role: 'Retarda o esvaziamento gástrico e serve de substrato para bactérias benéficas do intestino.',
        },
        {
          nutrient: 'Quercetina e procianidinas',
          amountPer100g: 'Concentradas na casca',
          role: 'Compostos bioativos com ação antioxidante que auxiliam na proteção celular contra o estresse oxidativo.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '117 mg',
          role: 'Mineral essencial para o equilíbrio hídrico e o bom funcionamento muscular e cardíaco.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '4,6 mg',
          role: 'Contribui para a síntese de colágeno e proteção antioxidante.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Saúde intestinal e microbiota',
        explanation:
          'A pectina atua como fibra prebiótica, auxiliando na formação do bolo fecal e estimulando bactérias intestinais produtoras de ácidos graxos de cadeia curta.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Modulação da resposta glicêmica pós-refeição',
        explanation:
          'O consumo da fruta inteira e com casca promove liberação gradual de açúcares no sangue quando comparado a sucos coados.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Dislipidemias (colesterol LDL elevado)',
        mechanism:
          'Fibras solúveis como a pectina se ligam a ácidos biliares no intestino, podendo contribuir para redução discreta do colesterol LDL dentro de uma dieta equilibrada.',
        evidenceLevel: 'Moderado',
      },
      {
        condition: 'Prevenção de risco cardiovascular',
        mechanism:
          'Estudos observacionais associam o consumo regular de frutas ricas em flavonoides, como a maçã com casca, a menor risco de eventos cardiovasculares ao longo do tempo.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'O efeito resulta do padrão alimentar global rico em vegetais e frutas, não de um único alimento isolado.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com cerca de 73 kcal por unidade média e alto teor de água, ajuda a substituir lanches ultraprocessados com baixo impacto calórico.',
      massa_muscular:
        'Não é fonte proteica, mas fornece carboidratos de fácil digestão para compor lanches pré ou pós-treino junto a proteínas.',
      saciedade:
        'A mastigação prolongada da fruta inteira e a pectina no estômago estimulam sinais de saciedade mais duradouros.',
      alimentacao_equilibrada:
        'Prática para transportar e versátil em lanches intermediários, saladas e preparações assadas.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Síndrome do Intestino Irritável (FODMAPs)',
        details:
          'Contém excesso de frutose e sorbitol, que podem causar gases ou distensão abdominal em pessoas sensíveis a FODMAPs.',
        severity: 'Atenção',
      },
      {
        topic: 'Higienização da casca',
        details:
          'Por ser consumida preferencialmente com casca, deve ser lavada em água corrente e higienizada adequadamente antes do consumo.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma in natura e com casca após lavar bem. Para variar, asse em fatias com canela sem adição de açúcar.',
      combinations: [
        'Com pasta de amendoim integral ou castanhas para unir fibras e gorduras boas.',
        'Em cubos sobre iogurte natural com aveia em flocos.',
        'Fatiada em saladas verdes com folhas amargas e nozes.',
      ],
      dailyInclusion:
        'Excelente opção para o lanche da manhã ou da tarde, mantendo porção habitual de 1 unidade média.',
    },
    sources: [
      { name: 'TACO — Tabela Brasileira de Composição de Alimentos (UNICAMP)', detail: 'Maçã Fuji com casca crua (56 kcal/100 g).' },
      { name: 'TBCA — USP', detail: 'Perfil de fibras alimentares e minerais.' },
      { name: 'USDA FoodData Central', detail: 'Referência complementar de flavonoides e vitamina C.' },
    ],
  },
  {
    id: 'pera',
    name: 'Pera (Williams)',
    aliases: ['pera', 'pêra', 'pera williams', 'peras', 'pêras'],
    category: 'Frutas',
    preparationState: 'Crua, com casca',
    imageUrl: pearImage,
    botanicalPalette: { bg: '#EDF3E6', fg: '#3B5220', accent: '#4D7C0F' },
    summary:
      'Fruta suculenta de sabor suave, com destaque para o teor expressivo de fibras alimentares e potássio.',
    calories: {
      per100g: 53,
      portionLabel: '1 unidade média com casca',
      portionGrams: 150,
      perPortion: 80,
      prepNote:
        'Valores para a pera crua com casca. Retirar a casca reduz aproximadamente metade do teor de fibras; versões em calda industrializada acrescentam açúcar e elevam muito as calorias.',
    },
    macrosPer100g: { carbs: 14.0, protein: 0.6, fat: 0.1, fiber: 3.0 },
    nutritionalBenefits: {
      overview:
        'A pera se sobressai entre as frutas comuns pelo aporte elevado de fibras solúveis e insolúveis aliado à baixa densidade energética.',
      highlights: [
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '3,0 g',
          role: 'Contribuem para a regularidade intestinal e ajudam a modular a absorção de glicose e lipídios.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '120 mg',
          role: 'Importante para a contração muscular e manutenção da pressão arterial saudável.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '4,3 mg',
          role: 'Apoia defesas antioxidantes e integridade dos tecidos.',
        },
        {
          nutrient: 'Ácidos fenólicos e flavonoides',
          amountPer100g: 'Presentes na casca',
          role: 'Compostos vegetais que colaboram para a proteção celular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Trânsito intestinal regular',
        explanation:
          'A combinação de fibras insolúveis (na casca), fibras solúveis e alto teor de água favorece a hidratação do bolo fecal.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Hidratação e aporte energético leve',
        explanation:
          'Com mais de 84% de água em sua composição, contribui para a hidratação diária com energia de liberação moderada.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Constipação intestinal funcional',
        mechanism:
          'Uma unidade média fornece cerca de 4,5 g de fibras (aproximadamente 18% da recomendação diária mínima de 25 g), auxiliando na melhora do ritmo intestinal junto à ingestão de água.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Diabetes tipo 2 e controle glicêmico',
        mechanism:
          'Possui índice glicêmico baixo a moderado quando consumida inteira e com casca, podendo integrar planos alimentares voltados ao controle da glicemia.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'A resposta glicêmica depende da quantidade total de carboidratos da refeição e do acompanhamento profissional.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Entrega grande volume alimentar e doçura natural por cerca de 80 kcal na unidade média, ajudando na adesão alimentar.',
      massa_muscular:
        'Atua como fonte leve de carboidrato e potássio para lanches ou pré-treino leve, devendo ser combinada a proteínas.',
      saciedade:
        'As 3 g de fibras por 100 g tornam a pera uma das frutas frescas mais sacietógenas do cotidiano.',
      alimentacao_equilibrada:
        'Excelente alternativa de sobremesa natural após as refeições principais.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Intolerância a FODMAPs (frutose e sorbitol)',
        details:
          'A pera possui teor significativo de frutose livre e sorbitol, podendo desencadear desconforto abdominal em pessoas com Síndrome do Intestino Irritável.',
        severity: 'Atenção',
      },
      {
        topic: 'Doença renal crônica avançada',
        details:
          'Embora tenha teor moderado de potássio, pessoas com restrição médica rigorosa desse mineral devem ajustar a porção com nutricionista.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Prefira madura, crua e com casca bem lavada. Pera cozida rapidamente com cravo e canela também é uma sobremesa leve.',
      combinations: [
        'Com queijo branco ou ricota e nozes picadas.',
        'Fatiada no mingau de aveia matinal.',
        'Em saladas com rúcula, tomate-cereja e sementes de abóbora.',
      ],
      dailyInclusion:
        'Inclua 1 unidade média no café da manhã, nos lanches ou como sobremesa no almoço.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Pera Williams crua (53 kcal/100 g; 3,0 g de fibras/100 g).' },
      { name: 'TBCA — USP', detail: 'Composição de macronutrientes e minerais.' },
      { name: 'Monash University FODMAP', detail: 'Classificação de frutose e sorbitol na pera.' },
    ],
  },
  {
    id: 'banana',
    name: 'Banana (Prata)',
    aliases: ['banana', 'banana prata', 'banana nanica', 'bananas'],
    category: 'Frutas',
    preparationState: 'Crua, sem casca',
    botanicalPalette: { bg: '#F7F3DF', fg: '#6E5610', accent: '#A16207' },
    summary:
      'Fruta prática, fonte rápida de energia, potássio, vitamina B6 e amido resistente quando menos madura.',
    calories: {
      per100g: 98,
      portionLabel: '1 unidade média',
      portionGrams: 70,
      perPortion: 69,
      prepNote:
        'Valores para banana prata crua. A banana nanica tem cerca de 92 kcal/100 g e unidades maiores; quando assada ou cozida perde água e concentra calorias por grama.',
    },
    macrosPer100g: { carbs: 26.0, protein: 1.3, fat: 0.1, fiber: 2.0 },
    nutritionalBenefits: {
      overview:
        'Fornece carboidratos naturais, vitamina B6 e potássio, variando o perfil de amido resistente para açúcares simples conforme o amadurecimento.',
      highlights: [
        {
          nutrient: 'Potássio',
          amountPer100g: '358 mg',
          role: 'Atua na condução nervosa, contração muscular e balanço eletrolítico.',
        },
        {
          nutrient: 'Vitamina B6 (piridoxina)',
          amountPer100g: '0,37 mg',
          role: 'Cofator essencial no metabolismo de aminoácidos e na síntese de neurotransmissores.',
        },
        {
          nutrient: 'Fibras e amido resistente',
          amountPer100g: '2,0 g de fibras',
          role: 'Bananas menos maduras oferecem amido resistente que fermenta de modo benéfico no cólon.',
        },
        {
          nutrient: 'Magnésio',
          amountPer100g: '28 mg',
          role: 'Participa da produção de energia celular e relaxamento muscular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Suporte energético para atividade física',
        explanation:
          'Os carboidratos de digestão acessível e o potássio ajudam na reposição energética antes ou após exercícios físicos.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Equilíbrio eletrolítico e pressão arterial',
        explanation:
          'O aporte relevante de potássio colabora para contrabalançar o excesso de sódio na alimentação cotidiana.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Hipertensão arterial sistêmica',
        mechanism:
          'Padrões alimentares ricos em potássio proveniente de frutas e vegetais (como o padrão DASH) auxiliam no controle da pressão arterial.',
        evidenceLevel: 'Comprovado',
        limitationNote:
          'Não substitui medicação anti-hipertensiva nem a redução do consumo de sódio.',
      },
      {
        condition: 'Prevenção de câimbras associadas a esforço',
        mechanism:
          'Ajuda a repor carboidratos e eletrólitos após sudorese intensa, embora câimbras tenham causas multifatoriais (fadiga neuromuscular e hidratação).',
        evidenceLevel: 'Em estudo',
        limitationNote:
          'Evidências clínicas mostram que a banana isoladamente não impede câimbras em todos os contextos.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com ~69 kcal por unidade média, pode substituir doces e adoçar preparações naturalmente dentro do déficit calórico.',
      massa_muscular:
        'Muito utilizada no pré-treino ou combinada a proteínas no pós-treino para favorecer a recuperação de glicogênio muscular.',
      saciedade:
        'A combinação com aveia, chia ou iogurte reduz a velocidade de absorção dos carboidratos e aumenta a saciedade.',
      alimentacao_equilibrada:
        'Alimento acessível, higiênico por ter casca protetora e fácil de incluir em qualquer refeição.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Doença renal crônica com hipercalemia',
        details:
          'Por ser rica em potássio, pacientes com função renal comprometida e restrição desse mineral devem seguir orientação individualizada.',
        severity: 'Restrição',
      },
      {
        topic: 'Controle glicêmico em diabetes',
        details:
          'Bananas muito maduras têm açúcares mais rapidamente absorvidos; recomenda-se associar a fibras, sementes ou proteínas.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma crua no ponto de maturação desejado, ou amassada para adoçar bolos caseiros e panquecas sem açúcar refinado.',
      combinations: [
        'Com aveia em flocos e canela no café da manhã.',
        'Com iogurte natural integral e semente de chia.',
        'Congelada e batida com cacau 100% para um creme gelado natural.',
      ],
      dailyInclusion:
        'Prática para o café da manhã, lanche no trabalho ou pré-treino.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Banana prata crua (98 kcal/100 g; 358 mg de potássio/100 g).' },
      { name: 'TBCA — USP', detail: 'Perfil de carboidratos, fibras e micronutrientes.' },
      { name: 'Diretrizes Brasileiras de Hipertensão Arterial', detail: 'Papel do potássio dietético no controle pressórico.' },
    ],
  },
  {
    id: 'abacate',
    name: 'Abacate',
    aliases: ['abacate', 'abacates', 'avocado', 'guacamole'],
    category: 'Frutas',
    preparationState: 'Cru, polpa fresca (variedade nacional)',
    imageUrl: avocadoImage,
    botanicalPalette: { bg: '#EAF2E8', fg: '#234D2A', accent: '#1E6B45' },
    summary:
      'Fruta singular por ser fonte de gorduras monoinsaturadas, fibras, vitamina E e potássio, com baixíssimo teor de açúcar.',
    calories: {
      per100g: 96,
      portionLabel: '2 colheres de sopa cheias',
      portionGrams: 45,
      perPortion: 43,
      prepNote:
        'Valores da tabela TACO para o abacate brasileiro comum (como Margarida/Quintal). A variedade Avocado (Hass) é mais concentrada e tem cerca de 160 kcal/100 g.',
    },
    macrosPer100g: { carbs: 6.0, protein: 1.2, fat: 8.4, fiber: 6.3 },
    nutritionalBenefits: {
      overview:
        'Diferente da maioria das frutas, o abacate concentra energia em ácidos graxos monoinsaturados (ácido oleico) e fornece excelente quantidade de fibras.',
      highlights: [
        {
          nutrient: 'Gorduras monoinsaturadas',
          amountPer100g: '8,4 g (lipídios totais)',
          role: 'Contribuem para o perfil lipídico saudável e favorecem a absorção de vitaminas lipossolúveis (A, D, E, K).',
        },
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '6,3 g',
          role: 'Auxiliam no controle glicêmico, na saciedade e na saúde intestinal.',
        },
        {
          nutrient: 'Potássio e magnésio',
          amountPer100g: '206 mg de potássio',
          role: 'Importantes para a saúde vascular e função neuromuscular.',
        },
        {
          nutrient: 'Vitamina E e carotenoides (luteína)',
          amountPer100g: 'Presentes na polpa',
          role: 'Antioxidantes lipossolúveis que protegem membranas celulares e a saúde ocular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Perfil lipídico cardiovascular favorável',
        explanation:
          'Substituir gorduras saturadas ou carboidratos refinados por gorduras monoinsaturadas do abacate auxilia na manutenção de níveis saudáveis de colesterol.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Melhora da absorção de nutrientes de vegetais',
        explanation:
          'Quando adicionado a saladas coloridas, sua gordura natural potencializa a absorção de carotenoides como licopeno e betacaroteno.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Dislipidemias e risco cardiovascular',
        mechanism:
          'Rico em ácido oleico e fitoesteróis (como beta-sitosterol), que ajudam a reduzir discretamente a absorção intestinal de colesterol quando inseridos em alimentação equilibrada.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Resistência à insulina e diabetes tipo 2',
        mechanism:
          'Baixíssimo teor de açúcares livres combinado a fibras e gorduras boas evita picos glicêmicos pós-prandiais.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Atenção ao tamanho da porção para não gerar excesso calórico em pacientes com sobrepeso.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Apesar de ser mais calórico que outras frutas, pequenas porções (45 g a 90 g) reduzem a fome entre refeições, evitando beliscos calóricos.',
      massa_muscular:
        'Útil para complementar o aporte energético de dietas hipercalóricas limpas e fornecer gorduras de boa qualidade.',
      saciedade:
        'A dupla gordura monoinsaturada + 6,3 g de fibras por 100 g promove saciedade prolongada.',
      alimentacao_equilibrada:
        'Substitui cremes e pastas industrializadas (como maionese ou margarina) em preparações salgadas e doces.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Aporte calórico em grandes quantidades',
        details:
          'Consumir meio abacate grande inteiro com açúcar ou leite condensado eleva expressivamente as calorias e açúcares da refeição.',
        severity: 'Atenção',
      },
      {
        topic: 'Sensibilidade ao látex (síndrome látex-fruta)',
        details:
          'Pessoas com alergia grave ao látex natural podem apresentar reação cruzada ao abacate.',
        severity: 'Alergênico',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma fresco sem açúcar refinado. Use gotas de limão para evitar o escurecimento enzimático após cortar.',
      combinations: [
        'Em pasta salgada (guacamole) com tomate, cebola, coentro e limão.',
        'Amassado em torradas integrais com ovo cozido ou mexido.',
        'Em vitaminas com cacau em pó, iogurte natural ou folhas verdes.',
      ],
      dailyInclusion:
        'De 2 a 4 colheres de sopa por dia encaixam-se com facilidade em lanches, cafés da manhã ou saladas.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Abacate cru (96 kcal/100 g; 8,4 g de lipídios; 6,3 g de fibras).' },
      { name: 'American Heart Association / SBC', detail: 'Recomendações sobre ácidos graxos monoinsaturados.' },
    ],
  },
  {
    id: 'batata-doce',
    name: 'Batata-doce',
    aliases: ['batata doce', 'batata-doce', 'batatadoce'],
    category: 'Cereais e Tubérculos',
    preparationState: 'Cozida sem sal, sem casca',
    imageUrl: sweetPotatoImage,
    botanicalPalette: { bg: '#F7EFE7', fg: '#7C3E12', accent: '#C2410C' },
    summary:
      'Tubérculo rico em carboidratos complexos, fibras e precursores de vitamina A (nas variedades de polpa alaranjada) ou antocianinas (nas roxas).',
    calories: {
      per100g: 77,
      portionLabel: '1 unidade pequena cozida',
      portionGrams: 120,
      perPortion: 92,
      prepNote:
        'Valores para batata-doce cozida em água. Quando assada ou feita em airfryer, perde água e concentra cerca de 105 a 115 kcal por 100 g; frita com óleo eleva muito o teor calórico.',
    },
    macrosPer100g: { carbs: 18.4, protein: 0.6, fat: 0.1, fiber: 2.2 },
    nutritionalBenefits: {
      overview:
        'Oferece energia sustentada com menor impacto glicêmico do que tubérculos muito refinados, além de vitaminas antioxidantes conforme a cor da polpa.',
      highlights: [
        {
          nutrient: 'Carboidratos complexos e fibras',
          amountPer100g: '18,4 g carb · 2,2 g fibras',
          role: 'Fornecem glicose de absorção gradual para músculos e cérebro.',
        },
        {
          nutrient: 'Betacaroteno (polpa alaranjada)',
          amountPer100g: 'Variável por cultivar',
          role: 'Convertido em vitamina A no organismo, essencial para visão, pele e imunidade.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '148 mg',
          role: 'Auxilia no equilíbrio eletrolítico e função muscular.',
        },
        {
          nutrient: 'Vitamina C',
          amountPer100g: '23,8 mg',
          role: 'Contribui para a imunidade e absorção de ferro vegetal.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Energia gradual e estável',
        explanation:
          'O cozimento preservando fibras resulta em liberação de energia mais constante ao longo das horas após a refeição.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Proteção celular e visão (variedades alaranjadas e roxas)',
        explanation:
          'Pigmentos naturais como betacaroteno e antocianinas exercem papel antioxidante importante na dieta.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Controle glicêmico e prevenção de picos de insulina',
        mechanism:
          'A versão cozida tende a apresentar índice glicêmico moderado a baixo (em comparação à batata-doce assada por longo tempo ou frita), ajudando no planejamento alimentar de quem busca estabilidade glicêmica.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'A forma de preparo altera o índice glicêmico: cozida em água tem menor impacto glicêmico que assada ou purê muito processado.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Substitui pães refinados e massas simples com boa saciedade e cerca de 92 kcal em uma unidade pequena (120 g).',
      massa_muscular:
        'Clássica fonte de carboidrato pré e pós-treino para sustentar intensidade nos treinos e repor glicogênio.',
      saciedade:
        'Mantém saciedade prolongada especialmente quando consumida cozida em pedaços com a casca bem lavada e acompanhada de proteína.',
      alimentacao_equilibrada:
        'Versátil no café da manhã, almoço ou jantar como base energética de refeições naturais.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Oxalatos (cálculos renais recorrentes)',
        details:
          'Contém teor moderado a alto de oxalato; pessoas com histórico de litíase renal por oxalato de cálcio devem evitar exageros e manter boa hidratação.',
        severity: 'Atenção',
      },
      {
        topic: 'Sensibilidade a polióis (manitol)',
        details:
          'Porções grandes podem causar desconforto intestinal em pessoas com dieta restrita em FODMAPs.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Cozinhe em água ou no vapor até ficar macia, evitando frituras por imersão. Cozinhar e resfriar parcialmente aumenta o amido resistente.',
      combinations: [
        'Com ovos mexidos ou frango grelhado e salada verde.',
        'Em rodelas cozidas com fio de azeite extra virgem e alecrim.',
        'Em purê leve com leite ou caldo caseiro e noz-moscada.',
      ],
      dailyInclusion:
        'Ótima substituta para o pão no café da manhã ou como acompanhamento proteico no almoço e jantar.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Batata-doce cozida (77 kcal/100 g; 18,4 g de carboidratos; 23,8 mg vitamina C).' },
      { name: 'TBCA — USP', detail: 'Diferenças nutricionais entre preparos cozido e assado.' },
    ],
  },
  {
    id: 'aveia',
    name: 'Aveia em flocos',
    aliases: ['aveia', 'aveia em flocos', 'farelo de aveia', 'farinha de aveia', 'mingau'],
    category: 'Cereais e Tubérculos',
    preparationState: 'Crua, em flocos regulares',
    botanicalPalette: { bg: '#F2EFE9', fg: '#5C4D33', accent: '#854D0E' },
    summary:
      'Cereal integral de alta densidade nutricional, reconhecido principalmente pelas fibras beta-glucanas e bom aporte proteico vegetal.',
    calories: {
      per100g: 394,
      portionLabel: '2 colheres de sopa',
      portionGrams: 30,
      perPortion: 118,
      prepNote:
        'Valores da aveia seca em flocos. Ao cozinhar com água ou leite, ela absorve líquido e aumenta de volume, mantendo as calorias da porção seca somadas ao líquido escolhido.',
    },
    macrosPer100g: { carbs: 66.6, protein: 13.9, fat: 8.5, fiber: 9.1 },
    nutritionalBenefits: {
      overview:
        'A aveia preserva o grão integral completo, concentrando fibras solúveis (beta-glucanas), vitaminas do complexo B, ferro, zinco e magnésio.',
      highlights: [
        {
          nutrient: 'Beta-glucanas (fibras solúveis)',
          amountPer100g: '9,1 g de fibras totais',
          role: 'Formam um gel viscoso no intestino que reduz a absorção de colesterol e desacelera a absorção de glicose.',
        },
        {
          nutrient: 'Proteína vegetal',
          amountPer100g: '13,9 g',
          role: 'Contribui para a saciedade e soma aminoácidos à dieta diária.',
        },
        {
          nutrient: 'Magnésio e ferro',
          amountPer100g: '119 mg Mg · 4,4 mg Fe',
          role: 'Participam do metabolismo energético e do transporte de oxigênio.',
        },
        {
          nutrient: 'Avenantramidas',
          amountPer100g: 'Antioxidantes exclusivos',
          role: 'Polifenóis estudados por efeitos anti-inflamatórios vasculares.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Redução da absorção de colesterol LDL',
        explanation:
          'Alegação funcional amplamente reconhecida por agências regulatórias (como ANVISA e EFSA) para o consumo diário de beta-glucanas de aveia.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Regularidade intestinal e microbiota',
        explanation:
          'Melhora a consistência fecal e nutre bactérias intestinais benéficas quando associada à ingestão adequada de água.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Hipercolesterolemia (colesterol alto)',
        mechanism:
          'O consumo de cerca de 3 g diários de beta-glucanas (presentes em aproximadamente 40 g de farelo ou 60 g de flocos de aveia) auxilia comprovadamente na redução do LDL.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Diabetes tipo 2',
        mechanism:
          'A viscosidade da beta-glucana reduz picos glicêmicos após refeições ricas em carboidratos.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Mesmo sendo calórica por 100 g por ser seca, 2 colheres de sopa (118 kcal) geram alta saciedade e reduzem a fome ao longo da manhã.',
      massa_muscular:
        'Excelente fonte de carboidrato complexo e proteína vegetal para mingaus, vitaminas e panquecas hiperproteicas.',
      saciedade:
        'Uma das melhores opções matinais para prolongar a saciedade por 3 a 4 horas.',
      alimentacao_equilibrada:
        'Cereal integral versátil que substitui farinhas refinadas em preparações doces e salgadas.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Doença celíaca (contaminação cruzada por glúten)',
        details:
          'Embora a aveia pura não contenha glúten originalmente, costuma sofrer contaminação cruzada com trigo no cultivo e processamento. Celíacos devem usar apenas aveia certificada sem glúten.',
        severity: 'Alergênico',
      },
      {
        topic: 'Aumento súbito de fibras sem água',
        details:
          'Introduzir grandes quantidades sem beber água suficiente pode provocar constipação ou gases.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Pode ser consumida hidratada ("overnight oats"), cozida em mingau ou batida em vitaminas. Deixar de molho reduz fitatos e facilita a digestão.',
      combinations: [
        'Com banana amassada, canela e sementes de chia.',
        'No iogurte natural com morangos frescos.',
        'Como base de panqueca com ovo batido.',
      ],
      dailyInclusion:
        'Comece com 2 colheres de sopa ao dia no café da manhã ou lanche e mantenha boa hidratação.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Aveia em flocos crua (394 kcal/100 g; 13,9 g proteína; 9,1 g fibras).' },
      { name: 'ANVISA / EFSA', detail: 'Alegações funcionais aprovadas para beta-glucanas da aveia.' },
    ],
  },
  {
    id: 'ovo',
    name: 'Ovo de galinha',
    aliases: ['ovo', 'ovos', 'ovo cozido', 'ovo mexido', 'clara', 'gema'],
    category: 'Proteínas',
    preparationState: 'Cozido inteiro, sem adição de óleo',
    botanicalPalette: { bg: '#F6F2E9', fg: '#634E1D', accent: '#A16207' },
    summary:
      'Alimento de altíssimo valor biológico proteico, rico em colina, vitaminas A, D, B12 e carotenoides protetores na gema.',
    calories: {
      per100g: 146,
      portionLabel: '1 unidade média cozida',
      portionGrams: 50,
      perPortion: 73,
      prepNote:
        'Valores para ovo cozido sem óleo. Ovo frito em manteiga ou óleo absorve gordura do preparo, podendo chegar a 110–130 kcal por unidade.',
    },
    macrosPer100g: { carbs: 0.6, protein: 13.3, fat: 9.5, fiber: 0.0 },
    nutritionalBenefits: {
      overview:
        'A clara concentra proteínas completas de excelente digestibilidade, enquanto a gema reúne colina, vitaminas lipossolúveis e antioxidantes.',
      highlights: [
        {
          nutrient: 'Proteína de alto valor biológico',
          amountPer100g: '13,3 g (~6,6 g por unidade)',
          role: 'Contém todos os aminoácidos essenciais em proporção ideal para reparo e construção tecidual.',
        },
        {
          nutrient: 'Colina',
          amountPer100g: '~294 mg (na gema)',
          role: 'Nutriente essencial para função cerebral, memória e saúde hepática.',
        },
        {
          nutrient: 'Luteína e zeaxantina',
          amountPer100g: 'Presentes na gema',
          role: 'Carotenoides que se acumulam na mácula ocular e protegem contra danos luminosos.',
        },
        {
          nutrient: 'Vitaminas B12, D e riboflavina (B2)',
          amountPer100g: 'Rico na gema',
          role: 'Essenciais para metabolismo energético e sistema nervoso.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Manutenção de massa muscular e tecidos',
        explanation:
          'A elevada biodisponibilidade de seus aminoácidos (incluindo leucina) torna o ovo referência proteica na nutrição humana.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Saúde ocular e cognitiva',
        explanation:
          'O aporte conjunto de colina, luteína e zeaxantina altamente biodisponíveis sustenta funções visuais e neurológicas.',
        evidenceLevel: 'Moderado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Sarcopenia (perda muscular relacionada à idade)',
        mechanism:
          'Fornece proteína acessível, macia para mastigação e de fácil digestão para atingir metas proteicas em idosos.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Colesterol e doença cardiovascular',
        mechanism:
          'Estudos atuais mostram que o colesterol da gema tem impacto menor sobre o colesterol sanguíneo da maioria das pessoas saudáveis do que o excesso de gorduras saturadas e trans.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Indivíduos hiper-respondedores ao colesterol dietético ou com diabetes mal controlado devem alinhar a frequência semanal com nutricionista ou médico.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com apenas 73 kcal por unidade cozida, substitui recheios gordurosos ou ultraprocessados garantindo saciedade duradoura.',
      massa_muscular:
        'Fonte proteica prática e econômica; 2 ovos fornecem cerca de 13 g de proteína completa.',
      saciedade:
        'Consumido no café da manhã, reduz a fome nas horas seguintes em comparação a refeições apenas de carboidratos simples.',
      alimentacao_equilibrada:
        'Alimento acessível, rápido de preparar e compatível com praticamente todas as refeições do dia.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Alergia à proteína do ovo',
        details:
          'Um dos principais alérgenos alimentares na infância; pessoas alérgicas devem evitar o ovo e preparações que o contenham.',
        severity: 'Alergênico',
      },
      {
        topic: 'Risco microbiológico (Salmonella)',
        details:
          'Evite consumir ovos crus ou com gema totalmente líquida sem procedência pasteurizada, especialmente gestantes, idosos e imunossuprimidos.',
        severity: 'Restrição',
      },
    ],
    consumptionTips: {
      preparation:
        'Prefira cozido, pochê ou mexido em frigideira antiaderente com quantidade mínima de azeite. Cozinhe até a clara ficar totalmente firme.',
      combinations: [
        'No café da manhã sobre pão integral com tomate e orégano.',
        'Cozido em saladas de folhas e grãos para adicionar proteína.',
        'Em omeletes com espinafre, cenoura ralada e queijo branco.',
      ],
      dailyInclusion:
        'Para a população saudável, 1 a 2 ovos ao dia integram facilmente uma alimentação equilibrada.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Ovo de galinha inteiro cozido (146 kcal/100 g; 13,3 g proteína).' },
      { name: 'USDA FoodData Central', detail: 'Teores de colina, luteína e zeaxantina.' },
      { name: 'Sociedade Brasileira de Cardiologia (SBC)', detail: 'Diretrizes atuais sobre consumo de colesterol dietético.' },
    ],
  },
  {
    id: 'peito-frango',
    name: 'Peito de frango grelhado',
    aliases: ['frango', 'peito de frango', 'file de frango', 'frango grelhado'],
    category: 'Proteínas',
    preparationState: 'Sem pele, grelhado sem óleo',
    botanicalPalette: { bg: '#F4F1ED', fg: '#57483A', accent: '#9A3412' },
    summary:
      'Corte magro rico em proteínas de alto valor biológico, niacina (vitamina B3) e vitamina B6, com baixo teor de gordura saturada.',
    calories: {
      per100g: 159,
      portionLabel: '1 filé médio grelhado',
      portionGrams: 120,
      perPortion: 191,
      prepNote:
        'Valores para o filé grelhado sem pele e sem adição de óleo. Preparos à milanesa (empanados e fritos) ou com pele podem dobrar o valor calórico e adicionar gorduras saturadas.',
    },
    macrosPer100g: { carbs: 0.0, protein: 32.0, fat: 2.5, fiber: 0.0 },
    nutritionalBenefits: {
      overview:
        'Concentra alta densidade proteica com pouca gordura, sendo fonte de vitaminas do complexo B e minerais como fósforo e selênio.',
      highlights: [
        {
          nutrient: 'Proteínas completas',
          amountPer100g: '32,0 g',
          role: 'Fornece todos os aminoácidos essenciais necessários para síntese muscular, enzimas e imunidade.',
        },
        {
          nutrient: 'Niacina (Vitamina B3)',
          amountPer100g: '~13,7 mg',
          role: 'Essencial para o metabolismo energético celular e reparo tecidual.',
        },
        {
          nutrient: 'Vitamina B6 e B12',
          amountPer100g: '0,6 mg B6',
          role: 'Participam do metabolismo proteico e formação de células sanguíneas.',
        },
        {
          nutrient: 'Fósforo e potássio',
          amountPer100g: '240 mg P · 312 mg K',
          role: 'Apoiam a mineralização óssea e a contração muscular.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Síntese e preservação de massa magra',
        explanation:
          'Um filé médio (120 g) entrega cerca de 38 g de proteína magra, auxiliando no alcance das metas diárias de proteína.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Alternativa proteica com baixa gordura saturada',
        explanation:
          'Quando preparado sem pele e sem frituras, colabora para manter o perfil lipídico adequado em comparação a carnes gordurosas e embutidos.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de risco cardiovascular (em substituição a carnes processadas)',
        mechanism:
          'Substituir embutidos e cortes ricos em gordura saturada por aves magras grelhadas ajuda a controlar o colesterol LDL.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Prevenção de sarcopenia e recuperação pós-cirúrgica',
        mechanism:
          'Alta densidade proteica facilita atingir necessidades aumentadas de aminoácidos sem excesso calórico.',
        evidenceLevel: 'Comprovado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Alta relação proteína/caloria e grande efeito térmico da digestão proteica auxiliam na preservação de massa magra durante o déficit calórico.',
      massa_muscular:
        'Pilar clássico de planos voltados à hipertrofia por oferecer ~32 g de proteína a cada 100 g cozidos.',
      saciedade:
        'Proteínas magras estimulam hormônios intestinais de saciedade e prolongam o intervalo sem fome.',
      alimentacao_equilibrada:
        'Combina bem com arroz, feijão, legumes e saladas no almoço e jantar.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Doença renal crônica sem diálise',
        details:
          'Pacientes com insuficiência renal em tratamento conservador frequentemente precisam controlar a quantidade total de proteínas diárias com acompanhamento médico e nutricional.',
        severity: 'Restrição',
      },
      {
        topic: 'Segurança alimentar e cozimento completo',
        details:
          'Deve atingir cocção completa no interior (sem partes rosadas) e ser manipulado separadamente de vegetais crus para evitar contaminação cruzada.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Tempere com alho, limão, cúrcuma, páprica e ervas frescas em vez de temperos prontos ricos em sódio. Grelhe em fogo médio para não ressecar.',
      combinations: [
        'Desfiado com legumes refogados, tomate e abobrinha.',
        'Em tiras grelhadas sobre salada colorida com azeite extra virgem.',
        'Acompanhado de arroz integral, feijão e brócolis no vapor.',
      ],
      dailyInclusion:
        'Varie com outras fontes proteicas ao longo da semana (peixes, ovos, leguminosas) para diversificar micronutrientes.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Frango, peito, sem pele, grelhado (159 kcal/100 g; 32 g proteína).' },
      { name: 'Guia Alimentar para a População Brasileira (MS)', detail: 'Orientações de preparo sem ultraprocessados.' },
    ],
  },
  {
    id: 'feijao-carioca',
    name: 'Feijão carioca',
    aliases: ['feijao', 'feijão', 'feijao carioca', 'feijão carioca', 'feijao preto'],
    category: 'Leguminosas',
    preparationState: 'Cozido (50% grão e 50% caldo), sem carnes gordurosas',
    botanicalPalette: { bg: '#F2EDE8', fg: '#543A28', accent: '#7C2D12' },
    summary:
      'Base tradicional da alimentação brasileira, rico em fibras, proteínas vegetais, ferro não-heme, folato e minerais.',
    calories: {
      per100g: 76,
      portionLabel: '1 concha média (grãos e caldo)',
      portionGrams: 140,
      perPortion: 106,
      prepNote:
        'Valores para o feijão cozido caseiro com pouco óleo e sem carnes gordurosas (bacon/linguiça). Receitas tipo feijoada ou com refogado excessivo aumentam muito as calorias e gorduras saturadas.',
    },
    macrosPer100g: { carbs: 13.6, protein: 4.8, fat: 0.5, fiber: 8.5 },
    nutritionalBenefits: {
      overview:
        'Apesar de caloria moderada quando cozido com caldo, o feijão entrega impressionante quantidade de fibras, folato, ferro e proteínas complementares ao arroz.',
      highlights: [
        {
          nutrient: 'Fibras alimentares',
          amountPer100g: '8,5 g',
          role: 'Regulam o intestino, modulam a glicemia e alimentam a microbiota benéfica.',
        },
        {
          nutrient: 'Proteína vegetal (rica em lisina)',
          amountPer100g: '4,8 g',
          role: 'Quando combinada ao arroz (rico em metionina), forma uma proteína vegetal completa.',
        },
        {
          nutrient: 'Ferro e ácido fólico (B9)',
          amountPer100g: '1,3 mg Fe',
          role: 'Participam da formação de hemácias e renovação celular.',
        },
        {
          nutrient: 'Potássio e magnésio',
          amountPer100g: '255 mg K · 42 mg Mg',
          role: 'Contribuem para saúde cardiovascular e metabólica.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Controle glicêmico e saúde metabólica',
        explanation:
          'As fibras solúveis e proteínas do grão desaceleram a digestão de toda a refeição, reduzindo picos de glicose.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Saúde do intestino e colesterol',
        explanation:
          'A elevada concentração de fibras solúveis e amido resistente ajuda na redução do colesterol LDL e no trânsito intestinal.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Diabetes tipo 2 e síndrome metabólica',
        mechanism:
          'O consumo habitual de leguminosas está associado a melhor sensibilidade à insulina e menor variabilidade glicêmica pós-prandial.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Anemia ferropriva (como coadjuvante alimentar)',
        mechanism:
          'Fornece ferro não-heme, cuja absorção aumenta significativamente quando consumido junto a uma fonte de vitamina C (como laranja, limão ou acerola).',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Em casos de anemia diagnosticada, a dieta auxilia, mas a suplementação médica é frequentemente necessária.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Uma concha média (106 kcal) tem 12 g de fibras e gera grande saciedade com baixa densidade energética.',
      massa_muscular:
        'Soma proteínas e carboidratos complexos no prato principal; unido ao arroz, melhora o perfil de aminoácidos essenciais.',
      saciedade:
        'Excelente aliado contra a fome vespertina quando presente no almoço.',
      alimentacao_equilibrada:
        'Considerado alimento-chave do Guia Alimentar para a População Brasileira.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Gases e desconforto abdominal (oligossacarídeos)',
        details:
          'Fatores antinutricionais e oligossacarídeos fermentáveis podem causar estufamento se o grão não passar por remolho prévio.',
        severity: 'Atenção',
      },
      {
        topic: 'Doença renal crônica avançada',
        details:
          'Contém potássio e fósforo; a técnica de remolho e descarte da água reduz parte do potássio, devendo ser ajustada por nutricionista.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Faça o remolho dos grãos por 8 a 12 horas, descarte essa água e cozinhe em água limpa. Isso melhora a digestibilidade e reduz fitatos.',
      combinations: [
        'Clássica dupla com arroz (integral ou branco) para completar aminoácidos.',
        'Com salada temperada com limão ou uma laranja de sobremesa para ampliar a absorção do ferro.',
        'Tempere com alho, cebola, louro e cheiro-verde natural.',
      ],
      dailyInclusion:
        'O consumo de 1 concha por dia no almoço ou jantar sustenta fibras e energia de forma acessível.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Feijão carioca cozido (76 kcal/100 g; 8,5 g fibras; 4,8 g proteína).' },
      { name: 'Guia Alimentar para a População Brasileira (MS)', detail: 'Importância da combinação arroz e feijão.' },
    ],
  },
  {
    id: 'arroz-integral',
    name: 'Arroz integral',
    aliases: ['arroz', 'arroz integral', 'arroz cozido'],
    category: 'Cereais e Tubérculos',
    preparationState: 'Cozido em água, sem adição de óleo',
    botanicalPalette: { bg: '#EFECE6', fg: '#4D4435', accent: '#78716C' },
    summary:
      'Cereal que mantém o farelo e o gérmen originais, preservando mais fibras, magnésio e vitaminas do complexo B que o arroz branco.',
    calories: {
      per100g: 124,
      portionLabel: '4 colheres de sopa',
      portionGrams: 100,
      perPortion: 124,
      prepNote:
        'Valores para arroz integral cozido apenas com água e sal. O uso de 1 colher de sopa de óleo para refogar uma panela distribui poucas calorias extras por porção, mas frituras ou preparos com manteiga aumentam o valor calórico.',
    },
    macrosPer100g: { carbs: 25.8, protein: 2.6, fat: 1.0, fiber: 2.7 },
    nutritionalBenefits: {
      overview:
        'Ao preservar a película externa do grão, o arroz integral entrega três vezes mais fibras e muito mais magnésio e manganês do que a versão polida.',
      highlights: [
        {
          nutrient: 'Fibras insolúveis',
          amountPer100g: '2,7 g',
          role: 'Contribuem para o volume fecal e velocidade de absorção mais moderada dos carboidratos.',
        },
        {
          nutrient: 'Magnésio',
          amountPer100g: '59 mg',
          role: 'Mineral crucial para metabolismo energético, controle glicêmico e função muscular.',
        },
        {
          nutrient: 'Manganês e fósforo',
          amountPer100g: '0,6 mg Mn · 106 mg P',
          role: 'Atuam em enzimas antioxidantes e saúde óssea.',
        },
        {
          nutrient: 'Vitaminas B1, B3 e B6',
          amountPer100g: 'Preservadas no farelo',
          role: 'Auxiliam na conversão dos alimentos em energia utilizável.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Energia sustentada para o dia',
        explanation:
          'A presença do farelo demanda maior mastigação e digestão mais lenta, evitando quedas bruscas de energia após o almoço.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Apoio à saúde intestinal',
        explanation:
          'Fibras insolúveis estimulam os movimentos naturais do intestino quando acompanhadas de hidratação adequada.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de diabetes tipo 2',
        mechanism:
          'Grandes estudos de coorte associam a substituição parcial de grãos refinados por cereais integrais a menor risco de desenvolver diabetes tipo 2.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'A resposta glicêmica individual ainda exige atenção à quantidade total da porção.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Promove maior saciedade por caloria do que o arroz polido, ajudando a controlar a porção no prato.',
      massa_muscular:
        'Fornece carboidratos complexos constantes para treinos e recuperação sem picos acentuados de insulina.',
      saciedade:
        'A textura firme exige mastigação mais lenta, dando tempo aos sinais naturais de saciedade.',
      alimentacao_equilibrada:
        'Forma com o feijão uma base energética, fibrosa e proteica de altíssima qualidade.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Digestão mais lenta em quadros gastrointestinais agudos',
        details:
          'Em crises de diarreia ou pós-operatório gastrointestinal, o arroz branco bem cozido costuma ser temporariamente mais bem tolerado.',
        severity: 'Atenção',
      },
      {
        topic: 'Presença de ácido fítico no farelo',
        details:
          'Deixar o grão de molho antes do cozimento ajuda a reduzir fitatos, melhorando a biodisponibilidade de minerais e diminuindo o tempo de cocção.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Lave os grãos e deixe de molho por 30 a 60 minutos antes de cozinhar; isso deixa o arroz mais macio e reduz o tempo de fogo.',
      combinations: [
        'Com feijão carioca ou preto para proteína vegetal completa.',
        'Misture com cenoura ralada, ervilhas ou cúrcuma durante o cozimento.',
        'Sirva com peixes, frango ou ovos e vegetais variados.',
      ],
      dailyInclusion:
        'Adapte a porção (3 a 5 colheres de sopa) às suas necessidades energéticas e nível de atividade física.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Arroz integral cozido (124 kcal/100 g; 2,7 g fibras; 59 mg magnésio).' },
      { name: 'Harvard T.H. Chan / OMS', detail: 'Evidências sobre cereais integrais e saúde metabólica.' },
    ],
  },
  {
    id: 'brocolis',
    name: 'Brócolis',
    aliases: ['brocolis', 'brócolis', 'brocoli'],
    category: 'Hortaliças',
    preparationState: 'Cozido no vapor, sem óleo',
    botanicalPalette: { bg: '#E8F0E8', fg: '#1B4326', accent: '#15803D' },
    summary:
      'Hortaliça crucífera de baixíssima caloria, riquíssima em vitamina C, vitamina K, fibras e compostos sulfurados como o sulforafano.',
    calories: {
      per100g: 25,
      portionLabel: '1 xícara de chá de floretes cozidos',
      portionGrams: 90,
      perPortion: 23,
      prepNote:
        'Valores para brócolis cozido com pouca perda hídrica. Cozinhar imerso em muita água por longos períodos reduz drasticamente vitamina C e folato; o preparo rápido no vapor preserva melhor os nutrientes.',
    },
    macrosPer100g: { carbs: 4.4, protein: 2.1, fat: 0.5, fiber: 3.4 },
    nutritionalBenefits: {
      overview:
        'Entrega grande volume de micronutrientes antioxidantes e fibras em apenas 25 kcal por 100 g.',
      highlights: [
        {
          nutrient: 'Vitamina C',
          amountPer100g: '42 mg',
          role: 'Fortalece defesas antioxidantes, síntese de colágeno e absorção de ferro vegetal.',
        },
        {
          nutrient: 'Vitamina K',
          amountPer100g: '~141 mcg (USDA ref. cozido)',
          role: 'Fundamental para a coagulação sanguínea e fixação de cálcio nos ossos.',
        },
        {
          nutrient: 'Fibras e proteína vegetal',
          amountPer100g: '3,4 g fibras · 2,1 g proteína',
          role: 'Apoiam a microbiota intestinal e aumentam o volume da refeição.',
        },
        {
          nutrient: 'Sulforafano e glicosinolatos',
          amountPer100g: 'Compostos bioativos',
          role: 'Ativam enzimas celulares de defesa antioxidante quando preparados de forma leve.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Proteção celular e ação antioxidante',
        explanation:
          'Rico em vitamina C, carotenoides e compostos sulfurados que auxiliam no combate ao estresse oxidativo.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Suporte à saúde óssea',
        explanation:
          'Reúne vitamina K, cálcio vegetal e folato, contribuindo para a manutenção da matriz óssea.',
        evidenceLevel: 'Moderado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de doenças crônicas não transmissíveis',
        mechanism:
          'Dietas ricas em vegetais crucíferos são associadas em estudos epidemiológicos a menor inflamação sistêmica e menor risco cardiovascular.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Estudos laboratoriais investigam o sulforafano em vias celulares protetoras, mas ensaios clínicos em humanos ainda delimitam doses e efeitos diretos.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com apenas 23 kcal por xícara, preenche o prato gerando volume gástrico com impacto calórico mínimo.',
      massa_muscular:
        'Contribui com micronutrientes antioxidantes e fibras importantes para digestão de dietas hiperproteicas.',
      saciedade:
        'As 3,4 g de fibras por 100 g aumentam a mastigação e o volume da refeição.',
      alimentacao_equilibrada:
        'Pode ser usado em pratos quentes, saladas mornas, omeletes e sopas.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Uso de anticoagulantes (ex.: varfarina)',
        details:
          'Por ser muito rico em vitamina K, variações bruscas no consumo de brócolis podem interferir na ação da varfarina. Mantenha consumo regular e converse com seu médico.',
        severity: 'Restrição',
      },
      {
        topic: 'Gases em pessoas sensíveis',
        details:
          'Crucíferas contêm rafinose e compostos sulfurados que podem causar gases; o cozimento leve no vapor facilita a digestão.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Cozinhe no vapor por apenas 3 a 5 minutos até ficar verde vibrante e macio ("al dente"), evitando que fique mole e desbotado.',
      combinations: [
        'Com fio de azeite extra virgem, alho dourado e gotas de limão.',
        'Misture os talos picadinhos em arroz, sopas ou omeletes (os talos também são ricos em fibras!).',
        'Acompanhe peixes, frango ou grão-de-bico.',
      ],
      dailyInclusion:
        'Inclua 1 xícara de floretes ao menos 3 vezes por semana nas refeições principais.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Brócolis cozido (25 kcal/100 g; 3,4 g fibras; 42 mg vitamina C).' },
      { name: 'USDA FoodData Central', detail: 'Referência de vitamina K em brócolis cozido.' },
    ],
  },
  {
    id: 'laranja',
    name: 'Laranja (Pera)',
    aliases: ['laranja', 'laranja pera', 'laranja lima', 'laranjas'],
    category: 'Frutas',
    preparationState: 'Crua, gomos inteiros sem sementes (com bagaço)',
    botanicalPalette: { bg: '#FAF0E4', fg: '#7C3E0E', accent: '#C2410C' },
    summary:
      'Fruta cítrica emblemática pela alta concentração de vitamina C, flavonoides (hesperidina) e fibras no bagaço.',
    calories: {
      per100g: 37,
      portionLabel: '1 unidade média com bagaço',
      portionGrams: 140,
      perPortion: 52,
      prepNote:
        'Valores para a fruta inteira com bagaço. Um copo de suco coado (250 ml) usa de 2 a 3 laranjas, remove quase todas as fibras e eleva rapidamente a carga glicêmica e as calorias (~110 kcal).',
    },
    macrosPer100g: { carbs: 8.9, protein: 1.0, fat: 0.1, fiber: 0.8 },
    nutritionalBenefits: {
      overview:
        'A laranja inteira combina hidratação, vitamina C altamente disponível, folato e flavonoides cítricos na película branca.',
      highlights: [
        {
          nutrient: 'Vitamina C',
          amountPer100g: '53,7 mg',
          role: 'Uma única laranja cobre quase toda a necessidade diária de um adulto, apoiando a imunidade e a absorção de ferro vegetal.',
        },
        {
          nutrient: 'Hesperidina e naringenina',
          amountPer100g: 'Na parte branca (albedo)',
          role: 'Flavonoides cítricos com ação antioxidante e suporte à função endotelial.',
        },
        {
          nutrient: 'Folato (Vitamina B9)',
          amountPer100g: '30 mcg',
          role: 'Importante para formação celular e metabolismo saudável.',
        },
        {
          nutrient: 'Potássio',
          amountPer100g: '163 mg',
          role: 'Colabora para o equilíbrio hidroeletrolítico.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Potencialização da absorção de ferro vegetal',
        explanation:
          'Consumir gomos de laranja após refeições com feijão, lentilha ou folhas verdes escuras aumenta de modo comprovado a absorção do ferro não-heme.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Suporte imunológico e síntese de colágeno',
        explanation:
          'A vitamina C é cofator indispensável na produção de colágeno da pele, vasos e articulações.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Prevenção de deficiência de ferro em dietas vegetarianas ou com pouco ferro',
        mechanism:
          'O ácido ascórbico reduz o ferro férrico para sua forma ferrosa no intestino, facilitando sua captação.',
        evidenceLevel: 'Comprovado',
      },
      {
        condition: 'Saúde vascular (função endotelial)',
        mechanism:
          'A hesperidina dos cítricos mostra resultados promissores na melhora da elasticidade vascular em estudos clínicos controlados.',
        evidenceLevel: 'Moderado',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Com apenas ~52 kcal por unidade inteira, satisfaz a vontade de doce após o almoço sem excessos.',
      massa_muscular:
        'Ajuda na recuperação antioxidante pós-treino e na absorção de ferro para transporte adequado de oxigênio.',
      saciedade:
        'Comer com o bagaço gera muito mais saciedade do que tomar o suco coado.',
      alimentacao_equilibrada:
        'Sobremesa clássica brasileira perfeita para acompanhar o prato de arroz com feijão.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Refluxo gastroesofágico e gastrite ativa',
        details:
          'A acidez natural pode provocar queimação em pessoas com esofagite ou úlcera gástrica em fase sintomática.',
        severity: 'Atenção',
      },
      {
        topic: 'Uso excessivo como suco coado',
        details:
          'Em sucos sem bagaço, o açúcar natural fica livre e pode elevar a glicemia rapidamente em pessoas com diabetes.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Descasque deixando parte da película branca macia (albedo) e consuma os gomos inteiros na hora do preparo para preservar a vitamina C.',
      combinations: [
        'Como sobremesa logo após almoço com feijão ou lentilha.',
        'Em saladas com folhas verdes escuras, cenoura e sementes.',
        'Com aveia ou castanhas em lanches intermediários.',
      ],
      dailyInclusion:
        '1 unidade média por dia é uma forma simples e barata de garantir vitamina C diária.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Laranja pera crua (37 kcal/100 g; 53,7 mg vitamina C).' },
      { name: 'USDA FoodData Central', detail: 'Referência de folato e flavonoides cítricos.' },
    ],
  },
  {
    id: 'mamao',
    name: 'Mamão (Formosa)',
    aliases: ['mamao', 'mamão', 'mamao formosa', 'mamao papaia', 'papaya'],
    category: 'Frutas',
    preparationState: 'Cru, polpa fresca sem casca e sementes',
    botanicalPalette: { bg: '#FAEEE6', fg: '#803814', accent: '#D97706' },
    summary:
      'Fruta leve, hidratante e digestiva, fonte expressiva de betacaroteno, vitamina C, licopeno e enzima papaína.',
    calories: {
      per100g: 45,
      portionLabel: '1 fatia média',
      portionGrams: 150,
      perPortion: 68,
      prepNote:
        'Valores do mamão formosa cru. O mamão papaia tem valor muito próximo (~40 kcal/100 g). Versões em doce ou calda recebem açúcar adicional.',
    },
    macrosPer100g: { carbs: 11.6, protein: 0.8, fat: 0.1, fiber: 1.8 },
    nutritionalBenefits: {
      overview:
        'Fornece elevada concentração de antioxidantes carotenoides e vitamina C com poucas calorias e fácil digestão.',
      highlights: [
        {
          nutrient: 'Vitamina C',
          amountPer100g: '78,5 mg',
          role: 'Atua na imunidade, integridade da pele e proteção antioxidante.',
        },
        {
          nutrient: 'Betacaroteno e licopeno',
          amountPer100g: 'Pigmentos da polpa alaranjada',
          role: 'Precursores de vitamina A e antioxidantes importantes para pele, visão e tecidos.',
        },
        {
          nutrient: 'Fibras e água',
          amountPer100g: '1,8 g fibras · 87% água',
          role: 'Facilitam a hidratação do bolo fecal.',
        },
        {
          nutrient: 'Papaína',
          amountPer100g: 'Enzima proteolítica natural',
          role: 'Auxilia na digestão de proteínas (em maior quantidade na fruta menos madura).',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Suporte digestivo e regularidade intestinal',
        explanation:
          'A soma de água, fibras macias e papaína favorece o conforto digestivo e o trânsito intestinal.',
        evidenceLevel: 'Comprovado',
      },
      {
        title: 'Saúde da pele e visão',
        explanation:
          'Carotenoides e vitamina C colaboram na renovação celular e síntese de colágeno.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Constipação intestinal leve',
        mechanism:
          'Fibras e umidade ajudam na formação de fezes mais macias quando o mamão integra um café da manhã com sementes e água.',
        evidenceLevel: 'Moderado',
      },
      {
        condition: 'Dispepsia leve (desconforto após proteínas)',
        mechanism:
          'Preparados fermentados ou enzimáticos com papaína mostram algum alívio em estudos preliminares sobre trânsito gástrico.',
        evidenceLevel: 'Em estudo',
        limitationNote:
          'Sintomas gastrointestinais persistentes exigem investigação médica, pois não são tratados apenas com frutas.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Fatia generosa de 150 g tem apenas 68 kcal e satisfaz a vontade de doce logo pela manhã.',
      massa_muscular:
        'Combina muito bem com proteínas lácteas ou whey/albumina no café da manhã e auxilia na digestão da refeição.',
      saciedade:
        'Aumenta bastante a saciedade quando polvilhado com aveia, chia ou linhaça triturada.',
      alimentacao_equilibrada:
        'Clássico matinal brasileiro de fácil mastigação para todas as idades.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Alergia cruzada com látex',
        details:
          'Contém quitinases e enzimas que podem causar reação alérgica cruzada em pessoas sensíveis ao látex natural.',
        severity: 'Alergênico',
      },
      {
        topic: 'Consumo de sementes em excesso',
        details:
          'Embora pequenas quantidades de sementes tenham uso culinário eventual, o consumo elevado não tem respaldo clínico seguro na rotina e deve ser evitado por gestantes.',
        severity: 'Atenção',
      },
    ],
    consumptionTips: {
      preparation:
        'Consuma maduro, fresco e cortado na hora. Pingue algumas gotas de limão para realçar o sabor e somar acidez equilibrada.',
      combinations: [
        'Com aveia em flocos, semente de chia ou linhaça dourada moída.',
        'Com iogurte natural integral ou queijo cottage.',
        'Batido com laranja ou cenoura em vitaminas sem açúcar.',
      ],
      dailyInclusion:
        '1 fatia média no café da manhã ajuda a iniciar o dia com hidratação e fibras.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Mamão Formosa cru (45 kcal/100 g; 78,5 mg vitamina C; 1,8 g fibras).' },
      { name: 'TBCA — USP', detail: 'Dados de carotenoides e minerais.' },
    ],
  },
  {
    id: 'morango',
    name: 'Morango',
    aliases: ['morango', 'morangos'],
    category: 'Frutas',
    preparationState: 'Cru, inteiro e higienizado',
    botanicalPalette: { bg: '#F7E9EC', fg: '#881337', accent: '#BE123C' },
    summary:
      'Fruta vermelha de baixíssima caloria, com altíssimo teor de vitamina C, antocianinas e baixo impacto glicêmico.',
    calories: {
      per100g: 30,
      portionLabel: '10 unidades médias',
      portionGrams: 120,
      perPortion: 36,
      prepNote:
        'Valores para o morango fresco in natura. Preparações com chantilly, açúcar ou leite condensado alteram drasticamente o valor calórico e nutricional.',
    },
    macrosPer100g: { carbs: 6.8, protein: 0.9, fat: 0.3, fiber: 1.7 },
    nutritionalBenefits: {
      overview:
        'Um dos frutos mais densos em antioxidantes e vitamina C por caloria consumida.',
      highlights: [
        {
          nutrient: 'Vitamina C',
          amountPer100g: '63,6 mg',
          role: 'Contribui para imunidade, síntese de colágeno e absorção de ferro.',
        },
        {
          nutrient: 'Antocianinas e ácido elágico',
          amountPer100g: 'Polifenóis da polpa vermelha',
          role: 'Compostos antioxidantes e anti-inflamatórios naturais.',
        },
        {
          nutrient: 'Manganês e folato',
          amountPer100g: '0,38 mg Mn · 24 mcg B9',
          role: 'Apoiam enzimas antioxidantes e divisão celular.',
        },
        {
          nutrient: 'Fibras',
          amountPer100g: '1,7 g',
          role: 'Modulam a absorção dos poucos açúcares presentes.',
        },
      ],
    },
    healthBenefits: [
      {
        title: 'Ação antioxidante e proteção endotelial',
        explanation:
          'Os polifenóis presentes nas frutas vermelhas ajudam a reduzir marcadores de estresse oxidativo pós-refeição.',
        evidenceLevel: 'Moderado',
      },
      {
        title: 'Baixo impacto sobre a glicemia',
        explanation:
          'Por conter apenas ~6,8 g de carboidratos em 100 g, promove resposta glicêmica bastante suave.',
        evidenceLevel: 'Comprovado',
      },
    ],
    diseaseRelations: [
      {
        condition: 'Saúde cardiovascular e sensibilidade à insulina',
        mechanism:
          'Ensaios clínicos sugerem que o consumo regular de frutas vermelhas ricas em antocianinas pode colaborar na melhora discreta do perfil lipídico e da função vascular.',
        evidenceLevel: 'Moderado',
        limitationNote:
          'Parte dos estudos utiliza extratos ou porções concentradas; o benefício real depende da dieta global.',
      },
    ],
    dietSupport: {
      emagrecimento:
        'Porção generosa de 10 unidades tem apenas 36 kcal — excelente aliada em dietas de restrição calórica.',
      massa_muscular:
        'Ótimo complemento antioxidante em shakes proteicos e refeições matinais.',
      saciedade:
        'Quando combinado a iogurte natural ou chia, traz doçura e textura agradável com poucas calorias.',
      alimentacao_equilibrada:
        'Acrescenta cor, variedade fitoquímica e sabor sem precisar de açúcares adicionados.',
    },
    restrictionsAndCautions: [
      {
        topic: 'Higienização cuidadosa e resíduos',
        details:
          'O morango exige lavagem em água corrente e sanitização em solução própria para hortifrúti (hipoclorito de sódio diluído conforme rótulo), removendo sujidades antes de cortar o cabinho.',
        severity: 'Atenção',
      },
      {
        topic: 'Alergia alimentar ou sensibilidade à histamina',
        details:
          'Pode desencadear reações leves (coceira oral ou urticária) em pessoas sensíveis a salicilatos ou frutas da família Rosaceae.',
        severity: 'Alergênico',
      },
    ],
    consumptionTips: {
      preparation:
        'Lave em água corrente, deixe de molho na solução sanitizante mantendo as folhinhas verdes (para não absorver água ou produto para dentro) e só retire o cabinho antes de comer.',
      combinations: [
        'Com iogurte natural integral e farelo de aveia.',
        'Derretido suavemente sobre mingau ou panqueca integral.',
        'Em saladas verdes com queijo minas frescal e hortelã.',
      ],
      dailyInclusion:
        'Fácil de incluir em lanches, cafés da manhã ou sobremesas leves na safra.',
    },
    sources: [
      { name: 'TACO — UNICAMP', detail: 'Morango cru (30 kcal/100 g; 63,6 mg vitamina C; 1,7 g fibras).' },
      { name: 'USDA FoodData Central', detail: 'Teores de manganês, folato e antocianinas.' },
    ],
  },
];
