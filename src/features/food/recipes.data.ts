import type { DishId, Recipe } from './food.types'

/**
 * Receitas adaptadas para a cozinha caseira brasileira.
 * O tipo Record<DishId, Recipe> garante que todo prato tenha uma receita.
 */
export const RECIPES: Record<DishId, Recipe> = {
  'peking-duck': {
    yield: '4 porções',
    totalTime: '1 dia de secagem + 2 h',
    difficulty: 'Difícil',
    ingredients: [
      {
        title: 'Pato',
        items: [
          '1 pato inteiro (cerca de 2,5 kg)',
          '1 colher (sopa) de sal',
          '1 colher (chá) de cinco especiarias chinesas',
          '1 litro de água fervente',
        ],
      },
      {
        title: 'Calda para a pele',
        items: [
          '3 colheres (sopa) de mel ou maltose',
          '2 colheres (sopa) de vinagre de arroz',
          '1 colher (sopa) de shoyu escuro',
          '250 ml de água quente',
        ],
      },
      {
        title: 'Para servir',
        items: [
          'Panquecas finas chinesas (ou massa de crepe bem fina)',
          'Molho hoisin',
          '4 cebolinhas cortadas em tiras',
          '1 pepino em palitos finos',
        ],
      },
    ],
    steps: [
      'Lave o pato, retire o excesso de gordura da cavidade e seque bem com papel-toalha.',
      'Tempere o interior com o sal e as cinco especiarias.',
      'Coloque o pato sobre uma grade na pia e despeje a água fervente sobre toda a pele: ela vai se contrair e ficar lisa.',
      'Misture os ingredientes da calda e pincele a pele inteira.',
      'Deixe o pato na geladeira, descoberto e sobre uma grade, por 24 horas para a pele secar completamente.',
      'Asse a 180 °C por cerca de 1h30, sobre uma grade com uma assadeira com água embaixo.',
      'Aumente o forno para 220 °C nos últimos 15 minutos para deixar a pele bem crocante.',
      'Descanse 10 minutos e fatie a pele e a carne em lascas finas.',
      'Monte cada panqueca com hoisin, cebolinha, pepino e o pato, e enrole.',
    ],
    tip: 'O segredo da pele crocante é a secagem: quanto mais seca a pele antes de ir ao forno, melhor o resultado.',
  },

  'har-gow': {
    yield: 'cerca de 20 unidades',
    totalTime: '1h30',
    difficulty: 'Difícil',
    ingredients: [
      {
        title: 'Recheio',
        items: [
          '250 g de camarão limpo, picado grosseiramente',
          '30 g de broto de bambu picado',
          '1 colher (chá) de amido de milho',
          '1 colher (chá) de óleo de gergelim',
          '1 colher (chá) de sal',
          '½ colher (chá) de açúcar',
          'Pimenta-branca a gosto',
        ],
      },
      {
        title: 'Massa',
        items: [
          '120 g de amido de trigo (wheat starch, em lojas asiáticas)',
          '30 g de fécula de batata ou polvilho doce',
          '180 ml de água fervente',
          '1 colher (sopa) de óleo neutro',
        ],
      },
    ],
    steps: [
      'Misture todos os ingredientes do recheio e leve à geladeira por 30 minutos.',
      'Em uma tigela, misture o amido de trigo e a fécula. Despeje a água fervente de uma vez, mexendo com hashis.',
      'Acrescente o óleo e, quando der para manusear, sove até obter uma massa lisa. Mantenha coberta.',
      'Divida em bolinhas de cerca de 10 g e abra discos bem finos de 7 a 8 cm.',
      'Coloque 1 colher (chá) de recheio no centro, dobre e feche fazendo pequenas pregas em leque.',
      'Cozinhe no vapor, em cesto forrado com papel-manteiga furado, por 6 a 7 minutos em fogo alto, até a massa ficar translúcida.',
      'Sirva imediatamente, de preferência acompanhado de chá.',
    ],
    tip: 'Trabalhe com a massa ainda morna e sempre coberta: ela resseca e racha rapidamente.',
  },

  'mapo-tofu': {
    yield: '3 porções',
    totalTime: '25 min',
    difficulty: 'Média',
    ingredients: [
      {
        items: [
          '400 g de tofu macio-firme em cubos de 2 cm',
          '150 g de carne moída (porco ou boi)',
          '2 colheres (sopa) de doubanjiang (pasta picante de fava)',
          '1 colher (sopa) de douchi (feijão-preto fermentado) picado — opcional',
          '3 dentes de alho picados',
          '1 colher (sopa) de gengibre picado',
          '1 colher (sopa) de pimenta calabresa em pó ou óleo de pimenta',
          '250 ml de caldo de galinha',
          '1 colher (chá) de shoyu',
          '1 colher (chá) de açúcar',
          '1 colher (sopa) de amido de milho dissolvido em 3 colheres (sopa) de água',
          '1 colher (chá) de pimenta de Sichuan torrada e moída',
          '2 cebolinhas picadas',
          '2 colheres (sopa) de óleo',
        ],
      },
    ],
    steps: [
      'Escalde o tofu em água fervente com uma pitada de sal por 2 minutos e escorra. Isso deixa os cubos mais firmes.',
      'Aqueça o óleo em uma wok ou frigideira grande e frite a carne até ficar sequinha e levemente dourada.',
      'Abaixe o fogo, junte o doubanjiang, o douchi, o alho, o gengibre e a pimenta em pó. Refogue até o óleo ficar vermelho.',
      'Adicione o caldo, o shoyu e o açúcar e deixe ferver.',
      'Acrescente o tofu e, em vez de mexer, empurre delicadamente com as costas da colher para não quebrar os cubos. Cozinhe por 5 minutos.',
      'Engrosse o molho adicionando o amido dissolvido em duas ou três etapas.',
      'Finalize com a pimenta de Sichuan e a cebolinha. Sirva com arroz branco.',
    ],
    tip: 'A pimenta de Sichuan não é picante: ela causa um formigamento na boca, a sensação "má" do málà.',
  },

  'hot-pot': {
    yield: '4 a 6 porções',
    totalTime: '1 h',
    difficulty: 'Média',
    ingredients: [
      {
        title: 'Caldo picante',
        items: [
          '2 litros de caldo de carne ou de frango',
          '100 ml de óleo neutro',
          '3 colheres (sopa) de doubanjiang',
          '15 pimentas vermelhas secas',
          '2 colheres (sopa) de pimenta de Sichuan',
          '3 anises-estrelados e 1 pau de canela',
          '4 fatias de gengibre e 6 dentes de alho',
        ],
      },
      {
        title: 'Para cozinhar na mesa',
        items: [
          'Carne bovina e de cordeiro em fatias finíssimas',
          'Camarões e bolinhas de peixe',
          'Tofu em cubos',
          'Cogumelos (shiitake, shimeji, enoki)',
          'Acelga chinesa e espinafre',
          'Batata em fatias finas e macarrão de batata-doce',
        ],
      },
      {
        title: 'Molho individual',
        items: ['Óleo de gergelim', 'Alho amassado', 'Coentro e cebolinha picados', 'Shoyu e vinagre a gosto'],
      },
    ],
    steps: [
      'Aqueça o óleo em fogo baixo e frite as pimentas secas e a pimenta de Sichuan por 1 a 2 minutos, sem queimar.',
      'Junte o doubanjiang, o gengibre, o alho, o anis e a canela. Refogue por 5 minutos até perfumar.',
      'Adicione o caldo e deixe ferver em fogo baixo por 20 minutos.',
      'Transfira o caldo para uma panela elétrica ou fogareiro no centro da mesa, mantendo uma fervura leve.',
      'Arrume os ingredientes crus em pratos ao redor e prepare uma tigela de molho para cada pessoa.',
      'Cada um cozinha o que quiser: carnes finas levam de 15 a 30 segundos; legumes e tofu, alguns minutos.',
    ],
    tip: 'Use uma panela dividida (yuanyang): de um lado o caldo picante, do outro um caldo suave para quem não gosta de pimenta.',
  },

  xiaolongbao: {
    yield: 'cerca de 24 unidades',
    totalTime: '4 h (inclui geladeira)',
    difficulty: 'Difícil',
    ingredients: [
      {
        title: 'Gelatina de caldo',
        items: ['300 ml de caldo de galinha bem temperado', '10 g de gelatina em pó incolor e sem sabor'],
      },
      {
        title: 'Recheio',
        items: [
          '300 g de carne de porco moída (com um pouco de gordura)',
          '1 colher (sopa) de shoyu',
          '1 colher (sopa) de vinho de arroz Shaoxing (ou saquê)',
          '1 colher (chá) de gengibre ralado',
          '1 colher (chá) de óleo de gergelim',
          '1 colher (chá) de açúcar',
          '½ colher (chá) de sal e pimenta-branca',
        ],
      },
      {
        title: 'Massa',
        items: ['250 g de farinha de trigo', '130 ml de água morna', '1 pitada de sal'],
      },
      {
        title: 'Para servir',
        items: ['Vinagre preto chinês (Zhenjiang)', 'Gengibre em tiras finas'],
      },
    ],
    steps: [
      'Dissolva a gelatina no caldo quente, coloque em um recipiente raso e leve à geladeira por cerca de 3 horas, até firmar.',
      'Misture a carne com os temperos, mexendo sempre no mesmo sentido até ficar pegajosa.',
      'Pique a gelatina em cubinhos e incorpore ao recheio. Mantenha na geladeira.',
      'Misture a farinha, a água e o sal e sove por 10 minutos. Cubra e descanse por 30 minutos.',
      'Divida a massa em 24 bolinhas e abra discos de 8 cm, com as bordas mais finas que o centro.',
      'Coloque 1 colher (sopa) de recheio e feche fazendo de 16 a 18 pregas, girando o disco.',
      'Cozinhe no vapor, sobre folhas de repolho ou papel-manteiga furado, por 8 minutos em fogo alto.',
    ],
    tip: 'Para comer: apoie na colher, faça um furinho, sorva o caldo e depois coma com vinagre e gengibre.',
  },

  lamian: {
    yield: '4 porções',
    totalTime: '3 h',
    difficulty: 'Média',
    ingredients: [
      {
        title: 'Caldo',
        items: [
          '1 kg de músculo bovino',
          '500 g de ossos de boi',
          '3 litros de água',
          '1 pedaço de gengibre amassado',
          '1 anis-estrelado, 1 pau de canela e 2 folhas de louro',
          '1 colher (chá) de pimenta de Sichuan',
          '1 nabo branco (daikon) em fatias finas',
          'Sal a gosto',
        ],
      },
      {
        title: 'Montagem',
        items: [
          '400 g de macarrão fresco de trigo (tipo lámen)',
          'Coentro e cebolinha picados',
          'Óleo de pimenta a gosto',
        ],
      },
    ],
    steps: [
      'Deixe a carne e os ossos de molho em água fria por 1 hora para retirar o sangue.',
      'Escalde-os por 5 minutos em água fervente, descarte a água e lave.',
      'Cozinhe a carne e os ossos nos 3 litros de água com gengibre e especiarias, em fogo baixo, por 2h30, retirando a espuma.',
      'Retire a carne, espere amornar e corte em fatias finas.',
      'Coe o caldo, adicione o nabo e cozinhe por 15 minutos. Acerte o sal.',
      'Cozinhe o macarrão, divida em tigelas e cubra com o caldo, o nabo e a carne.',
      'Finalize com óleo de pimenta, coentro e cebolinha.',
    ],
    tip: 'Em Lanzhou, a tigela perfeita segue a regra: caldo claro, nabo branco, pimenta vermelha, ervas verdes e macarrão amarelo. Puxar a massa à mão exige muita prática, por isso usamos macarrão fresco.',
  },

  jiaozi: {
    yield: 'cerca de 40 unidades',
    totalTime: '1h30',
    difficulty: 'Média',
    ingredients: [
      {
        title: 'Massa',
        items: ['400 g de farinha de trigo', '200 ml de água fria', '1 pitada de sal'],
      },
      {
        title: 'Recheio',
        items: [
          '300 g de carne de porco moída',
          '200 g de acelga chinesa picada bem fininha',
          '1 colher (chá) de sal (para a acelga)',
          '2 colheres (sopa) de shoyu',
          '1 colher (sopa) de vinho de arroz Shaoxing',
          '1 colher (sopa) de gengibre ralado',
          '2 cebolinhas picadas',
          '1 colher (sopa) de óleo de gergelim',
        ],
      },
      {
        title: 'Molho',
        items: ['Vinagre preto chinês', 'Shoyu', 'Alho picado', 'Óleo de pimenta'],
      },
    ],
    steps: [
      'Misture a farinha, o sal e a água e sove por 10 minutos. Cubra e descanse por 30 minutos.',
      'Polvilhe sal sobre a acelga, espere 15 minutos e esprema bem para retirar a água.',
      'Misture a carne com os temperos, sempre no mesmo sentido, e depois incorpore a acelga.',
      'Faça um rolo com a massa, corte pedaços de cerca de 10 g e abra discos de 8 cm.',
      'Recheie, dobre ao meio e feche apertando as bordas com pequenas pregas.',
      'Cozinhe em bastante água fervente. Quando voltar a ferver, junte 1 xícara de água fria. Repita mais duas vezes.',
      'Estão prontos quando flutuarem e ficarem estufados. Sirva com o molho.',
    ],
    tip: 'Congele os jiaozi crus em uma bandeja, separados, e depois guarde em saco: dá para cozinhar direto do congelador.',
  },

  'char-siu': {
    yield: '4 porções',
    totalTime: '4 h de marinada + 1 h',
    difficulty: 'Fácil',
    ingredients: [
      {
        title: 'Carne',
        items: ['800 g de copa-lombo ou sobrepaleta suína, em tiras de 5 cm de espessura'],
      },
      {
        title: 'Marinada',
        items: [
          '3 colheres (sopa) de molho hoisin',
          '2 colheres (sopa) de shoyu claro',
          '2 colheres (sopa) de mel',
          '1 colher (sopa) de vinho de arroz Shaoxing',
          '1 colher (sopa) de açúcar mascavo',
          '1 colher (chá) de cinco especiarias chinesas',
          '2 dentes de alho ralados',
          '1 colher (sopa) de tofu fermentado vermelho — opcional, dá a cor típica',
        ],
      },
      {
        title: 'Para pincelar',
        items: ['2 colheres (sopa) de mel'],
      },
    ],
    steps: [
      'Misture os ingredientes da marinada e separe 3 colheres (sopa) para pincelar depois.',
      'Cubra a carne com o restante e deixe na geladeira por no mínimo 4 horas, de preferência de um dia para o outro.',
      'Forre uma assadeira com papel-alumínio, coloque um pouco de água no fundo e uma grade por cima.',
      'Asse a carne sobre a grade a 200 °C por 25 minutos.',
      'Vire os pedaços, pincele com a marinada reservada e asse por mais 20 minutos.',
      'Pincele com o mel e leve ao grill por 3 a 5 minutos, até caramelizar, sem deixar queimar.',
      'Descanse por 10 minutos, fatie e sirva com arroz ou como recheio de pãozinho no vapor.',
    ],
  },
}
