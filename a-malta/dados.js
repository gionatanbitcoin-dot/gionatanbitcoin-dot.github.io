/* A Malta: ementa e vídeos. É o único ficheiro a alterar para mudar pratos, preços ou vídeos;
   o site (index.html) e o menu em vídeo (menu.html) leem ambos daqui. */
window.MALTA = (function () {
  'use strict';
  var V = 'https://videos.pexels.com/video-files/', I = 'https://images.pexels.com/videos/';
  function v(nome, mp4, img, autor) {
    var id = mp4.split('/')[0];
    return { nome: nome, mp4: V + mp4 + '.mp4', img: I + id + '/' + (img || 'pexels-photo-' + id) + '.jpeg?auto=compress&cs=tinysrgb&fit=crop', autor: autor, fonte: 'https://www.pexels.com/video/' + id + '/' };
  }

  /* Vídeos de banco (Pexels, uso comercial livre). Ilustram o tipo de prato; não são os pratos da casa. */
  var VIDEOS = {
    'ribs-chama': v('Costela flamejada', '35517091/15047401_1080_1920_25fps', '', 'Nadin Sh'),
    ribs: v('Costela glaceada', '35517092/15047395_1080_1920_25fps', '', 'Nadin Sh'),
    'ribs-tabua': v('Costela na tábua', '34228444/14506633_1080_1920_60fps', '', 'Evgenij Mikhailov'),
    maminha: v('Carne a ser fatiada', '7613574/7613574-hd_720_1280_24fps', 'food-on-the-table-food-prep-food-preparation-foodie-7613574', 'Los Muertos Crew'),
    picanha: v('Carne fatiada na tábua', '35383193/14991811_1080_1920_30fps', '', 'Ro Man'),
    'corte-carne': v('Chef a cortar carne', '39895902/17018588_1080_1920_30fps', '', 'Alexander Mass'),
    moqueca: v('Ensopado de peixe', '35629815/15099491_1080_1920_30fps', '', 'Mallesh Baithi'),
    caesar: v('Salada caesar', '34174980/14487810_1080_1920_60fps', '', 'Evgenij Mikhailov'),
    'burger-maos': v('Hambúrguer nas mãos', '19107070/19107070-hd_720_1280_30fps', 'burgers-19107070', 'The Castlebar'),
    'burger-queijo': v('Hambúrguer com queijo derretido', '19121680/19121680-hd_720_1280_30fps', '', 'Kuiyibo Campos'),
    'burger-bacon': v('Hambúrguer com bacon e batatas', '29093927/12570659_1080_1920_30fps', '', 'Lucas Porras'),
    'burger-frango': v('Hambúrguer de frango', '20416794/20416794-hd_720_1280_24fps', '', 'Agustina Tolosa'),
    'burger-meio': v('Hambúrguer cortado ao meio', '19302688/19302688-hd_720_1280_25fps', '', 'The Castlebar'),
    'mini-burgers': v('Mini hambúrgueres', '8477403/8477403-hd_720_1280_24fps', 'bbq-beef-beer-bread-8477403', 'Los Muertos Crew'),
    bolinhas: v('Fritos de mozzarella', '35517101/15047417_1080_1920_25fps', '', 'Nadin Sh'),
    petiscos: v('Fritos a serem molhados', '40304297/17216310_1080_1920_30fps', 'bitterballen-dutch-food-kroketten-40304297', 'Anh Nguyen'),
    'petiscos-perto': v('Fritos de perto', '40304285/17216328_1080_1920_30fps', 'bitterballen-dutch-food-kroketten-40304285', 'Anh Nguyen'),
    'frango-crocante': v('Frango crocante', '9829921/9829921-hd_720_1280_25fps', '4k-video-chicken-breast-filet-fried-gourmet-9829921', '宇航 钱'),
    nuggets: v('Frango panado com molho', '36712863/15561012_1080_1920_25fps', '', 'Max Griss'),
    'batata-queijo': v('Batatas com queijo', '41189328/17642662_1080_1920_30fps', '', 'Umar Saudagar'),
    'batata-molho': v('Batatas com molho a cair', '18904823/18904823-hd_720_1280_24fps', 'background-bake-baker-bakery-18904823', 'Abdulrahman Mobaraki'),
    pao: v('Pão a ser cortado', '36825699/15602675_1080_1920_25fps', '', 'Max Griss'),
    maracuja: v('Maracujá fresco', '5945031/5945031-hd_1080_1920_25fps', '', 'Any Lane'),
    brownie: v('Brownie com gelado', '36504178/15478967_1080_1920_30fps', '', 'Click In Awe'),
    gelado: v('Taça de gelado', '12662121/12662121-hd_720_1366_50fps', '', 'ahmet hamdi'),
    caipirinha: v('Cocktail de lima', '5501754/5501754-hd_1080_1920_30fps', '', 'Natasha Filippovskaya'),
    mojito: v('Mojito', '5230365/5230365-hd_720_1280_25fps', 'alchohol-beverage-beverages-cocktail-bar-5230365', 'Denys Gromov'),
    'frutos-vermelhos': v('Cocktails ao balcão', '29532479/12712687_1080_1920_30fps', '', 'Clément Proust'),
    cerveja: v('Cerveja a ser tirada', '5847920/5847920-hd_720_1280_30fps', 'bar-bartender-beer-beer-cap-5847920', 'Pavel Danilyuk'),
    sangria: v('Fruta no copo', '7185875/7185875-hd_720_1280_30fps', 'antioxidant-balanced-diet-berry-beverage-7185875', 'Nataliya Vaitkevich'),
    citrinos: v('Citrinos a serem espremidos', '35054297/14849512_1080_1920_60fps', '', 'Rahime Gül'),
    cafe: v('Café a ser tirado', '5095328/5095328-hd_1080_1920_25fps', '', 'cottonbro studio'),
    vinho: v('Vinho tinto a ser servido', '28245283/12338561_1080_1920_30fps', 'beverage-gourment-restaurant-wine-28245283', 'Amar Preciado')
  };

  /* Pratos que aparecem no menu em vídeo. Sem "video", o prato mostra um cartão tipográfico. */
  var PRATOS = [
    { id: 'rod-malta', cat: 'Rodízios', name: 'Rodízio A Malta', desc: 'Pão da casa, flor de cebola, batatas com cheddar e costela, pastéis de 3 queijos e de costela, anéis de cebola, palitos de mozzarella, coxinhas de frango na chapa e mini hambúrgueres.', price: 16.9, video: 'petiscos-perto', meat: true, share: true },
    { id: 'rod-especial', cat: 'Rodízios', name: 'Rodízio Especial', desc: 'Pão da casa, flor de cebola, batatas com cheddar e costela, costela de porco, maminha, arroz, feijão preto, pastéis de 3 queijos e de costela, anéis de cebola e palitos de mozzarella.', price: 21.75, video: 'ribs-tabua', meat: true, share: true },
    { id: 'rod-premium', cat: 'Rodízios', name: 'Rodízio Premium', desc: 'Tudo o que vem no Especial, mais picanha.', price: 24.9, video: 'corte-carne', meat: true, share: true },
    { id: 'rod-criancas', cat: 'Rodízios', name: 'Rodízio crianças', desc: 'Dos 4 aos 10 anos.', price: 12.9, kids: true },

    { id: 'pao', cat: 'Entradas', name: 'Pão da casa', desc: '', price: 2.5, video: 'pao', veg: true },
    { id: 'onion-flower', cat: 'Entradas', name: 'Onion flower', desc: 'Flor de cebola panada com molho cocktail.', price: 9.9, veg: true, share: true },
    { id: 'onion-rings', cat: 'Entradas', name: 'Onion rings', un: '10 un', desc: 'Aros de cebola com molho cocktail.', price: 7.9, veg: true, share: true },
    { id: 'coxinhas', cat: 'Entradas', name: 'Coxinhas da malta', un: '4 un', desc: 'Coxinhas de frango com catupiry, na chapa.', price: 9.9, meat: true },
    { id: 'pasteis', cat: 'Entradas', name: 'Pastéis da malta', un: '4 un', desc: 'Ribs, frango ou 3 queijos.', price: 9.9 },
    { id: 'malta-snack', cat: 'Entradas', name: 'Malta snack', un: '6 un', desc: 'Palitos de queijo mozzarella com geleia de pimenta.', price: 7.9, video: 'bolinhas', veg: true, hot: true },
    { id: 'crispy-chicken', cat: 'Entradas', name: 'Crispy chicken', un: '6 un', desc: 'Tirinhas de frango empanado com molhos.', price: 9.9, video: 'frango-crocante', meat: true },
    { id: 'maltatas-bacon', cat: 'Entradas', name: 'Maltatas bacon', desc: 'Batatas com cheddar e bacon.', price: 9.9, video: 'batata-queijo', meat: true },
    { id: 'maltatas-ribs', cat: 'Entradas', name: 'Maltatas ribs', desc: 'Batatas com cheddar e ribs.', price: 9.9, video: 'batata-molho', meat: true, share: true },
    { id: 'malta-experience', cat: 'Entradas', name: 'Malta experience', un: '12 un', desc: 'Tábua de petiscos com molhos.', price: 17.9, video: 'petiscos', share: true },

    { id: 'ribs-malta', cat: 'Do chef', name: 'Ribs da malta', desc: 'Costela de porco com fritas e arroz. Barbecue, cream cheese ou mostarda e mel.', price: 22.9, video: 'ribs', meat: true, featured: true },
    { id: 'maminha', cat: 'Do chef', name: 'Maminha', desc: 'Maminha acompanhada de arroz e batata frita.', price: 16.9, video: 'maminha', meat: true },
    { id: 'picanha-cheese', cat: 'Do chef', name: 'Picanha cheese', desc: 'Picanha acompanhada de batatas ao murro e queijo coalho.', price: 24.9, video: 'picanha', meat: true },
    { id: 'parmegiana', cat: 'Do chef', name: 'Frango à parmegiana', desc: 'Parmegiana de frango com batatas fritas e arroz.', price: 16.9, meat: true },
    { id: 'moqueca', cat: 'Do chef', name: 'Moqueca de peixe', desc: 'Ensopado de filés de peixe com arroz.', price: 22.9, video: 'moqueca' },
    { id: 'caesar', cat: 'Do chef', name: 'Salada caesar', desc: 'Alface, croutons, frango, molho caesar e queijo parmesão.', price: 13.9, video: 'caesar', meat: true },

    { id: 'chicken-honey', cat: 'Hambúrgueres', name: 'Chicken honey', desc: 'Frango crocante, mel, queijo coalho, bacon, alface, tomate e molho da malta.', price: 15.9, video: 'burger-frango', meat: true },
    { id: 'malta-supreme', cat: 'Hambúrgueres', name: 'Malta supreme', desc: 'Carne, maionese de alho, cheddar, bacon, alface e tomate.', price: 15.9, video: 'burger-bacon', meat: true },
    { id: 'malta-burguer', cat: 'Hambúrgueres', name: 'Malta burguer', desc: 'Carne, maionese de alho, cheddar e mozzarella, acompanhado de anéis de cebola.', price: 14.9, video: 'burger-maos', meat: true },
    { id: 'picanha-burguer', cat: 'Hambúrgueres', name: 'Picanha burguer', desc: 'Hambúrguer de picanha, cebola caramelizada e molho de queijo gorgonzola.', price: 17.9, video: 'burger-queijo', meat: true },
    { id: 'ribs-burguer', cat: 'Hambúrgueres', name: 'Ribs burguer', desc: 'Costela desfiada, cheddar, mozzarella e barbecue.', price: 15.9, video: 'burger-meio', meat: true },

    { id: 'mini-hamburgueres', cat: 'Para a maltinha', name: 'Mini hambúrgueres', un: '2 un', desc: '2 mini hambúrgueres com queijo, molho e batata frita.', price: 11.9, video: 'mini-burgers', meat: true, kids: true },
    { id: 'nuggets', cat: 'Para a maltinha', name: 'Malta nuggets', desc: 'Nuggets de frango, arroz e batata frita.', price: 11.9, video: 'nuggets', meat: true, kids: true },

    { id: 'banoffe', cat: 'Sobremesas', name: 'Banoffe', desc: '', price: 4.9, sweet: true },
    { id: 'mousse', cat: 'Sobremesas', name: 'Mousse de maracujá', desc: 'Com ganache de chocolate.', price: 4.9, video: 'maracuja', sweet: true },
    { id: 'cheesecake', cat: 'Sobremesas', name: 'Cheesecake de Oreo', desc: '', price: 4.5, sweet: true },
    { id: 'brownie', cat: 'Sobremesas', name: 'Brownie', desc: 'Brownie de chocolate acompanhado de gelado de baunilha.', price: 9.9, video: 'brownie', sweet: true },
    { id: 'gelados', cat: 'Sobremesas', name: 'Gelados', desc: 'Baunilha ou chocolate.', price: 3.5, video: 'gelado', sweet: true },

    { id: 'malta-love', cat: 'Bebidas', name: 'Malta love', desc: 'Frutos vermelhos, rum, vodka e Somersby.', price: 11.9, video: 'frutos-vermelhos', drink: true, alcool: true },
    { id: 'caipirinha', cat: 'Bebidas', name: 'Caipirinha', desc: 'Lima ou maracujá.', price: 8.9, video: 'caipirinha', drink: true, alcool: true },
    { id: 'mojito', cat: 'Bebidas', name: 'Mojito', desc: '', price: 7.9, video: 'mojito', drink: true, alcool: true },
    { id: 'sangria', cat: 'Bebidas', name: 'Sangria, 1 L', desc: 'Maracujá, frutos vermelhos ou ananás.', price: 19.9, video: 'sangria', drink: true, alcool: true, share: true },
    { id: 'pressao', cat: 'Bebidas', name: 'Pressão, 25 cl', desc: 'Heineken, Sagres preta ou Bandida do Pomar.', price: 2.9, video: 'cerveja', drink: true, alcool: true },
    { id: 'vinho-casa', cat: 'Bebidas', name: 'Vinho da casa, copo', desc: '', price: 4, video: 'vinho', drink: true, alcool: true },
    { id: 'sumo', cat: 'Bebidas', name: 'Sumo natural', desc: 'Abacaxi, maracujá, graviola, caju, cajá, acerola, goiaba, laranja, morango ou lima.', price: 4.9, video: 'citrinos', drink: true },
    { id: 'cafe', cat: 'Bebidas', name: 'Café', desc: '', price: 1.6, video: 'cafe', drink: true }
  ];

  /* Resto da ementa: só aparece na lista escrita do site. [nome, preço, nota] */
  var RESTO = [
    { nome: 'Extras', itens: [['Arroz', 2.9], ['Feijão preto', 2.9], ['Batata frita', 5.9], ['Cheddar', 1.5], ['Bacon', 1.5], ['Molho', 1.2]] },
    { nome: 'Cocktails', itens: [['Malta love', 11.9, 'Frutos vermelhos, rum, vodka e Somersby'], ['Maltaroska', 8.9, 'Lima ou maracujá'], ['Caipirinha', 8.9, 'Lima ou maracujá'], ['Mojito', 7.9], ['Aperol spritz', 8.9], ['Sex on the beach', 8.9], ['Piña colada', 10.9], ['Margarita', 8.9]] },
    { nome: 'Sangrias', itens: [['Sangria 1 L', 19.9, 'Maracujá, frutos vermelhos ou ananás'], ['Sangria 1,5 L', 24.9, 'Maracujá, frutos vermelhos ou ananás']] },
    { nome: 'Vinhos', itens: [['EA tinto ou branco', 14.9], ['Caiado tinto ou branco', 14.9], ['Papa Figos tinto', 16.9], ['Trinca-Bolotas tinto', 16.9], ['Vinho da casa 500 ml', 8], ['Vinho da casa, copo', 4]] },
    { nome: 'Cervejas', itens: [['Pressão 250 ml', 2.9, 'Heineken, Sagres preta ou Bandida do Pomar'], ['Pressão 500 ml', 4.9, 'Heineken, Sagres preta ou Bandida do Pomar'], ['Garrafa', 2.8, 'Sagres, Super Bock, Corona, Somersby ou Sagres sem álcool']] },
    { nome: 'Sem álcool', itens: [['Sumos naturais', 4.9, 'Abacaxi, maracujá, graviola, caju, cajá, acerola, goiaba, laranja, morango ou lima'], ['Sumo especial', 5.5, 'Laranja e morango'], ['Refrigerantes', 2.5, 'Coca-Cola, Coca-Cola Zero, Guaraná Antarctica, Sumol de laranja ou 7Up'], ['Lipton', 2.5], ['Compal', 2.9], ['Água tónica', 2.5], ['Água das Pedras', 2.5], ['Água Frize limão', 2.5], ['Água 300 ml', 1.5], ['Água 700 ml', 2.9], ['Café', 1.6], ['Descafeinado', 1.7]] },
    { nome: 'Gins', itens: [["Hendrick's", 9.9], ['Tanqueray', 9.9], ['Bombay frutos vermelhos', 10.9], ['Bulldog', 8.9], ['Bombay', 8.9], ['Beefeater', 7.9]] },
    { nome: 'Doses e destilados', itens: [['CRF', 4.5], ["Jack Daniel's", 4.5], ['Red Label', 4.5], ['Famous Grouse', 4], ["Ballantine's", 4], ["Grant's", 3], ['Licor Beirão', 3], ['Moscatel', 3], ['Martini rosso', 3], ['Martini bianco', 3]] }
  ];

  return {
    CATS: ['Rodízios', 'Entradas', 'Do chef', 'Hambúrgueres', 'Para a maltinha', 'Sobremesas', 'Bebidas'],
    VIDEOS: VIDEOS, PRATOS: PRATOS, RESTO: RESTO,
    TEL: '+351 937 117 097',
    RESERVA: 'https://www.thefork.pt/restaurante/a-malta-r849748',
    MAPA: 'https://www.google.com/maps/search/?api=1&query=A%20Malta%20Restaurante%2C%20Avenida%20Magalh%C3%A3es%20Coutinho%2012%2C%202675-655%20Odivelas',
    img: function (key, w, h) { return VIDEOS[key] ? VIDEOS[key].img + '&w=' + w + '&h=' + h : ''; }
  };
})();
