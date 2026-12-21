/* El Córner d'Elx — site script */
(function () {
'use strict';

// ---- Booking settings: fill one in to make the form send requests ----
var BOOKING_WHATSAPP = ''; // e.g. '34600111222' (country code, no + or spaces)
var BOOKING_EMAIL = '';    // e.g. 'reservas@elcornerdelx.com'

var render = function () {};
function DCLogic(props) { this.props = props || {}; this.state = {}; }
DCLogic.prototype.setState = function (s) { Object.assign(this.state, s); render(); };

// ---- Localization: Spanish by default, English as the source text ----
var ES = {
  "El Córner d'Elx — Sports bar in Elx": "El Córner d'Elx — Bar deportivo en Elx",
  'Main': 'Principal', 'Footer': 'Pie de página',
  'Menu': 'Carta', 'Matches': 'Partidos', 'Visit': 'Visítanos', 'Book a table': 'Reservar mesa',
  'Sports bar': 'Bar deportivo',
  'Every match,': 'Cada partido,', 'every córner.': 'cada córner.',
  'Football, basketball, F1 and tennis on the big screen — with cold beer, proper tapas and a terrace in the heart of Elx.':
    'Fútbol, baloncesto, F1 y tenis en pantalla gigante — con cerveza fría, buenas tapas y una terraza en pleno centro de Elx.',
  "See what's on": 'Ver programación', 'View the menu': 'Ver la carta',
  "El Córner d'Elx crest": "Escudo de El Córner d'Elx", "El Córner d'Elx logo": "Logo de El Córner d'Elx",
  'Next big match': 'Próximo partidazo', 'Sat': 'Sáb', 'Reserve →': 'Reservar →',
  'Big screen + all screens': 'Pantalla gigante + todas las pantallas', 'Big screen': 'Pantalla gigante',
  'Bar screens': 'Pantallas de la barra', 'Terrace screen': 'Pantalla de la terraza',
  '[N] screens + big screen': '[N] pantallas + pantalla gigante', 'Sound on for big games': 'Con sonido en los grandes partidos',
  'Terrace with screens': 'Terraza con pantallas', 'Kitchen open till [TIME]': 'Cocina abierta hasta las [HORA]',
  // menu
  'Food & drink': 'Comer y beber', 'The menu': 'La carta', 'Menu sections': 'Secciones de la carta',
  'Vegan': 'Vegano', 'Vegetarian': 'Vegetariano', 'Gluten-free': 'Sin gluten',
  'Vegan, vegetarian and gluten-free tags are a guide — please tell our staff about any allergies or intolerances.':
    'Las etiquetas vegano, vegetariano y sin gluten son orientativas — avisa a nuestro personal de cualquier alergia o intolerancia.',
  'A wedge of classic Spanish potato-and-egg omelette.': 'Una porción de la clásica tortilla de patatas.',
  'Savoury tart with egg, cream and bacon in a buttery crust.': 'Tarta salada de huevo, nata y beicon con masa quebrada.',
  'Potatoes smothered in creamy garlic alioli — a match-day classic.': 'Patatas con un cremoso alioli — un clásico de día de partido.',
  'Spanish-style potato salad with vegetables and mayonnaise.': 'Ensalada de patata con verduras y mayonesa.',
  'Creamy potato salad with seafood.': 'Cremosa ensaladilla de patata con marisco.',
  'Creamy salad made with boca de mar crab sticks.': 'Cremosa ensaladilla con boca de mar.',
  'Crunchy tortilla chips, loaded up and made for sharing.': 'Totopos crujientes bien cargados, para compartir.',
  'A hot dog in a soft bun — quick to eat between halves.': 'Perrito en pan tierno — perfecto para el descanso.',
  'A bag of crisps to go with your beer.': 'Una bolsa de patatas para acompañar tu cerveza.',
  'Little bread rolls with a variety of fillings.': 'Pequeños bocadillos con rellenos variados.',
  'Zesty lemon tart on a crunchy biscuit base.': 'Tarta de limón sobre una crujiente base de galleta.',
  'Layers of chocolate and biscuit — a Spanish favourite.': 'Capas de chocolate y galleta — un clásico de siempre.',
  'Light, fluffy sponge cake, a Valencian tradition.': 'Bizcocho tierno y esponjoso, tradición valenciana.',
  'Espresso with plenty of hot milk.': 'Espresso con abundante leche caliente.',
  'Espresso topped with velvety foamed milk.': 'Espresso con espuma de leche aterciopelada.',
  'A short, strong espresso.': 'Un espresso corto e intenso.',
  'Espresso with sweet condensed milk, Canary Islands style.': 'Espresso con leche condensada, al estilo canario.',
  'A selection of herbal teas.': 'Selección de infusiones.',
  'Japanese green tea, whisked smooth and earthy.': 'Té verde japonés, batido, suave y terroso.',
  'Black tea with warming spices.': 'Té negro con especias.',
  'Matcha served over ice — fresh and energising.': 'Matcha con hielo — fresco y energizante.',
  'Chilled chocolate milkshake.': 'Batido de chocolate bien frío.',
  'Peach juice.': 'Zumo de melocotón.', 'Pineapple juice.': 'Zumo de piña.', 'Orange juice.': 'Zumo de naranja.',
  'Madrid’s classic lager — crisp and refreshing.': 'La lager clásica de Madrid — ligera y refrescante.',
  'Lager from Granada with a smooth, rounded taste.': 'Lager de Granada, suave y redonda.',
  'Mahou on draught, poured cold from the tap.': 'Mahou de barril, bien fría.',
  'Vermouth on tap — the Spanish aperitivo.': 'Vermut de grifo — el aperitivo de siempre.',
  'Still mineral water.': 'Agua mineral sin gas.', 'Sparkling mineral water from Italy.': 'Agua mineral con gas italiana.',
  'The classic.': 'La de siempre.', 'All the taste, zero sugar.': 'Todo el sabor, cero azúcar.',
  'Orange soda.': 'Refresco de naranja.', 'Lemon soda.': 'Refresco de limón.', 'Tonic and mixers.': 'Tónica y refrescos para combinar.',
  'Lemon-flavoured isotonic drink.': 'Bebida isotónica sabor limón.', 'Lemon-lime soda.': 'Refresco de lima-limón.',
  'Rum — neat, on the rocks or with a mixer.': 'Ron — solo, con hielo o combinado.', 'Gin, perfect for a gin-tonic.': 'Ginebra, perfecta para un gin-tonic.',
  'Neat, on ice or mixed.': 'Solo, con hielo o combinado.', 'Neat or in a long drink.': 'Solo o en combinado.',
  'Spanish brandy, ideal after a meal.': 'Brandy español, ideal para la sobremesa.', 'Smooth, sweet Irish cream liqueur.': 'Crema de licor irlandesa, suave y dulce.',
  'Spanish liqueur with vanilla and citrus notes.': 'Licor español con notas de vainilla y cítricos.',
  'Bittersweet Italian orange aperitif.': 'Aperitivo italiano de naranja, agridulce.',
  'Sloe-berry liqueur from Navarre.': 'Licor de endrinas de Navarra.', 'Strawberry gin from Seville.': 'Ginebra de fresa de Sevilla.',
  // deals
  'Live match = deal on': 'Partido en directo = oferta activa', 'Match-day deals': 'Ofertas de partido',
  'Combos made for kick-off. Valid while a match is on screen.': 'Combos pensados para el pitido inicial. Válidos mientras haya partido en pantalla.',
  'To share': 'Para compartir', 'For one': 'Para uno', '3 beers + patatas': '3 cervezas + patatas',
  'Chicken wings + beer': 'Alitas + cerveza', '[Next deal]': '[Próxima oferta]', '[Tag]': '[Etiqueta]',
  // calendar
  'On screen': 'En pantalla', 'Match calendar': 'Calendario de partidos', 'Filter by sport': 'Filtrar por deporte',
  'All sports': 'Todos', 'Football': 'Fútbol', 'Basketball': 'Baloncesto', 'Motorsport': 'Motor', 'Tennis': 'Tenis',
  'Nothing scheduled': 'Nada programado', 'No matches listed': 'No hay partidos',
  "Want a game on? Ask at the bar — we'll put it on a screen if one's free.": '¿Quieres ver un partido? Pídelo en la barra — lo ponemos si hay una pantalla libre.',
  'All times Spain (CET). Big games fill up — book ahead.': 'Horario peninsular (CET). Los grandes partidos se llenan — reserva con antelación.',
  'Previous month': 'Mes anterior', 'Next month': 'Mes siguiente', 'November 2026': 'Noviembre 2026',
  'MON': 'LUN', 'TUE': 'MAR', 'WED': 'MIÉ', 'THU': 'JUE', 'FRI': 'VIE', 'SAT': 'SÁB', 'SUN': 'DOM',
  'Today': 'Hoy', 'Selected day': 'Día seleccionado', 'One dot per match': 'Un punto por partido',
  'International': 'Internacional', 'Formula 1': 'Fórmula 1', 'Group stage': 'Fase de grupos', 'Day 2': 'Día 2',
  'The Final': 'La final', 'Replay': 'Repetición', '[Opponent]': '[Rival]', 'Spain': 'España',
  // visit + booking
  'Find us': 'Dónde estamos', 'Visit the corner': 'Visita el córner', 'Open in Google Maps': 'Abrir en Google Maps',
  'Address': 'Dirección', 'Phone': 'Teléfono', 'Mon – Thu': 'Lun – Jue', 'Fri – Sun': 'Vie – Dom',
  '[Opening hours]': '[Horario]', '[+34 phone]': '[Teléfono +34]',
  "Tell us the match and we'll seat you with the best view.": 'Dinos el partido y te sentamos con la mejor vista.',
  'Name': 'Nombre', 'Your name': 'Tu nombre', 'Guests': 'Personas',
  '2 people': '2 personas', '3 people': '3 personas', '4 people': '4 personas', '5–8 people': '5–8 personas', 'Group (9+)': 'Grupo (9+)',
  'Match': 'Partido', 'Just coming for food & drinks': 'Solo vengo a comer y beber', 'Seating': 'Zona',
  'Inside, big screen': 'Dentro, pantalla gigante', 'Terrace': 'Terraza', 'No preference': 'Sin preferencia',
  'Request booking': 'Solicitar reserva', 'Booking request': 'Solicitud de reserva', "We'll confirm by phone or WhatsApp.": 'Te confirmamos por teléfono o WhatsApp.',
  'Please add your name and phone number.': 'Añade tu nombre y teléfono, por favor.',
  'Opening WhatsApp to send your request…': 'Abriendo WhatsApp para enviar tu solicitud…',
  'Opening your email app to send your request…': 'Abriendo tu correo para enviar tu solicitud…',
  'Online booking is coming soon — please call or visit us to book.': 'Las reservas online llegan pronto — llámanos o pásate para reservar.'
};
var DAYS_ES = { Monday: 'Lunes', Tuesday: 'Martes', Wednesday: 'Miércoles', Thursday: 'Jueves', Friday: 'Viernes', Saturday: 'Sábado', Sunday: 'Domingo' };
var RULES = [
  [/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) (\d+) November$/, function (m, d, n) { return DAYS_ES[d] + ' ' + n + ' de noviembre'; }],
  [/^(\d+) matches on screen$/, function (m, n) { return n + ' partidos en pantalla'; }],
  [/^1 match on screen$/, function () { return '1 partido en pantalla'; }],
  [/^(\d+) November, (\d+) match(es)?$/, function (m, n, k) { return n + ' de noviembre, ' + k + (k === '1' ? ' partido' : ' partidos'); }],
  [/^(\d+) Nov$/, function (m, n) { return n + ' nov'; }],
  [/^Reserve a table for (.+)$/, function (m, x) { return 'Reservar mesa para ' + tr(x); }]
];
var lang = 'es';
function tr(s) {
  if (lang === 'en' || !s) return s;
  if (Object.prototype.hasOwnProperty.call(ES, s)) return ES[s];
  for (var i = 0; i < RULES.length; i++) { var m = s.match(RULES[i][0]); if (m) return RULES[i][1].apply(null, m); }
  var seps = [' — ', ' · ', ' vs '];
  for (var j = 0; j < seps.length; j++) if (s.indexOf(seps[j]) > -1) return s.split(seps[j]).map(tr).join(seps[j]);
  return s;
}
var origText = new WeakMap();
function translateTree(root) {
  var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return (p === 'SCRIPT' || p === 'STYLE' || p === 'TEMPLATE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
  });
  var n;
  while ((n = w.nextNode())) {
    if (!origText.has(n)) origText.set(n, n.nodeValue);
    var o = origText.get(n), t = o.trim();
    if (!t) continue;
    var lead = o.slice(0, o.indexOf(t)), tail = o.slice(o.indexOf(t) + t.length);
    var v = lead + tr(t) + tail;
    if (n.nodeValue !== v) n.nodeValue = v;
  }
  ['alt', 'aria-label', 'placeholder'].forEach(function (a) {
    root.querySelectorAll('[' + a + ']').forEach(function (el) {
      var key = 'data-en-' + a;
      if (!el.hasAttribute(key)) el.setAttribute(key, el.getAttribute(a));
      el.setAttribute(a, tr(el.getAttribute(key)));
    });
  });
}
function applyLang() {
  document.documentElement.lang = lang;
  if (!document.documentElement.hasAttribute('data-en-title')) document.documentElement.setAttribute('data-en-title', document.title);
  document.title = tr(document.documentElement.getAttribute('data-en-title'));
  translateTree(document.body);
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    var on = b.getAttribute('data-lang') === lang;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.style.background = on ? '#1E4D33' : 'transparent';
    b.style.color = on ? '#FFFFFF' : '#1E4D33';
  });
}
function setLang(l) {
  lang = l === 'en' ? 'en' : 'es';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  applyLang();
}
(function initLang() {
  var q = (location.search.match(/[?&]lang=(es|en)\b/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  lang = q || saved || 'es';
})();


class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { day: 7, sport: 'all', tab: 'comida' };
  }
  renderVals() {
    var self = this;
    var NAVY = '#1E4D33';
    var SPORTS = {
      football: { label: 'Football', color: '#2E7D46' },
      basket: { label: 'Basketball', color: '#7A1C2C' },
      motor: { label: 'Motorsport', color: '#111111' },
      tennis: { label: 'Tennis', color: '#8FBF9F' }
    };
    var EVENTS = [
      { d: 7, time: '16:15', sport: 'football', comp: 'LaLiga', home: 'Elche CF', away: 'Valencia CF', screen: 'Big screen + all screens' },
      { d: 7, time: '18:30', sport: 'basket', comp: 'Liga Endesa', home: 'Valencia Basket', away: 'Real Madrid', screen: 'Bar screens' },
      { d: 7, time: '21:00', sport: 'football', comp: 'LaLiga', home: 'Sevilla FC', away: 'Atlético', screen: 'Big screen' },
      { d: 8, time: '17:30', sport: 'football', comp: 'Premier League', home: 'Arsenal', away: 'Liverpool', screen: 'Big screen' },
      { d: 9, time: '14:00', sport: 'tennis', comp: 'ATP Finals', home: 'Group stage', away: 'Day 2', screen: 'Terrace screen' },
      { d: 11, time: '20:45', sport: 'basket', comp: 'EuroLeague', home: 'Real Madrid', away: 'Olympiacos', screen: 'Bar screens' },
      { d: 14, time: '20:45', sport: 'football', comp: 'International', home: 'Spain', away: '[Opponent]', screen: 'Big screen + all screens' },
      { d: 15, time: '18:00', sport: 'tennis', comp: 'ATP Finals', home: 'The Final', away: '', screen: 'Big screen' },
      { d: 21, time: '18:30', sport: 'football', comp: 'LaLiga', home: 'Elche CF', away: 'Real Betis', screen: 'Big screen + all screens' },
      { d: 22, time: '13:00', sport: 'motor', comp: 'Formula 1', home: 'Las Vegas GP', away: 'Replay', screen: 'Terrace screen' },
      { d: 25, time: '21:00', sport: 'football', comp: 'Champions League', home: 'Atlético', away: 'Inter', screen: 'Big screen' },
      { d: 26, time: '21:00', sport: 'football', comp: 'Champions League', home: 'Real Madrid', away: 'Bayern', screen: 'Big screen' },
      { d: 28, time: '16:15', sport: 'football', comp: 'LaLiga', home: 'Valencia CF', away: 'Elche CF', screen: 'Big screen + all screens' },
      { d: 29, time: '17:00', sport: 'motor', comp: 'Formula 1', home: 'Qatar GP', away: '', screen: 'Big screen' }
    ];
    var DOW = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
    var titleOf = function (e) { return e.away && e.home !== 'The Final' && e.away !== 'Replay' && e.away !== 'Day 2' ? e.home + ' vs ' + e.away : (e.away ? e.home + ' · ' + e.away : e.home); };

    var sport = this.state.sport;
    var visible = EVENTS.filter(function (e) { return sport === 'all' || e.sport === sport; });

    var sportList = [{ id: 'all', label: 'All sports', color: 'conic-gradient(#2E7D46 0 25%, #7A1C2C 0 50%, #8FBF9F 0 75%, #111111 0)' }]
      .concat(Object.keys(SPORTS).map(function (k) { return { id: k, label: SPORTS[k].label, color: SPORTS[k].color }; }))
      .map(function (s) {
        var on = s.id === sport;
        return { label: s.label, color: s.color, pressed: on ? 'true' : 'false', bg: on ? NAVY : '#FFFFFF', fg: on ? '#FFFFFF' : NAVY, pick: function () { self.setState({ sport: s.id }); } };
      });

    // Nov 2026 starts on Sunday -> Monday-first grid has 6 leading blanks
    var cells = [];
    for (var i = 0; i < 35 + 7; i++) {
      var n = i - 5;
      if (n < 1 || n > 30) { if (i < 36) cells.push({ isDay: false, isBlank: true }); continue; }
      (function (n) {
        var evs = visible.filter(function (e) { return e.d === n; });
        var sel = n === self.state.day;
        var today = n === 7;
        cells.push({
          isDay: true, isBlank: false, num: n,
          selected: sel ? 'true' : 'false',
          label: n + ' November, ' + evs.length + (evs.length === 1 ? ' match' : ' matches'),
          bg: sel ? NAVY : (evs.length ? '#F3F6F3' : '#FFFFFF'),
          fg: sel ? '#FFFFFF' : NAVY,
          bd: today ? '#7A1C2C' : (sel ? NAVY : 'transparent'),
          dots: evs.slice(0, 4).map(function (e) { return { color: SPORTS[e.sport].color, ring: sel ? NAVY : '#FFFFFF' }; }),
          pick: function () { self.setState({ day: n }); }
        });
      })(n);
    }

    var d = this.state.day;
    var dayEvents = visible.filter(function (e) { return e.d === d; }).map(function (e) {
      return { time: e.time, comp: e.comp, screen: e.screen, title: titleOf(e), sportLabel: SPORTS[e.sport].label, color: SPORTS[e.sport].color };
    });
    var dow = DOW[(d + 5) % 7];

    var feat = EVENTS[8];

    var L = function (arr) { return arr.map(function (x) { return typeof x === 'string' ? { name: x } : x; }); };
    var W = function (name, dO, grapes, note, price) { return { wine: true, name: name, dO: dO, grapes: grapes, note: note, price: price }; };
    var MENU = {
      comida: [
        { title: 'Comida', items: L(['Pincho de tortilla', { name: 'Pincho de tortilla', note: 'con cebolla caramelizada' }, 'Quiche Lorraine', 'Patatas con alioli', 'Ensaladilla rusa', 'Ensaladilla de marisco', 'Ensaladilla de boca de mar', { name: 'Nachos', note: 'con guacamole, cebolla, tomate y pico de gallo' }, 'Perrito caliente', 'Patatas fritas de bolsa', 'Montaditos']) },
        { title: 'Dulces', items: L(['Tarta de limón con base de galleta', 'Tarta de chocolate y galletas', 'Coca boba']) }
      ],
      cafes: [
        { title: 'Cafés e infusiones', items: L(['Café con leche', 'Café cappuccino', 'Café solo', 'Café canario', 'Infusiones', 'Té matcha', 'Té chai', 'Ice matcha']) },
        { title: 'Zumos y batidos', items: L(['Batido de chocolate', 'Zumo de melocotón', 'Zumo de piña', 'Zumo de naranja']) }
      ],
      bebidas: [
        { title: 'Cerveza', items: L(['Mahou', 'Alhambra', 'Barril Mahou', 'Barril vermut (Mahou)']) },
        { title: 'Refrescos', items: L(['Agua', 'Agua con gas Pellegrino', 'Coca-Cola normal', 'Coca-Cola Zero', 'Fanta naranja', 'Fanta limón', 'Schweppes', 'Aquarius limón', 'Sprite']) },
        { title: 'Licores y destilados', items: L(['Ron', 'Ginebra', 'Whisky', 'Vodka', 'Brandy', 'Baileys', 'Licor 43', 'Aperol', 'Pacharán', 'Puerto de Indias']) }
      ],
      vinos: [
        { title: 'Blancos', items: [
          W('Analivia Verdejo', 'D.O. Rueda', 'Verdejo', '', '18 €'),
          W('Puerta Santa', 'D.O. Rías Baixas', 'Albariño', '', '22 €'),
          W('A Telleira Godello', 'D.O. Ribeiro', 'Godello', '', '23 €'),
          W('Esencia del Mediterráneo', 'D.O. Alicante', 'Moscatel y Sauvignon Blanc', '', '17 €')
        ] },
        { title: 'Tintos', items: [
          W('Vinalopó Crianza', 'D.O. Alicante', 'Monastrell y Cabernet Sauvignon', 'Crianza en barrica de roble', '17 €'),
          W('Añares Crianza', 'D.O.Ca. Rioja', 'Tempranillo, Garnacha, Mazuelo y Graciano', '14 meses en barrica de roble', '18 €'),
          W('Condado de Oriza Roble', 'D.O. Ribera del Duero', 'Tempranillo', '6 meses en barrica de roble americano', '19 €'),
          W('Condado de Oriza Crianza', 'D.O. Ribera del Duero', 'Tempranillo', '14 meses en barrica de roble americano', '22 €')
        ] },
        { title: 'Rosado', items: [
          W('Hacienda Casa del Valle Rosado', 'Vino de la Tierra de Castilla', 'Merlot y Syrah', '', '17 €')
        ] },
        { title: 'Cava', items: [
          W('Segura Viudas Gran Reserva Vintage Brut Nature', 'D.O. Cava', 'Macabeo y Parellada', 'Más de 30 meses de crianza', '22 €')
        ] }
      ]
    };
    var DESC = {
      'Pincho de tortilla': 'A wedge of classic Spanish potato-and-egg omelette.',
      'Quiche Lorraine': 'Savoury tart with egg, cream and bacon in a buttery crust.',
      'Patatas con alioli': 'Potatoes smothered in creamy garlic alioli — a match-day classic.',
      'Ensaladilla rusa': 'Spanish-style potato salad with vegetables and mayonnaise.',
      'Ensaladilla de marisco': 'Creamy potato salad with seafood.',
      'Ensaladilla de boca de mar': 'Creamy salad made with boca de mar crab sticks.',
      'Nachos': 'Crunchy tortilla chips, loaded up and made for sharing.',
      'Perrito caliente': 'A hot dog in a soft bun — quick to eat between halves.',
      'Patatas fritas de bolsa': 'A bag of crisps to go with your beer.',
      'Montaditos': 'Little bread rolls with a variety of fillings.',
      'Tarta de limón con base de galleta': 'Zesty lemon tart on a crunchy biscuit base.',
      'Tarta de chocolate y galletas': 'Layers of chocolate and biscuit — a Spanish favourite.',
      'Coca boba': 'Light, fluffy sponge cake, a Valencian tradition.',
      'Café con leche': 'Espresso with plenty of hot milk.',
      'Café cappuccino': 'Espresso topped with velvety foamed milk.',
      'Café solo': 'A short, strong espresso.',
      'Café canario': 'Espresso with sweet condensed milk, Canary Islands style.',
      'Infusiones': 'A selection of herbal teas.',
      'Té matcha': 'Japanese green tea, whisked smooth and earthy.',
      'Té chai': 'Black tea with warming spices.',
      'Ice matcha': 'Matcha served over ice — fresh and energising.',
      'Batido de chocolate': 'Chilled chocolate milkshake.',
      'Zumo de melocotón': 'Peach juice.',
      'Zumo de piña': 'Pineapple juice.',
      'Zumo de naranja': 'Orange juice.',
      'Mahou': 'Madrid’s classic lager — crisp and refreshing.',
      'Alhambra': 'Lager from Granada with a smooth, rounded taste.',
      'Barril Mahou': 'Mahou on draught, poured cold from the tap.',
      'Barril vermut (Mahou)': 'Vermouth on tap — the Spanish aperitivo.',
      'Agua': 'Still mineral water.',
      'Agua con gas Pellegrino': 'Sparkling mineral water from Italy.',
      'Coca-Cola normal': 'The classic.',
      'Coca-Cola Zero': 'All the taste, zero sugar.',
      'Fanta naranja': 'Orange soda.',
      'Fanta limón': 'Lemon soda.',
      'Schweppes': 'Tonic and mixers.',
      'Aquarius limón': 'Lemon-flavoured isotonic drink.',
      'Sprite': 'Lemon-lime soda.',
      'Ron': 'Rum — neat, on the rocks or with a mixer.',
      'Ginebra': 'Gin, perfect for a gin-tonic.',
      'Whisky': 'Neat, on ice or mixed.',
      'Vodka': 'Neat or in a long drink.',
      'Brandy': 'Spanish brandy, ideal after a meal.',
      'Baileys': 'Smooth, sweet Irish cream liqueur.',
      'Licor 43': 'Spanish liqueur with vanilla and citrus notes.',
      'Aperol': 'Bittersweet Italian orange aperitif.',
      'Pacharán': 'Sloe-berry liqueur from Navarre.',
      'Puerto de Indias': 'Strawberry gin from Seville.'
    };
    // Dietary tags (v = vegan, vg = vegetarian, gf = gluten-free) — confirm with the kitchen
    var DIET = {
      'Pincho de tortilla': ['vg', 'gf'], 'Patatas con alioli': ['vg', 'gf'], 'Ensaladilla rusa': ['gf'],
      'Nachos': ['v', 'gf'], 'Patatas fritas de bolsa': ['v', 'gf'],
      'Tarta de limón con base de galleta': ['vg'], 'Tarta de chocolate y galletas': ['vg'], 'Coca boba': ['vg'],
      'Café con leche': ['vg', 'gf'], 'Café cappuccino': ['vg', 'gf'], 'Café solo': ['v', 'gf'], 'Café canario': ['vg', 'gf'],
      'Infusiones': ['v', 'gf'], 'Té matcha': ['v', 'gf'], 'Té chai': ['vg', 'gf'], 'Ice matcha': ['vg', 'gf'],
      'Batido de chocolate': ['vg', 'gf'], 'Zumo de melocotón': ['v', 'gf'], 'Zumo de piña': ['v', 'gf'], 'Zumo de naranja': ['v', 'gf'],
      'Agua': ['v', 'gf'], 'Agua con gas Pellegrino': ['v', 'gf'], 'Coca-Cola normal': ['v', 'gf'], 'Coca-Cola Zero': ['v', 'gf'],
      'Fanta naranja': ['v', 'gf'], 'Fanta limón': ['v', 'gf'], 'Schweppes': ['v', 'gf'], 'Aquarius limón': ['v', 'gf'], 'Sprite': ['v', 'gf']
    };
    var TAG = {
      v: { label: 'Vegan', bg: '#E3F1E1', fg: '#1F5A1E' },
      vg: { label: 'Vegetarian', bg: '#F1ECDF', fg: '#5A4A1E' },
      gf: { label: 'Gluten-free', bg: '#F5E1E5', fg: '#7A1C2C' }
    };
    // Approximate prices — replace with real ones
    var PRICE = {
      'Pincho de tortilla': '2,50 €', 'Quiche Lorraine': '3,50 €', 'Patatas con alioli': '4,50 €',
      'Ensaladilla rusa': '4,50 €', 'Ensaladilla de marisco': '5,50 €', 'Ensaladilla de boca de mar': '5,50 €',
      'Nachos': '8,50 €', 'Perrito caliente': '4,00 €', 'Patatas fritas de bolsa': '1,50 €', 'Montaditos': '2,50 €',
      'Tarta de limón con base de galleta': '4,00 €', 'Tarta de chocolate y galletas': '4,00 €', 'Coca boba': '2,50 €',
      'Café con leche': '1,60 €', 'Café cappuccino': '2,20 €', 'Café solo': '1,30 €', 'Café canario': '1,70 €',
      'Infusiones': '1,60 €', 'Té matcha': '3,50 €', 'Té chai': '3,00 €', 'Ice matcha': '4,00 €',
      'Batido de chocolate': '2,50 €', 'Zumo de melocotón': '2,20 €', 'Zumo de piña': '2,20 €', 'Zumo de naranja': '2,50 €',
      'Mahou': '2,50 €', 'Alhambra': '3,00 €', 'Barril Mahou': '2,00 €', 'Barril vermut (Mahou)': '3,00 €',
      'Agua': '1,50 €', 'Agua con gas Pellegrino': '2,50 €', 'Coca-Cola normal': '2,30 €', 'Coca-Cola Zero': '2,30 €',
      'Fanta naranja': '2,30 €', 'Fanta limón': '2,30 €', 'Schweppes': '2,30 €', 'Aquarius limón': '2,50 €', 'Sprite': '2,30 €',
      'Ron': '6,50 €', 'Ginebra': '7,00 €', 'Whisky': '6,50 €', 'Vodka': '6,50 €', 'Brandy': '4,00 €',
      'Baileys': '4,00 €', 'Licor 43': '4,00 €', 'Aperol': '6,00 €', 'Pacharán': '3,50 €', 'Puerto de Indias': '7,50 €'
    };
    var TABS = [{ id: 'comida', label: 'Comida' }, { id: 'bebidas', label: 'Bebidas' }, { id: 'cafes', label: 'Cafés y zumos' }, { id: 'vinos', label: 'Vinos' }];
    var tab = this.state.tab;

    return {
      sports: sportList,
      weekdays: ['MON','TUE','WED','THU','FRI','SAT','SUN'],
      cells: cells,
      dayTitle: dow + ' ' + d + ' November',
      dayCount: dayEvents.length === 0 ? 'Nothing scheduled' : dayEvents.length + (dayEvents.length === 1 ? ' match on screen' : ' matches on screen'),
      dayEvents: dayEvents,
      hasEvents: dayEvents.length > 0,
      noEvents: dayEvents.length === 0,
      featured: { home: feat.home, away: feat.away, comp: feat.comp, screen: feat.screen, when: 'Sat 21 Nov, ' + feat.time },
      tabs: TABS.map(function (t) {
        var on = t.id === tab;
        return { label: t.label, selected: on ? 'true' : 'false', bg: on ? NAVY : 'transparent', fg: on ? '#FFFFFF' : NAVY, pick: function () { self.setState({ tab: t.id }); } };
      }),
      menuItems: MENU[tab].reduce(function (acc, g) {
        return acc.concat(g.items.map(function (it) {
          var desc = it.wine ? it.dO + ' · ' + it.grapes : (DESC[it.name] || '');
          var note = it.note || '';
          return { cat: g.title, name: it.name, desc: desc, hasDesc: !!desc, note: note, hasNote: !!note, price: it.price || (PRICE[it.name] || '[€]'), hasPrice: true, tags: (DIET[it.name] || []).map(function (k) { return TAG[k]; }) };
        }));
      }, []),
      matchOptions: EVENTS.map(function (e) { return e.d + ' Nov · ' + e.time + ' — ' + titleOf(e); })
    };
  }
}

// ---- tiny template renderer for <template> regions ----
function get(ctx, p) {
  p = p.trim();
  if (p === 'true') return true;
  if (p === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(p)) return Number(p);
  return p.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, ctx);
}
function whole(s) { var m = s && s.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/); return m ? m[1] : null; }
function interp(s, ctx) {
  return s.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, p) { var v = get(ctx, p); return v == null ? '' : String(v); });
}
function proc(node, ctx, out) {
  if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, ctx))); return; }
  if (node.nodeType !== 1) return;
  var tag = node.localName;
  if (tag === 'sc-for') {
    var list = get(ctx, whole(node.getAttribute('list'))) || [];
    var as = node.getAttribute('as');
    list.forEach(function (item, i) {
      var c = Object.create(ctx); c[as] = item; c.$index = i;
      node.childNodes.forEach(function (ch) { proc(ch, c, out); });
    });
    return;
  }
  if (tag === 'sc-if') {
    if (get(ctx, whole(node.getAttribute('value')))) node.childNodes.forEach(function (ch) { proc(ch, ctx, out); });
    return;
  }
  var el = node.namespaceURI === 'http://www.w3.org/1999/xhtml' ? document.createElement(tag) : document.createElementNS(node.namespaceURI, node.tagName);
  Array.prototype.forEach.call(node.attributes, function (a) {
    var n = a.name.toLowerCase();
    if (n.indexOf('hint-') === 0) return;
    if (n === 'onclick') { var fn = get(ctx, whole(a.value)); if (typeof fn === 'function') el.addEventListener('click', fn); return; }
    el.setAttribute(a.name, interp(a.value, ctx));
  });
  node.childNodes.forEach(function (ch) { proc(ch, ctx, el); });
  out.appendChild(el);
}

var comp = new Component({});
render = function () {
  var vals = comp.renderVals();
  document.querySelectorAll('[data-tpl]').forEach(function (slot) {
    var tpl = document.getElementById('tpl-' + slot.getAttribute('data-tpl'));
    var frag = document.createDocumentFragment();
    tpl.content.childNodes.forEach(function (ch) { proc(ch, vals, frag); });
    slot.replaceChildren(frag);
  });
  applyLang();
};
render();

// ---- match list in the booking form ----
var sel = document.getElementById('b-match');
comp.renderVals().matchOptions.forEach(function (o) {
  var opt = document.createElement('option'); opt.textContent = o; sel.appendChild(opt);
});

// ---- language switch ----
document.querySelectorAll('[data-lang]').forEach(function (b) {
  b.addEventListener('click', function () {
    var m = document.getElementById('book-msg'); m.textContent = "We'll confirm by phone or WhatsApp."; m.style.color = '#56665C';
    setLang(b.getAttribute('data-lang'));
  });
});
applyLang();
document.documentElement.classList.remove('i18n-pending');

// ---- booking form ----
var form = document.getElementById('book');
var msg = document.getElementById('book-msg');
form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  var f = new FormData(form);
  var name = (f.get('name') || '').toString().trim();
  var phone = (f.get('phone') || '').toString().trim();
  if (!name || !phone) { msg.textContent = tr('Please add your name and phone number.'); msg.style.color = '#7A1C2C'; return; }
  var es = lang === 'es';
  var text = (es ? '¡Hola! Solicitud de reserva — El Córner d\'Elx' : 'Hi! Booking request — El Córner d\'Elx') + '\n' +
    (es ? 'Nombre: ' : 'Name: ') + name + '\n' + (es ? 'Teléfono: ' : 'Phone: ') + phone + '\n' +
    (es ? 'Personas: ' : 'Guests: ') + tr(String(f.get('guests'))) + '\n' + (es ? 'Partido: ' : 'Match: ') + tr(String(f.get('match'))) + '\n' +
    (es ? 'Zona: ' : 'Seating: ') + tr(String(f.get('seat') || 'No preference'));
  if (BOOKING_WHATSAPP) {
    window.open('https://wa.me/' + BOOKING_WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    msg.textContent = tr('Opening WhatsApp to send your request…'); msg.style.color = '#2E7D46';
  } else if (BOOKING_EMAIL) {
    window.location.href = 'mailto:' + BOOKING_EMAIL + '?subject=' + encodeURIComponent(tr('Booking request')) + '&body=' + encodeURIComponent(text);
    msg.textContent = tr('Opening your email app to send your request…'); msg.style.color = '#2E7D46';
  } else {
    msg.textContent = tr('Online booking is coming soon — please call or visit us to book.'); msg.style.color = '#7A1C2C';
  }
});
})();
