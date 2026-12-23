/* Amore, gelataria: ementa e vídeos. É o único ficheiro a alterar para mudar produtos, sabores, preços ou vídeos;
   o site (index.html) e o menu em vídeo (menu.html) leem ambos daqui.
   PREÇOS: a casa não os publica. Enquanto "price" for null, o site não mostra preço nenhum.
   Para os mostrar, basta trocar null pelo valor, por exemplo price: 3.5 */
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

  /* Vídeos de banco (Pexels, uso comercial livre). Ilustram o tipo de produto; não são os da casa. */
  var VIDEOS = {
    cone: v('Gelado em cone', '5059604/5059604-hd_720_1366_30fps', '', 'ROMAN ODINTSOV'),
    taca: v('Taça com três bolas', '12662121/12662121-hd_720_1366_50fps', '', 'ahmet hamdi'),
    bolacha: v('Gelado em copo de bolacha', '19480315/19480315-hd_720_1280_60fps', 'dessert-food-gum-ice-cream-ball-19480315', 'Elchino portrait'),
    waffle: v('Waffle com gelado de chocolate', '36170482/15339278_720_1280_30fps', '', 'Narasimhan AVPL'),
    crepe: v('Crepes com calda', '30877811/13202972_720_1280_30fps', '', 'Nadin Sh'),
    milkshake: v('Milkshake de chocolate', '6463443/6463443-hd_720_1280_30fps', '', 'alleksana'),
    tosta: v('Tosta a ser feita', '37320881/15807706_720_1280_30fps', '', 'Ummu'),
    baunilha: v('Bola de baunilha', '31745144/13525406_720_1280_30fps', '', 'Nadin Sh'),
    affogato: v('Café sobre gelado', '40888188/17477980_1080_1920_30fps', 'cafe-coffee-salvador-san-salvador-40888188', 'Diego Lopez'),
    avelas: v('Avelãs', '7677695/7677695-hd_720_1280_25fps', 'abstract-abundance-acorn-background-7677695', 'Mikhail Nilov'),
    morango: v('Morangos', '7185875/7185875-hd_720_1280_30fps', 'antioxidant-balanced-diet-berry-beverage-7185875', 'Nataliya Vaitkevich'),
    maracuja: v('Maracujá fresco', '5945031/5945031-hd_1080_1920_25fps', '', 'Any Lane'),
    cafe: v('Café a ser tirado', '5095328/5095328-hd_1080_1920_25fps', '', 'cottonbro studio'),
    cocktail: v('Cocktail com hortelã', '5230365/5230365-hd_720_1280_25fps', 'alchohol-beverage-beverages-cocktail-bar-5230365', 'Denys Gromov'),
    stracciatella: v('Gelado de nata com pedaços de chocolate', '5059773/5059773-hd_1366_720_30fps', '', 'ROMAN ODINTSOV'),
    caixa: fotos('Gelado para levar', [
      ft('https://live.staticflickr.com/7837/32935828678_be29e8813d_b.jpg', 'David Jackmanson', 'CC BY 2.0', 'https://www.flickr.com/photos/58301516@N00/32935828678'),
      ft('https://live.staticflickr.com/1913/30179753467_76bc9ef5a9_b.jpg', 'David Jackmanson', 'CC BY 2.0', 'https://www.flickr.com/photos/58301516@N00/30179753467'),
      ft('https://live.staticflickr.com/7151/6833890877_0efb544801_b.jpg', 'Mark Bonica', 'CC BY 2.0', 'https://www.flickr.com/photos/23119666@N03/6833890877')])
  };

  VIDEOS.milkshake.de = 1.6;   /* no início o copo ainda está fora da imagem */

  var PRATOS = [
    { id: 'cone', cat: 'Gelados', name: 'Gelado em cone', desc: 'Gelado artesanal, feito na loja.', price: null, video: 'cone', featured: true, kids: true },
    { id: 'copo', cat: 'Gelados', name: 'Gelado em copo', desc: 'Escolhe os sabores do dia.', price: null, video: 'bolacha', kids: true },
    { id: 'taca', cat: 'Gelados', name: 'Taça de gelado', desc: 'Para comer sentado, na sala ou na esplanada.', price: null, video: 'taca', share: true },
    { id: 'caixa', cat: 'Gelados', name: 'Caixa para levar', desc: 'Gelado em take away, para casa.', price: null, video: 'caixa', share: true },

    { id: 'coffee-break', cat: 'Sabores', name: 'Coffee Break', desc: 'Gelado cremoso.', price: null, video: 'affogato', tipo: 'creme' },
    { id: 'stracciatella', cat: 'Sabores', name: 'Stracciatella', desc: 'Gelado cremoso.', price: null, video: 'stracciatella', tipo: 'creme' },
    { id: 'baunilha', cat: 'Sabores', name: 'Baunilha', desc: 'Gelado cremoso.', price: null, video: 'baunilha', tipo: 'creme', kids: true },
    { id: 'nutella', cat: 'Sabores', name: 'Nutella', desc: 'Gelado cremoso.', price: null, video: 'avelas', tipo: 'creme', kids: true },
    { id: 'morango', cat: 'Sabores', name: 'Morango', desc: 'Sorvete vegan.', price: null, video: 'morango', tipo: 'fruta', vegan: true },
    { id: 'maracuja', cat: 'Sabores', name: 'Maracujá e pitaya', desc: 'Sorvete de fruta.', price: null, video: 'maracuja', tipo: 'fruta' },

    { id: 'waffle', cat: 'Waffles e crepes', name: 'Waffle com gelado', desc: 'Receita da casa, com massa feita todos os dias.', price: null, video: 'waffle', share: true },
    { id: 'crepe', cat: 'Waffles e crepes', name: 'Crepe com gelado', desc: 'Com os sabores que escolheres.', price: null, video: 'crepe', share: true },

    { id: 'milkshake', cat: 'Bebidas', name: 'Milkshake', desc: 'Pergunta pelos sabores do dia.', price: null, video: 'milkshake', drink: true, kids: true },
    { id: 'cafe', cat: 'Bebidas', name: 'Café', desc: '', price: null, video: 'cafe', drink: true },
    { id: 'cocktails', cat: 'Bebidas', name: 'Cocktails', desc: 'Pergunta ao balcão o que há hoje.', price: null, video: 'cocktail', drink: true },

    { id: 'tosta', cat: 'Salgados', name: 'Tostas', desc: 'Para quem vem com fome.', price: null, video: 'tosta' }
  ];

  return {
    CATS: ['Gelados', 'Sabores', 'Waffles e crepes', 'Bebidas', 'Salgados'],
    VIDEOS: VIDEOS, PRATOS: PRATOS,
    /* o "o" do logótipo tem um coração recortado */
    LOGO: 'am<svg class="oh" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M50 0a50 50 0 1 0 0 100a50 50 0 1 0 0-100ZM50 77C19 56 22 32 37 32C44 32 48 36 50 42C52 36 56 32 63 32C78 32 81 56 50 77Z"/></svg>re',
    INSTAGRAM: 'https://www.instagram.com/geladosamore.pt/',
    MAPA: 'https://www.google.com/maps/search/?api=1&query=Amore%2C%20Rua%20Pulido%20Valente%2020%2C%202675-688%20Odivelas',
    preco: function (x) { return x ? new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(x) : ''; },
    CREDITOS: Object.keys(VIDEOS).reduce(function (r, k) {
      var x = VIDEOS[k]; if (!x.fotos) return r.concat(x);
      return r.concat(x.fotos.filter(function (f, i) { return f.autor && x.fotos.findIndex(function (g) { return g.fonte === f.fonte; }) === i; }).map(function (f) { return { nome: x.nome, autor: f.autor, lic: f.lic, licUrl: f.licUrl, fonte: f.fonte }; }));
    }, []),
    img: function (key, w, h) { return VIDEOS[key] && VIDEOS[key].fotos ? VIDEOS[key].fotos[0].src : VIDEOS[key] ? VIDEOS[key].img + '&w=' + w + '&h=' + h : ''; }
  };
})();
