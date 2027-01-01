// Descriptors of the actual flag artwork, not country aliases. All catalogs
// and menus use the same filter. One bare color must not hijack logo searches
// or the common figurative sense of "red flag".
const labels = {
  white: 'белый white blanco branco blanca branca',
  red: 'красный red rojo vermelho roja vermelha',
  blue: 'синий blue azul azul azules azuis',
  lightblue: 'голубой lightblue celeste celeste',
  black: 'чёрный black negro preto negra preta',
  green: 'зелёный green verde verde',
  yellow: 'жёлтый yellow amarillo amarelo amarilla amarela gold golden золотой золотистый dorado dorada dourado dourada',
  orange: 'оранжевый orange naranja laranja anaranjada anaranjado',
  maroon: 'бордовый maroon granate vinho burgundy',
  purple: 'фиолетовый purple morado roxo violet púrpura morada roxa',
  pink: 'розовый pink rosa rosa',
  cross: 'крест cross cruz cruz крестом креста кресты крестами crosses cruces cruzes',
  stripe: 'полосы stripes franjas faixas полоса полосу полосой полосками полосатый полосами stripe striped bands band líneas listas listras listrada listrado rayas',
  horizontal: 'горизонтальный horizontal horizontal horizontal horizontales horizontais горизонтально',
  vertical: 'вертикальный vertical vertical vertical verticales verticais вертикально',
  diagonal: 'диагональ diagonal diagonal diagonal diagonales diagonais диагональный диагонали',
  circle: 'круг circle círculo círculo кругом круга кольцо кружок кружком circular round ring círculo anillo anel',
  disk: 'диск disc disco disco disk диском',
  star: 'звезда star estrella estrela звёзды звёзд звезду звездой звёздами звёздочки stars',
  sun: 'солнце sun sol sol солнцем солнца',
  crescent: 'полумесяц crescent luna lua полумесяцем полумесяца месяц луной месяцем луна moon crescente',
  triangle: 'треугольник triangle triángulo triângulo треугольником треугольный triangular',
  diamond: 'ромб diamond rombo losango ромбом ромба ромбы ромбами diamonds',
  emblem: 'герб emblem emblema brasão гербом coat эмблема эмблемой arms blason brasões',
  shield: 'щит shield escudo escudo щитом',
  bird: 'птица bird ave ave птицей птицы pájaro passaro',
  eagle: 'орёл eagle águila águia орлом орла',
  leaf: 'лист leaf hoja folha листом листок листочком leaves',
  maple: 'клён maple arce bordo кленовый клёном',
  trident: 'трезубец trident tridente tridente трезубцем',
  tree: 'дерево tree árbol árvore деревом кедр кедром сосна ёлка ёлкой cedar pine palm пальма пальмой',
  flower: 'цветок flower flor flor цветком лотос lotus',
  map: 'карта map mapa mapa картой контур контуром',
  crown: 'корона crown corona coroa короной',
  sword: 'меч sword espada espada мечом сабля саблей',
  ship: 'корабль ship barco barco кораблём лодка парусник лодкой парусником boat canoe velero vela',
  dragon: 'дракон dragon dragón dragão драконом',
  wave: 'волны waves olas ondas волнами wave',
  checkered: 'шашечки checkered cuadros quadriculada клетка клетку шашку шашечками клетчатый chequered ajedrez xadrez',
  rainbow: 'радуга rainbow arcoíris arcoíris радужный радугой',
  skull: 'череп skull calavera caveira черепом кости костями bones',
  castle: 'замок castle castillo castelo замком',
  compass: 'компас compass brújula bússola компасом',
  fork: 'развилка fork bifurcación bifurcação развилкой',
  gear: 'шестерня gear engranaje engrenagem шестерёнка шестерёнкой',
  hat: 'шляпа hat sombrero chapéu шляпой',
  keys: 'ключи keys llaves chaves ключами',
  legs: 'ноги legs piernas pernas ногами',
  lion: 'лев lion león leão львом',
  mountain: 'гора mountain montaña montanha горы горой горами mountains',
  pattern: 'орнамент pattern adorno padrão орнаментом узор узором',
  rays: 'лучи rays rayos raios лучами',
  temple: 'храм temple templo templo храмом',
  text: 'надпись text inscripción inscrição буквами надписью буквы letters script',
  union: 'британский union británica britânica british',
  wheel: 'колесо wheel rueda roda колесом',
  zigzag: 'зубцы zigzag dientes dentes зубцами зубчатый serrated',
};
const flag = /^(?:флаг(?:а|и|ом|ов|е|у)?|флажок|flags?|banderas?|bandeiras?)$/;
const colors = new Set(['white','red','blue','lightblue','black','green','yellow','orange','maroon','purple','pink']);
// Only ignore connecting words once the rest is recognized. In particular
// "flag of Spain" must keep using the normal country name search.
const skip = new Set(('у с со в из и на по какой какая страны чей цвет цвета фоне фон посередине центре сверху снизу ' +
  'a an the which what country is has of and on with in middle center background jack ' +
  'del de da do la el o en con y e com no na fondo fundo media meia').split(' '));
const simple = text => text.toLowerCase().replace(/ё/g, 'е')
  .normalize('NFD').replace(/([a-z])\p{M}+/gu, '$1').normalize('NFC');
let dictionary;

function lookup(word) {
  if (!dictionary) {
    dictionary = new Map();
    for (const [key, list] of Object.entries(labels)) {
      for (const form of list.split(' ')) {
        const name = simple(form);
        if (!dictionary.has(name)) dictionary.set(name, key);
      }
    }
  }
  const russian = word.replace(/(ая|яя|ое|ее|ые|ие|ую|юю|ого|его|ому|ему|ой|ей|ом|ем|ыми|ими|ым|им|ых|их|о|е)$/u, '');
  return dictionary.get(word) || dictionary.get(word.replace(/s$/, '')) ||
    dictionary.get(russian + 'ый') || dictionary.get(russian + 'ий') || dictionary.get(russian + 'ой');
}

export function flagQuery(input, onFlagsPage = false) {
  if (!input || input.length > 200 || !onFlagsPage && !/флаг|флажок|flag|bandei?ra/iu.test(input)) return;
  const words = simple(input).replace(/\blight[ -]blue\b|\bazul[ -]clar[oa]\b/g, 'lightblue')
    .replace(/\barco[\s-]+iris\b/g, 'arcoiris').match(/[\p{L}\d]+/gu);
  if (!words || !onFlagsPage && !words.some(word => flag.test(word))) return;
  const features = new Set();
  for (const word of words) {
    if (flag.test(word) || skip.has(word)) continue;
    const key = lookup(word);
    if (!key) return;
    features.add(key);
  }
  const keys = [...features];
  if (!keys.length || !onFlagsPage && keys.length === 1 && colors.has(keys[0])) return;
  return keys;
}

export function flagWords(keys, lang) {
  const pos = ['ru', 'en', 'es', 'pt-br'].indexOf(lang.toLowerCase());
  if (!keys.length || keys.some(k => !Object.hasOwn(labels, k))) return '';
  return keys.map(k => labels[k].split(' ')[pos < 0 ? 1 : pos]).join(' ');
}

// Exact motifs first. Use the order of colors as a tie breaker only, so a
// person describing a flag from memory can still find it in another order.
export function matchFlags(rows, keys) {
  const wanted = keys.filter(key => colors.has(key));
  const result = [];
  for (const row of rows) {
    if (!row.design) continue;
    const parts = row.design.split(' ');
    if (!keys.every(key => parts.includes(key) || key === 'shield' && parts.includes('emblem'))) continue;
    const order = wanted.every((key, i) => !i || parts.indexOf(key) > parts.indexOf(wanted[i - 1]));
    const other = parts.filter(key => colors.has(key) && !keys.includes(key)).length;
    const disk = keys.includes('circle') && parts.includes('disk');
    // Keep distinct territory codes even if the image is shared with a country.
    const shared = ['CP','MF','EA','HM','UM','BV','SJ'].includes(row.region);
    const plain = keys.length >= 2 && keys.every(key => colors.has(key)) && parts.includes('horizontal');
    const score = Number(disk) * 12 + Number(order) * 6 - other * 3 +
      Number(plain) - Number(shared) * 2 - parts.length / 50;
    result.push({ row, score });
  }
  return result.sort((a,b) => b.score - a.score).map(hit => hit.row);
}
