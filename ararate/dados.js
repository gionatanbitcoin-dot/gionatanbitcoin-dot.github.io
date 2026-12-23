/* Ararate Colinas: ementa e vídeos. É o único ficheiro a alterar para mudar pratos, preços ou vídeos;
   o site (index.html) e o menu em vídeo (menu.html) leem ambos daqui.
   Ementa e preços: convitesdavila.pt/ararate-odivelas, consultado a 23 de dezembro de 2026.
   reel: true põe o prato no menu em vídeo; os outros aparecem só na ementa escrita. */
window.DADOS = (function () {
  'use strict';
  var V = 'https://videos.pexels.com/video-files/', I = 'https://images.pexels.com/videos/';
  function v(nome, mp4, img, autor) {
    var id = mp4.split('/')[0];
    return { nome: nome, mp4: V + mp4 + '.mp4', img: I + id + '/' + (img || 'pexels-photo-' + id) + '.jpeg?auto=compress&cs=tinysrgb&fit=crop', autor: autor, fonte: 'https://www.pexels.com/video/' + id + '/' };
  }

  /* Montagem de fotografias (licença livre), para pratos sem vídeo. ft(imagem, autor, licença, página de origem, enquadramento) */
  var CC = { 'CC BY 2.0': 'by/2.0/', 'CC BY-SA 2.0': 'by-sa/2.0/', 'CC BY-SA 3.0': 'by-sa/3.0/', 'CC BY-SA 4.0': 'by-sa/4.0/' };
  function ft(src, autor, lic, fonte, pos) {
    if (src.indexOf('http')) src = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/' + src + '/960px-' + src.split('/').pop();
    return { src: src, autor: autor, lic: lic, licUrl: CC[lic] ? 'https://creativecommons.org/licenses/' + CC[lic] : 'https://creativecommons.org/publicdomain/zero/1.0/', fonte: fonte.indexOf('http') ? 'https://commons.wikimedia.org/wiki/File:' + fonte : fonte, pos: pos };
  }
  function fotos(nome, lista) { return { nome: nome, fotos: lista }; }

  /* Vídeos de banco (Pexels, uso comercial livre). Ilustram o tipo de prato; não são os da casa. */
  var VIDEOS = {
    brasas: v('Espetadas sobre as brasas', '34355143/14554564_720_1280_60fps', '', 'Evgenij Mikhailov'),
    espetada: v('Espetada de perto', '32383568/13812601_720_1280_30fps', '', 'Wolf Art'),
    fumo: v('Espetadas a fumegar', '41319310/17711030_720_1280_30fps', 'lamb-skewers-nanjing--41319310', 'Cheng Shi Song'),
    gema: v('Pão com gema de ovo', '6419898/6419898-hd_720_1280_30fps', 'jewish-cuisine-shakshuka-6419898', 'Polina Tankilevitch'),
    khachapuri: v('Khachapuri', '38236559/16235743_720_1280_30fps', '', 'Meryemce'),
    paoLavash: fotos('Lavash', [
      ft('https://live.staticflickr.com/2725/4444275978_970b8b09ee_b.jpg', 'Ewan-M', 'CC BY-SA 2.0', 'https://www.flickr.com/photos/55935853@N00/4444275978', '30% center'),
      ft('4/43/Fabrication_du_lavash_%C3%A0_Noravank_%286%29.jpg', 'Ji-Elle', 'CC BY-SA 4.0', 'Fabrication_du_lavash_à_Noravank_(6).jpg'),
      ft('https://live.staticflickr.com/2725/4444275978_970b8b09ee_b.jpg', 'Ewan-M', 'CC BY-SA 2.0', 'https://www.flickr.com/photos/55935853@N00/4444275978', '72% center')]),
    khinkali: v('Khinkali e vinho', '34317033/14537787_720_1280_60fps', '', 'Evgenij Mikhailov'),
    abobora: v('Sopa de abóbora', '6856846/6856846-hd_720_1366_25fps', '', 'cottonbro studio'),
    salada: v('Salada de legumes', '7601416/7601416-hd_720_1280_24fps', '', 'Los Muertos Crew'),
    roma: v('Bagos de romã', '5944930/5944930-hd_1080_1920_25fps', '', 'Any Lane'),
    grao: v('Puré de grão-de-bico', '35703992/15132249_720_1280_50fps', 'bell-pepper-breakfast-carrots-chickpeas-35703992', 'Paul Seling'),
    legumes: v('Legumes na grelha', '37296888/15799020_720_1280_30fps', '', 'Marcelo Benzuca'),
    ensopado: v('Ensopado de carne', '12920456/12920456-hd_720_1280_25fps', '4k-video-gourmet-steak-wooden-spoon-12920456', '宇航 钱'),
    mesa: v('Mesa cheia para partilhar', '36578304/15509331_1080_1920_60fps', 'ramadan-ramadan-food-shared-meal-shared-moment-36578304', 'Orhan Pergel'),
    mel: v('Bolo de mel', '34164477/14483907_720_1280_24fps', 'beanokio-cafe-coffee-shop-honey-cake-34164477', 'Airam Dato-on'),
    pakhlava: v('Baklava', '37331203/15811762_720_1280_25fps', '', 'Murat Bilgin'),
    choux: v('Massa choux com chocolate', '30900524/13210609_720_1280_30fps', '', 'Nadin Sh'),
    gelado: v('Taça de gelado', '12662121/12662121-hd_720_1366_50fps', '', 'ahmet hamdi'),
    vinho: v('Vinho tinto a ser servido', '28245283/12338560_720_1280_30fps', 'beverage-gourment-restaurant-wine-28245283', 'Amar Preciado'),
    rolinhos: v('Rolinhos de beringela e entradas georgianas', '34174965/14487852_720_1280_60fps', '', 'Evgenij Mikhailov'),
    cacarola: v('Grão-de-bico em caçarola de barro', '39317573/16730096_1080_1920_30fps', 'food-guanchinche-local-tenerife-39317573', 'Atlantic Ambience'),
    lavash: v('Carne a ser posta em pão fino', '34641821/14682629_720_1280_30fps', '', 'Ozan Çelik'),
    picada: v('Espetadas de carne picada', '35038885/14842479_720_1280_30fps', '', 'Robin Ramnarain'),
    travessa: v('Espetadas a grelhar', '37040706/15691896_720_1280_30fps', '', 'Mohamed Olwy'),
    cogumelos: v('Cogumelos na grelha', '7847286/7847286-hd_1280_720_25fps', '', 'Maksim Darling'),
    jinguyalov: fotos('Jinguyalov khatz', [
      ft('e/e4/Zhingyalov_hats.jpg', 'Արարատ Թրվանց', 'CC BY-SA 4.0', 'Zhingyalov_hats.jpg', '35% center'),
      ft('e/e4/Zhingyalov_hats.jpg', 'Արարատ Թրվանց', 'CC BY-SA 4.0', 'Zhingyalov_hats.jpg', '62% center')]),
    dolma: fotos('Dolmá', [
      ft('https://live.staticflickr.com/1025/617731809_6ff419f673_b.jpg', 'notphilatall', 'CC BY-SA 2.0', 'https://www.flickr.com/photos/8517358@N08/617731809'),
      ft('https://upload.wikimedia.org/wikipedia/commons/9/9e/Armenian_dolma.jpeg', 'ArmOvak', 'CC BY-SA 3.0', 'Armenian_dolma.jpeg'),
      ft('a/a7/Dolma_Festival%2C_Hnaberd_%281%29.jpg', 'Armineaghayan', 'CC BY-SA 4.0', 'Dolma_Festival,_Hnaberd_(1).jpg')]),
    gata: fotos('Gata', [
      ft('9/9e/Suikerbrood_van_Geghard._-_Armenia.jpg', 'Rita Willaert', 'CC BY 2.0', 'Suikerbrood_van_Geghard._-_Armenia.jpg', '30% center'),
      ft('9/9e/Suikerbrood_van_Geghard._-_Armenia.jpg', 'Rita Willaert', 'CC BY 2.0', 'Suikerbrood_van_Geghard._-_Armenia.jpg', '75% center')])
  };

  VIDEOS.picada.ate = 5.5;   /* a seguir aparecem asas de frango */
  VIDEOS.grao.ate = 5;       /* a seguir só se veem cenouras */
  VIDEOS.choux.ate = 7;      /* no fim a sobremesa já está desfeita */
  VIDEOS.cacarola.zoom = 1.55; VIDEOS.cacarola.origem = '45% 82%'; /* aproxima para deixar de fora uma marca ao fundo */

  var P = 'Pão e couvert', S = 'Sopas e saladas', F = 'Entradas frias', Q = 'Entradas quentes', M = 'Pratos principais', K = 'Khorovats', D = 'Sobremesas', W = 'Vinhos';
  var GUARN = ' Sobre lavash, com salada mista ou batata assada no carvão.';
  var PRATOS = [
    { id: 'khachapuri-barco', cat: P, name: 'Khachapuri barco', desc: 'Pão em forma de barco com queijo, gema de ovo e manteiga. Receita georgiana, de Adjara.', price: 13, video: 'gema', reel: true, veg: true, estreia: true, share: true },
    { id: 'khachapuri', cat: P, name: 'Khachapuri', desc: 'Pão georgiano de massa tenra, com um recheio generoso de queijo.', price: 14, video: 'khachapuri', reel: true, veg: true, share: true },
    { id: 'jingyalov', cat: P, name: 'Jinguyalov khatz', desc: 'Pão achatado arménio, recheado com 10 a 12 ervas e verduras picadas. Mini: 7 €.', price: 14, video: 'jinguyalov', reel: true, veg: true, share: true },
    { id: 'lavash', cat: P, name: 'Lavash', desc: 'O pão arménio: muito fino, tradicionalmente cozido no tonir, um forno de barro.', price: 3.5, video: 'paoLavash', reel: true, veg: true },
    { id: 'surpresas', cat: P, name: 'Três surpresas do chef', desc: 'Couvert com três molhos ou patés à escolha do chef e lavash crocante.', price: 4.5 },
    { id: 'pastel-borrego', cat: P, name: 'Pastel com borrego', desc: 'Recheado com borrego picado, cebola e coentros.', price: 15.5, meat: true },
    { id: 'cesto-pao', cat: P, name: 'Cesto de pão caseiro', desc: 'Pão de fabrico próprio.', price: 3.5, veg: true },
    { id: 'lavash-crocante', cat: P, name: 'Lavash crocante', desc: '', price: 2, veg: true },

    { id: 'sopa-abobora', cat: S, name: 'Sopa de abóbora', desc: 'Com natas, azeite, alho, sementes de abóbora e hortelã.', price: 5, video: 'abobora', reel: true, veg: true },
    { id: 'choban', cat: S, name: 'Choban', desc: 'Salada do pastor: tomate, pepino, pimentos, cebola e ervas aromáticas.', price: 9.5, video: 'salada', reel: true, veg: true },
    { id: 'aveluk', cat: S, name: 'Aveluk', desc: 'Azeda selvagem, à moda arménia, com cebola, especiarias, romã e nozes.', price: 7.5, video: 'roma', reel: true, veg: true },
    { id: 'sopa-feijao', cat: S, name: 'Sopa de feijão', desc: 'Feijão encarnado com manteiga, alho, salsa, coentros e manjericão-roxo.', price: 5.5, veg: true },
    { id: 'creme-cogumelos', cat: S, name: 'Creme de cogumelos', desc: 'Cogumelos de Paris e porcini, com natas.', price: 6.5, veg: true },
    { id: 'salada-coracoes', cat: S, name: 'Salada morna de corações de frango', desc: 'Tomate, cebola roxa, romã, coentros e malagueta.', price: 11.5, meat: true },
    { id: 'salada-beterraba', cat: S, name: 'Salada de beterraba e queijo caseiro', desc: 'Beterraba assada em forno a lenha e fumada, alface e ervas aromáticas.', price: 12, veg: true },

    { id: 'pate-grao', cat: F, name: 'Paté de grão-de-bico', desc: 'Com azeite, tomate seco e especiarias.', price: 6.5, video: 'grao', reel: true, veg: true, share: true },
    { id: 'rolinhos', cat: F, name: 'Rolinhos de beringela', desc: 'Beringela assada com queijo cremoso, nozes, alho e coentros.', price: 6.5, video: 'rolinhos', reel: true, veg: true, share: true },
    { id: 'satsivi', cat: F, name: 'Satsivi', desc: 'Peru cozinhado a baixa temperatura, em molho de nozes, alho e especiarias do Cáucaso. Servido frio.', price: 9.5, meat: true },
    { id: 'caviar-beringela', cat: F, name: 'Caviar de beringela', desc: 'Beringelas e pimentos grelhados no carvão e esmagados. Com pão caseiro.', price: 8, veg: true },
    { id: 'queijo-ervas', cat: F, name: 'Queijo e ervas aromáticas', desc: 'Queijo de fabrico próprio, salsa e coentros frescos.', price: 7.5, veg: true },
    { id: 'salmao', cat: F, name: 'Salmão de salga ligeira', desc: 'Fatias finas, salgadas na casa e servidas com manteiga.', price: 10.5 },
    { id: 'charcutaria', cat: F, name: 'Tábua de charcutaria tradicional', desc: 'Peito de pato, língua de vaca e basturma de fabrico próprio, com sudjuk.', price: 16.5, meat: true, share: true },
    { id: 'tnakan', cat: F, name: 'Tnakan ttu', desc: 'Pickles caseiros arménios, com os legumes da época.', price: 7, veg: true },

    { id: 'dolma', cat: Q, name: 'Dolmá', desc: 'Folhas de videira com vitelão, arroz e ervas, e molho de matzun com alho. Meia dose: 13 €.', price: 21, video: 'dolma', reel: true, meat: true, estreia: true, share: true },
    { id: 'khinkali', cat: Q, name: 'Khinkali', un: 'por unidade', desc: 'Trouxinhas moldadas à mão: borrego, porco e vitela, ou abóbora e espinafres. Mínimo de 3.', price: 2.85, video: 'khinkali', reel: true, meat: true, share: true },
    { id: 'hamest', cat: Q, name: 'Hamest tatý', desc: 'Beringela, tomate e pimentos grelhados no carvão, com manteiga clarificada e coentros.', price: 11.5, video: 'legumes', reel: true, veg: true },
    { id: 'kharissa', cat: Q, name: 'Kharissá', desc: 'Trigo e frango em cozedura lenta, até ficarem cremosos. Servido com manteiga.', price: 8.9, meat: true },
    { id: 'chacapuli', cat: Q, name: 'Chacapuli', desc: 'Borrego estufado com vinho branco, estragão, ervas e alho. Com pão.', price: 12.5, meat: true },
    { id: 'pate-veado', cat: Q, name: 'Paté de grão-de-bico com veado na brasa', desc: 'Com tomate seco e azeite picante.', price: 14.5, meat: true },
    { id: 'pate-camarao', cat: Q, name: 'Paté de grão-de-bico com camarão', desc: 'Camarão na brasa, estragão, azeite picante e crocante de parmesão.', price: 17 },
    { id: 'tjvjik', cat: Q, name: 'Tjvjik', desc: 'Miúdos de borrego estufados com cebola e tomate. Com pão.', price: 11, meat: true },

    { id: 'khashlama', cat: M, name: 'Khashlama', desc: 'Vitelão estufado nos próprios sucos, com batata, pimentos, tomate e coentros.', price: 19.5, video: 'ensopado', reel: true, meat: true },
    { id: 'putukh', cat: M, name: 'Putukh', desc: 'Ensopado de borrego com grão-de-bico, em caçarola de barro tapada com pão. Meia dose: 12 €.', price: 21, video: 'cacarola', reel: true, meat: true },
    { id: 'khurdjin', cat: M, name: 'Khurdjin', desc: 'Borrego ou vitelão com legumes, envolvido em lavash e assado no forno.', price: 22, video: 'lavash', reel: true, meat: true },
    { id: 'borrego-farro', cat: M, name: 'Borrego com trigo farro', desc: 'Alcatra marinada 24 a 36 horas e cozinhada a baixa temperatura, com farro e cogumelos.', price: 22.5, meat: true },
    { id: 'veado', cat: M, name: 'Lombo de veado', desc: 'Com funcho, alho-francês crocante e creme de rábano-picante.', price: 22.5, meat: true },
    { id: 'robalo', cat: M, name: 'Robalo', desc: 'Filete sem espinhas, puré de batata roxa e molho de cenoura e gengibre.', price: 17 },
    { id: 'vieiras', cat: M, name: 'Vieiras e camarão', desc: 'Vieiras na concha, com camarão grelhado.', price: 18.5 },

    { id: 'kh-vitelao', cat: K, name: 'Khorovats de vitelão', desc: 'Espetada de vitelão no carvão.' + GUARN, price: 21, video: 'espetada', reel: true, meat: true, featured: true, estreia: true },
    { id: 'kh-borrego', cat: K, name: 'Khorovats de borrego', desc: 'Espetada de borrego no carvão.' + GUARN, price: 21, video: 'fumo', reel: true, meat: true },
    { id: 'kh-frango', cat: K, name: 'Khorovats de frango', desc: 'Espetada de frango no carvão.' + GUARN, price: 15.5, video: 'brasas', reel: true, meat: true },
    { id: 'khabab-borrego', cat: K, name: 'Khabab de borrego', desc: 'Espetada de borrego picado.' + GUARN, price: 17, video: 'picada', reel: true, meat: true },
    { id: 'selecao-1', cat: K, name: 'Seleção I', desc: 'Quatro espetadas para 2 a 4 pessoas, com batata, salada e dois molhos.', price: 69, video: 'mesa', reel: true, meat: true, share: true, grupo: true },
    { id: 'selecao-2', cat: K, name: 'Seleção II', desc: 'Quatro espetadas para 2 a 4 pessoas, com costeletas de borrego e cogumelos.', price: 72, video: 'travessa', meat: true, share: true, reel: true, grupo: true },
    { id: 'kh-costeletas', cat: K, name: 'Khorovats de costeletas de borrego', desc: 'Costeletas no carvão.' + GUARN, price: 26, meat: true },
    { id: 'kh-porco', cat: K, name: 'Khorovats de porco', desc: 'Espetada de porco no carvão.' + GUARN, price: 17, meat: true },
    { id: 'khabab-frango', cat: K, name: 'Khabab de frango', desc: 'Espetada de frango picado.' + GUARN, price: 16, meat: true },
    { id: 'cogumelos', cat: K, name: 'Espetada de cogumelos', desc: 'Grelhada no carvão, sobre lavash.', price: 10, video: 'cogumelos', reel: true, veg: true },
    { id: 'salada-mista', cat: K, name: 'Salada mista', desc: '', price: 5, veg: true },
    { id: 'batata', cat: K, name: 'Espetada de batata no carvão', desc: '', price: 5, veg: true },
    { id: 'adjika', cat: K, name: 'Molho adjika', un: '150 g', desc: '', price: 5 },
    { id: 'molhos', cat: K, name: 'Molho de iogurte ou de tomate', desc: '', price: 1.5 },

    { id: 'pakhlava', cat: D, name: 'Pakhlava', desc: 'Camadas finas com nozes, canela e cravinho, regadas com calda de mel.', price: 7.5, video: 'pakhlava', reel: true, sweet: true, estreia: true },
    { id: 'bolo-mel', cat: D, name: 'Bolo de mel', desc: 'Muitas camadas finas de massa de mel e creme de natas.', price: 7, video: 'mel', reel: true, sweet: true },
    { id: 'gata', cat: D, name: 'Gata', desc: 'Doce arménio de massa folhada, com recheio de manteiga e açúcar.', price: 7, video: 'gata', reel: true, sweet: true },
    { id: 'eclair', cat: D, name: 'Éclair', desc: 'Três, pequenos, com natas, leite condensado cozido e baunilha.', price: 8, video: 'choux', reel: true, sweet: true },
    { id: 'gelado', cat: D, name: 'Gelado caseiro', un: 'por bola', desc: 'Baunilha, chocolate ou limão.', price: 3, video: 'gelado', reel: true, sweet: true },
    { id: 'trilogia', cat: D, name: 'Trilogia de sabores', desc: 'Bolo de mel, pakhlava e éclair.', price: 7, sweet: true },
    { id: 'merengue', cat: D, name: 'Torta de merengue', desc: 'Com creme de natas e groselhas vermelhas.', price: 6.5, sweet: true },
    { id: 'doce-casa', cat: D, name: 'Doce da casa', desc: 'Creme de natas com baunilha, frutos vermelhos e manga.', price: 8, sweet: true },
    { id: 'sudjukh', cat: D, name: 'Sudjukh doce', desc: 'Nozes numa cobertura de xarope de amora, trigo, caramelo e cravinho.', price: 7, sweet: true },

    { id: 'vinhos', cat: W, name: 'Vinhos arménios', desc: 'Orange em talha, vinho de romã e espumante. Pede a carta para ver os que há hoje.', price: null, video: 'vinho', reel: true, drink: true }
  ];

  return {
    CATS: [P, S, F, Q, M, K, D, W],
    VIDEOS: VIDEOS, PRATOS: PRATOS,
    /* o que vem em cada seleção de espetadas */
    SELECOES: [['Khorovats de vitelão', 1, 1], ['Khorovats de porco', 1, 0], ['Khorovats de frango', 0, 1], ['Costeletas de borrego', 0, 1], ['Khabab de frango', 1, 0], ['Khabab de borrego', 1, 0], ['Espetada de cogumelos', 0, 1], ['Duas doses de batata no carvão', 1, 1], ['Salada mista', 1, 1], ['Molhos de tomate e de iogurte', 1, 1]],
    LOGO: '<span class="lg"><svg class="mt" viewBox="0 0 694 246" aria-hidden="true"><path fill="currentColor" d="M0 245L20 232L40 207L50 187L85 147L105 119L125 92L140 82L155 89L180 112L195 137L230 175L275 155L315 119L355 72L380 42L400 12L415 0L435 9L465 27L490 50L520 57L540 79L585 127L605 142L613 182L635 210L693 245H653L625 227L607 207L603 187L580 169L550 140L518 115L490 111L460 89L418 71L400 83L380 107L335 147L285 185L237 205L210 179L180 149L153 134L135 142L105 169L60 212L48 232L32 245Z"/></svg><span>ararate</span></span>',
    TEL: '+351 965 872 132',
    RESERVA: 'https://reservation.dish.co/widget/hydra-68523810-c8b4-11ec-8c8a-2deb9c570939',
    INSTAGRAM: 'https://www.instagram.com/restaurante.ararate/',
    MAPA: 'https://www.google.com/maps/search/?api=1&query=Ararate%20Colinas%2C%20Pra%C3%A7a%20Cidade%20de%20Odivelas%209A%2C%202675-639%20Odivelas',
    preco: function (x) { return x ? new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(x) : ''; },
    CREDITOS: Object.keys(VIDEOS).reduce(function (r, k) {
      var x = VIDEOS[k]; if (!x.fotos) return r.concat(x);
      return r.concat(x.fotos.filter(function (f, i) { return f.autor && x.fotos.findIndex(function (g) { return g.fonte === f.fonte; }) === i; }).map(function (f) { return { nome: x.nome, autor: f.autor, lic: f.lic, licUrl: f.licUrl, fonte: f.fonte }; }));
    }, []),
    img: function (key, w, h) { return VIDEOS[key] && VIDEOS[key].fotos ? VIDEOS[key].fotos[0].src : VIDEOS[key] ? VIDEOS[key].img + '&w=' + w + '&h=' + h : ''; }
  };
})();
