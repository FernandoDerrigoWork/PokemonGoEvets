// ==================== DATOS BASE DE TIPOS Y EFECTIVIDAD ====================
const TYPES_ES = {
  normal: { name: 'Normal', color: '#9ca3af' },
  fire: { name: 'Fuego', color: '#f97316' },
  water: { name: 'Agua', color: '#3b82f6' },
  electric: { name: 'Eléctrico', color: '#eab308' },
  grass: { name: 'Planta', color: '#22c55e' },
  ice: { name: 'Hielo', color: '#06b6d4' },
  fighting: { name: 'Lucha', color: '#dc2626' },
  poison: { name: 'Veneno', color: '#a855f7' },
  ground: { name: 'Tierra', color: '#d97706' },
  flying: { name: 'Volador', color: '#60a5fa' },
  psychic: { name: 'Psíquico', color: '#ec4899' },
  bug: { name: 'Bicho', color: '#84cc16' },
  rock: { name: 'Roca', color: '#b45309' },
  ghost: { name: 'Fantasma', color: '#7c3aed' },
  dragon: { name: 'Dragón', color: '#6366f1' },
  dark: { name: 'Siniestro', color: '#475569' },
  steel: { name: 'Acero', color: '#64748b' },
  fairy: { name: 'Hada', color: '#f472b6' }
};

const TYPE_CHART = {
  normal: { weak: ['fighting'], resist: [], immune: ['ghost'] },
  fire: { weak: ['water', 'ground', 'rock'], resist: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'], immune: [] },
  water: { weak: ['electric', 'grass'], resist: ['fire', 'water', 'ice', 'steel'], immune: [] },
  electric: { weak: ['ground'], resist: ['electric', 'flying', 'steel'], immune: [] },
  grass: { weak: ['fire', 'ice', 'poison', 'flying', 'bug'], resist: ['water', 'electric', 'grass', 'ground'], immune: [] },
  ice: { weak: ['fire', 'fighting', 'rock', 'steel'], resist: ['ice'], immune: [] },
  fighting: { weak: ['flying', 'psychic', 'fairy'], resist: ['bug', 'rock', 'dark'], immune: [] },
  poison: { weak: ['ground', 'psychic'], resist: ['grass', 'fighting', 'poison', 'bug', 'fairy'], immune: [] },
  ground: { weak: ['water', 'grass', 'ice'], resist: ['poison', 'rock'], immune: ['electric'] },
  flying: { weak: ['electric', 'ice', 'rock'], resist: ['grass', 'fighting', 'bug'], immune: ['ground'] },
  psychic: { weak: ['bug', 'ghost', 'dark'], resist: ['fighting', 'psychic'], immune: [] },
  bug: { weak: ['fire', 'flying', 'rock'], resist: ['grass', 'fighting', 'ground'], immune: [] },
  rock: { weak: ['water', 'grass', 'fighting', 'ground', 'steel'], resist: ['normal', 'fire', 'poison', 'flying'], immune: [] },
  ghost: { weak: ['ghost', 'dark'], resist: ['poison', 'bug'], immune: ['normal', 'fighting'] },
  dragon: { weak: ['ice', 'dragon', 'fairy'], resist: ['fire', 'water', 'electric', 'grass'], immune: [] },
  dark: { weak: ['fighting', 'bug', 'fairy'], resist: ['ghost', 'dark'], immune: ['psychic'] },
  steel: { weak: ['fire', 'fighting', 'ground'], resist: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'], immune: ['poison'] },
  fairy: { weak: ['poison', 'steel'], resist: ['fighting', 'bug', 'dark'], immune: ['dragon'] }
};

const WEATHER_BOOST = {
  grass: '☀️ Soleado', fire: '☀️ Soleado', ground: '☀️ Soleado',
  water: '🌧️ Lluvioso', electric: '🌧️ Lluvioso', bug: '🌧️ Lluvioso',
  normal: '⛅ Parc. Nublado', rock: '⛅ Parc. Nublado',
  fairy: '☁️ Nublado', fighting: '☁️ Nublado', poison: '☁️ Nublado',
  dragon: '💨 Viento', flying: '💨 Viento', psychic: '💨 Viento',
  ice: '❄️ Nieve', steel: '❄️ Nieve',
  dark: '🌫️ Niebla', ghost: '🌫️ Niebla'
};

// Placeholder Pokéball SVG (nunca reemplaza jefes desconocidos con Pikachu)
const POKEBALL_PLACEHOLDER_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<circle cx="50" cy="50" r="44" fill="#1e293b" stroke="#38bdf8" stroke-width="5"/>' +
  '<path d="M6 50 A44 44 0 0 1 94 50 Z" fill="#ef4444"/>' +
  '<rect x="6" y="46" width="88" height="8" fill="#0f172a"/>' +
  '<circle cx="50" cy="50" r="14" fill="#f8fafc" stroke="#0f172a" stroke-width="5"/>' +
  '</svg>'
);

// Mapa dinámico Nombre -> ID Pokédex (se enriquece automáticamente desde PokeAPI)
const POKEMON_NAME_TO_ID = {
  bulbasaur: 1, ivysaur: 2, venusaur: 3, charmander: 4, charmeleon: 5, charizard: 6,
  squirtle: 7, wartortle: 8, blastoise: 9, caterpie: 10, weedle: 13, pidgey: 16,
  rattata: 19, pikachu: 25, raichu: 26, sandshrew: 27, vulpix: 37, jigglypuff: 39,
  zubat: 41, oddish: 43, meowth: 52, psyduck: 54, growlithe: 58, arcanine: 59,
  poliwag: 60, abra: 63, alakazam: 65, machop: 66, machoke: 67, machamp: 68,
  bellsprout: 69, geodude: 74, ponyta: 77, slowpoke: 79, magnemite: 81, gastly: 92,
  haunter: 93, gengar: 94, onix: 95, voltorb: 100, exeggcute: 102, cubone: 104,
  marowak: 105, hitmonlee: 106, hitmonchan: 107, koffing: 109, rhyhorn: 111,
  chansey: 113, tangela: 114, kangaskhan: 115, horsea: 116, scyther: 123,
  electabuzz: 125, magmar: 126, pinsir: 127, tauros: 128, magikarp: 129,
  gyarados: 130, lapras: 131, ditto: 132, eevee: 133, vaporeon: 134, jolteon: 135,
  flareon: 136, porygon: 137, omanyte: 138, kabuto: 140, aerodactyl: 142,
  snorlax: 143, articuno: 144, zapdos: 145, moltres: 146, dratini: 147,
  dragonair: 148, dragonite: 149, mewtwo: 150, mew: 151,
  chikorita: 152, cyndaquil: 155, totodile: 158, pichu: 172, cleffa: 173,
  igglybuff: 174, togepi: 175, mareep: 179, marill: 183, sudowoodo: 185,
  wooper: 194, espeon: 196, umbreon: 197, murkrow: 198, misdreavus: 200,
  unown: 201, wobbufet: 202, wobbuffet: 202, girafarig: 203, pineco: 204,
  dunsparce: 206, gligar: 207, steelix: 208, snubbull: 209, qwilfish: 211,
  scizor: 212, shuckle: 213, heracross: 214, sneasel: 215, teddiursa: 216,
  swinub: 220, corsola: 222, remoraid: 223, delibird: 225, mantine: 226,
  skarmory: 227, houndour: 228, houndoom: 229, kingdra: 230, phanpy: 231,
  stantler: 234, smeargle: 235, tyrogue: 236, hitmontop: 237, smoochum: 238,
  elekid: 239, magby: 240, miltank: 241, blissey: 242, raikou: 243, entei: 244,
  suicune: 245, larvitar: 246, pupitar: 247, tyranitar: 248, lugia: 249,
  'ho-oh': 250, celebi: 251,
  treecko: 252, torchic: 255, blaziken: 257, mudkip: 258, swampert: 260,
  zigzagoon: 263, lotad: 270, seedot: 273, taillow: 276, wingull: 278,
  ralts: 280, gardevoir: 282, slakoth: 287, nincada: 290, whismur: 293,
  makuhita: 296, azurill: 298, nosepass: 299, skitty: 300, sableye: 302,
  mawile: 303, aron: 304, aggron: 306, meditite: 307, medicham: 308,
  electrike: 309, manectric: 310, plusle: 311, minun: 312, roselia: 315,
  carvanha: 318, wailmer: 320, numel: 322, camerupt: 323, torkoal: 324,
  spoink: 325, spinda: 327, trapinch: 328, cacnea: 331, swablu: 333,
  altaria: 334, zangoose: 335, seviper: 336, lunatone: 337, solrock: 338,
  barboach: 339, corphish: 341, baltoy: 343, lileep: 345, anorith: 347,
  feebas: 349, milotic: 350, castform: 351, kecleon: 352, shuppet: 353,
  banette: 354, duskull: 355, tropius: 357, chimecho: 358, absol: 359,
  wynaut: 360, snorunt: 361, glalie: 362, spheal: 363, clamperl: 366,
  relicanth: 369, luvdisc: 370, bagon: 371, shelgon: 372, salamence: 373,
  beldum: 374, metang: 375, metagross: 376, regirock: 377, regice: 378,
  registeel: 379, latias: 380, latios: 381, kyogre: 382, groudon: 383,
  rayquaza: 384, jirachi: 385, deoxys: 386,
  turtwig: 387, chimchar: 390, piplup: 393, starly: 396, bidoof: 399,
  shinx: 403, budew: 406, cranidos: 408, rampardos: 409, shieldon: 410,
  bastiodon: 411, burmy: 412, combee: 415, pachirisu: 417, buizel: 418,
  cherubi: 420, shellos: 422, drifloon: 425, buneary: 427, lopunny: 428,
  glameow: 431, chingling: 433, stunky: 434, bronzor: 436, bonsly: 438,
  'mime jr.': 439, happiny: 440, chatot: 441, spiritomb: 442, gible: 443,
  gabite: 444, garchomp: 445, munchlax: 446, riolu: 447, lucario: 448,
  hippopotas: 449, skorupi: 451, croagunk: 453, carnivine: 455, finneon: 456,
  mantyke: 458, snover: 459, abomasnow: 460, weavile: 461, magnezone: 462,
  rhyperior: 464, electivire: 466, magmortar: 467, togekiss: 468, yanmega: 469,
  leafeon: 470, glaceon: 471, gliscor: 472, mamoswine: 473, gallade: 475,
  froslass: 478, rotom: 479, uxie: 480, mesprit: 481, azelf: 482,
  dialga: 483, palkia: 484, heatran: 485, regigigas: 486, giratina: 487,
  cresselia: 488, phione: 489, manaphy: 490, darkrai: 491, shaymin: 492,
  arceus: 493,
  victini: 494, snivy: 495, tepig: 498, oshawott: 501, patrat: 504,
  lillipup: 506, purrloin: 509, pansage: 511, pansear: 513, panpour: 515,
  munna: 517, pidove: 519, blitzle: 522, roggenrola: 524, woobat: 527,
  drilbur: 529, excadrill: 530, audino: 531, timburr: 532, conkeldurr: 534,
  tympole: 535, throh: 538, sawk: 539, sewaddle: 540, venipede: 543,
  cottonee: 546, petilil: 548, basculin: 550, sandile: 551, darumaka: 554,
  maractus: 556, dwebble: 557, scraggy: 559, sigilyph: 561, yamask: 562,
  tirtouga: 564, archen: 566, trubbish: 568, zorua: 570, zoroark: 571,
  minccino: 572, gothita: 574, solosis: 577, ducklett: 580, vanillite: 582,
  deerling: 585, emolga: 587, karrablast: 588, foongus: 590, frillish: 592,
  alomomola: 594, joltik: 595, ferroseed: 597, klink: 599, tynamo: 602,
  elgyem: 605, litwick: 607, axew: 610, haxorus: 612, cubchoo: 613,
  cryogonal: 615, shelmet: 616, stunfisk: 618, mienfoo: 619, druddigon: 621,
  golett: 622, pawniard: 624, bisharp: 625, bouffalant: 626, rufflet: 627,
  vullaby: 629, heatmor: 631, durant: 632, deino: 633, hydreigon: 635,
  larvesta: 636, volcarona: 637, cobalion: 638, terrakion: 639, virizion: 640,
  tornadus: 641, thundurus: 642, reshiram: 643, zekrom: 644, landorus: 645,
  kyurem: 646, keldeo: 647, meloetta: 648, genesect: 649,
  chespin: 650, fennekin: 653, froakie: 656, greninja: 658, bunnelby: 659,
  fletchling: 661, scatterbug: 664, litleo: 667, flabébé: 669, flabebe: 669,
  skiddo: 672, pancham: 674, furfrou: 676, espurr: 677, honedge: 679,
  spritzee: 682, swirlix: 684, inkay: 686, binacle: 688, skrelp: 690,
  clauncher: 692, helioptile: 694, tyrunt: 696, amaura: 698, sylveon: 700,
  hawlucha: 701, dedenne: 702, carbink: 703, goomy: 704, goodra: 706,
  klefki: 707, phantump: 708, pumpkaboo: 710, bergmite: 712, noibat: 714,
  xerneas: 716, yveltal: 717, zygarde: 718, diancie: 719, hoopa: 720,
  volcanion: 721,
  rowlet: 722, litten: 725, incineroar: 727, popplio: 728, primarina: 730,
  pikipek: 731, yungoos: 734, grubbin: 736, crabrawler: 739, oricorio: 741,
  cutiefly: 742, rockruff: 744, lycanroc: 745, wishiwashi: 746, mareanie: 747,
  mudbray: 749, dewpider: 751, fomantis: 753, morelull: 755, salandit: 757,
  stufful: 759, bounsweet: 761, comfey: 764, oranguru: 765, passimian: 766,
  wimpod: 767, sandygast: 769, pyukumuku: 771, 'type: null': 772, silvally: 773,
  minior: 774, komala: 775, turtonator: 776, togedemaru: 777, mimikyu: 778,
  bruxish: 779, drampa: 780, dhelmise: 781, 'jangmo-o': 782, 'kommo-o': 784,
  'tapu koko': 785, 'tapu lele': 786, 'tapu bulu': 787, 'tapu fini': 788,
  cosmog: 789, solgaleo: 791, lunala: 792, nihilego: 793, buzzwole: 794,
  pheromosa: 795, xurkitree: 796, celesteela: 797, kartana: 798, guzzlord: 799,
  necrozma: 800, magearna: 801, marshadow: 802, poipole: 803, naganadel: 804,
  stakataka: 805, blacephalon: 806, zeraora: 807, meltan: 808, melmetal: 809,
  grookey: 810, rillaboom: 812, scorbunny: 813, cinderace: 815, sobble: 816,
  inteleon: 818, skwovet: 819, rookidee: 821, corviknight: 823, blipbug: 824,
  nickit: 827, gossifleur: 829, wooloo: 831, chewtle: 833, yamper: 835,
  rolycoly: 837, applin: 840, silicobra: 843, cramorant: 845, arrokuda: 846,
  toxel: 848, toxtricity: 849, sizzlipede: 850, clobbopus: 852, sinistea: 854,
  hatenna: 856, impidimp: 859, obstagoon: 862, perrserker: 863, cursola: 864,
  "sirfetch'd": 865, 'mr. rime': 866, runerigus: 867, milcery: 868,
  falinks: 870, pincurchin: 871, snom: 872, stonjourner: 874, eiscue: 875,
  indeedee: 876, morpeko: 877, cufant: 878, dracozolt: 880, dracovish: 882,
  duraludon: 884, dreepy: 885, dragapult: 887, zacian: 888, zamazenta: 889,
  eternatus: 890, kubfu: 891, urshifu: 892, zarude: 893, regieleki: 894,
  regidrago: 895, glastrier: 896, spectrier: 897, calyrex: 898, wyrdeer: 899,
  kleavor: 900, ursaluna: 901, basculegion: 902, sneasler: 903, overqwil: 904,
  enamorus: 905,
  sprigatito: 906, meowscarada: 908, fuecoco: 909, skeledirge: 911,
  quaxly: 912, quaquaval: 914, lechonk: 915, tarountula: 917, nymble: 919,
  pawmi: 921, pawmot: 923, tandemaus: 924, maushold: 925, fidough: 926,
  smoliv: 928, squawkabilly: 931, nacli: 932, garganacl: 934, charcadet: 935,
  armarouge: 936, ceruledge: 937, tadbulb: 938, wattrel: 940, maschiff: 942,
  shroodle: 944, bramblin: 946, toedscool: 948, klawf: 950, capsakid: 951,
  rellor: 953, flittle: 955, tinkatink: 957, tinkaton: 959, wiglett: 960,
  bombirdier: 962, finizen: 963, palafin: 964, varoom: 965, revavroom: 966,
  cyclizar: 967, orthworm: 968, glimmet: 969, greavard: 971, flamigo: 973,
  cetoddle: 974, cetitan: 975, veluza: 976, dondozo: 977, tatsugiri: 978,
  annihilape: 979, clodsire: 980, farigiraf: 981, dudunsparce: 982,
  kingambit: 983, 'great tusk': 984, 'roaring moon': 1005, gimmighoul: 999,
  gholdengo: 1000, frigibax: 996, arctibax: 997, baxcalibur: 998,
  'wo-chien': 1001, 'chien-pao': 1002, 'ting-lu': 1003, 'chi-yu': 1004,
  koraidon: 1007, miraidon: 1008, poltchageist: 1012, sinistcha: 1013,
  okidogi: 1014, munkidori: 1015, fezandipiti: 1016, ogerpon: 1017,
  archaludon: 1018, hydrapple: 1019, terapagos: 1024, pecharunt: 1025
};

let dexMapPromise = null;
async function ensureFullDexMap() {
  if (dexMapPromise) return dexMapPromise;
  dexMapPromise = (async () => {
    try {
      const res = await fetch('https://pokeapi.co/api/v2/pokemon-species?limit=1050');
      if (res.ok) {
        const data = await res.json();
        (data.results || []).forEach(sp => {
          const m = String(sp.url).match(/\/pokemon-species\/(\d+)\//);
          if (m) {
            POKEMON_NAME_TO_ID[sp.name.toLowerCase()] = parseInt(m[1], 10);
          }
        });
      }
    } catch (e) {
      // Usa el mapa local si no hay conexión a PokeAPI
    }
  })();
  return dexMapPromise;
}

// ==================== MOTOR DE TRADUCCIÓN INTEGRAL AL ESPAÑOL ====================
function localizePokemonName(raw) {
  if (!raw) return 'Pokémon';
  let name = String(raw).trim();

  name = name
    .replace(/^Shadow\s+(.+)$/i, '$1 Oscuro')
    .replace(/^Primal\s+(.+)$/i, '$1 Primigenio')
    .replace(/^Alolan\s+(.+)$/i, '$1 de Alola')
    .replace(/^Galarian\s+(.+)$/i, '$1 de Galar')
    .replace(/^Hisuian\s+(.+)$/i, '$1 de Hisui')
    .replace(/^Paldean\s+(.+)$/i, '$1 de Paldea')
    .replace(/^Origin Forme\s+(.+)$/i, '$1 (Forma Origen)')
    .replace(/^Altered Forme\s+(.+)$/i, '$1 (Forma Modificada)')
    .replace(/^Incarnate Forme\s+(.+)$/i, '$1 (Forma Avatar)')
    .replace(/^Therian Forme\s+(.+)$/i, '$1 (Forma Tótem)')
    .replace(/^Dawn Wings Necrozma$/i, 'Necrozma (Alas del Alba)')
    .replace(/^Dusk Mane Necrozma$/i, 'Necrozma (Melena Crepuscular)')
    .replace(/^White Kyurem$/i, 'Kyurem Blanco')
    .replace(/^Black Kyurem$/i, 'Kyurem Negro')
    .replace(/^Type:\s*Null$/i, 'Código Cero')
    .replace(/\(Origin\)/i, '(Forma Origen)')
    .replace(/\(Altered\)/i, '(Forma Modificada)')
    .replace(/\(Standard\)/i, '(Forma Estándar)')
    .replace(/\(Zen\)/i, '(Modo Daruma)')
    .replace(/\(Costume\)/i, '(Disfraz)')
    .replace(/wearing a (.+)/i, '(con disfraz especial)');

  return name;
}

function translateEventHeading(heading) {
  if (!heading) return 'Evento Oficial';
  const h = String(heading).trim();
  const map = [
    [/Community Day Classic/i, 'Día de la Comunidad Clásico'],
    [/Community Day/i, 'Día de la Comunidad'],
    [/Spotlight Hour/i, 'Hora Destacada'],
    [/Raid Hour/i, 'Hora de Incursiones'],
    [/Raid Day/i, 'Día de Incursiones'],
    [/Research Day/i, 'Día de Investigación'],
    [/Hatch Day/i, 'Día de Eclosiones'],
    [/Max Battle Day/i, 'Día de Combates Max'],
    [/Max Monday/i, 'Lunes Max'],
    [/GO Battle Weekend/i, 'Fin de Semana de Combates GO'],
    [/GO Battle Day/i, 'Día de Combates GO'],
    [/GO Battle League/i, 'Liga Combates GO'],
    [/Team GO Rocket Takeover/i, 'Invasión Team GO Rocket'],
    [/Team GO Rocket/i, 'Team GO Rocket'],
    [/PokéStop Showcase/i, 'Exhibición de Poképaradas'],
    [/Timed Research/i, 'Investigación Temporal'],
    [/Special Research/i, 'Investigación Especial'],
    [/Field Research/i, 'Investigación de Campo'],
    [/Collection Challenge/i, 'Desafío de Colección'],
    [/Season/i, 'Temporada'],
    [/Live Event/i, 'Evento Presencial'],
    [/Event/i, 'Evento Especial']
  ];
  for (const [rx, es] of map) {
    if (rx.test(h)) return h.replace(rx, es);
  }
  return h;
}

function translateEventTitle(title) {
  if (!title) return 'Evento Pokémon GO';
  let t = String(title).trim();
  const months = [
    [/\bJanuary\b/gi, 'Enero'], [/\bFebruary\b/gi, 'Febrero'], [/\bMarch\b/gi, 'Marzo'],
    [/\bApril\b/gi, 'Abril'], [/\bMay\b/gi, 'Mayo'], [/\bJune\b/gi, 'Junio'],
    [/\bJuly\b/gi, 'Julio'], [/\bAugust\b/gi, 'Agosto'], [/\bSeptember\b/gi, 'Septiembre'],
    [/\bOctober\b/gi, 'Octubre'], [/\bNovember\b/gi, 'Noviembre'], [/\bDecember\b/gi, 'Diciembre']
  ];
  months.forEach(([rx, es]) => { t = t.replace(rx, es); });

  t = t
    .replace(/Community Day Classic/gi, 'Día de la Comunidad Clásico')
    .replace(/Community Day/gi, 'Día de la Comunidad')
    .replace(/Spotlight Hour/gi, 'Hora Destacada')
    .replace(/Raid Hour/gi, 'Hora de Incursiones')
    .replace(/Raid Day/gi, 'Día de Incursiones')
    .replace(/Research Day/gi, 'Día de Investigación')
    .replace(/Hatch Day/gi, 'Día de Eclosiones')
    .replace(/Max Monday/gi, 'Lunes Max')
    .replace(/GO Battle Weekend/gi, 'Fin de Semana de Combates GO')
    .replace(/GO Battle Day/gi, 'Día de Combates GO')
    .replace(/GO Battle League/gi, 'Liga Combates GO')
    .replace(/PokéStop Showcase/gi, 'Exhibición de Poképaradas')
    .replace(/Team GO Rocket Takeover/gi, 'Invasión del Team GO Rocket')
    .replace(/Season of /gi, 'Temporada: ');

  return localizePokemonName(t);
}

function translateBonusText(text) {
  if (!text) return '';
  let s = String(text).trim();

  const rules = [
    [/(\d+[×x])\s*Catch XP/gi, '$1 PX por captura'],
    [/(\d+[×x])\s*Catch Stardust/gi, '$1 Polvos Estelares por captura'],
    [/(\d+[×x])\s*Catch Candy/gi, '$1 Caramelos por captura'],
    [/(\d+[×x])\s*Transfer Candy/gi, '$1 Caramelos por transferir Pokémon'],
    [/(\d+[×x])\s*Evolution XP/gi, '$1 PX por evolucionar Pokémon'],
    [/(\d+[×x])\s*Hatch XP/gi, '$1 PX por eclosionar huevos'],
    [/(\d+[×x])\s*Hatch Stardust/gi, '$1 Polvos Estelares por eclosionar huevos'],
    [/(\d+[×x])\s*Hatch Candy/gi, '$1 Caramelos por eclosionar huevos'],
    [/(\d+[×x])\s*chance for Trainers level 31 and up to receive Candy XL from catching Pokémon/gi, 'Doble probabilidad de conseguir Caramelos ++ (XL) al capturar (Entrenadores nivel 31+)'],
    [/1\/2 Hatch Distance/gi, 'Mitad de distancia para eclosionar huevos colocados en incubadoras'],
    [/1\/4 Hatch Distance/gi, 'Un cuarto (1/4) de distancia para eclosionar huevos'],
    [/Lure Modules activated during the event will last for three hours/gi, 'Los Módulos Cebo activados durante el evento durarán 3 horas'],
    [/Incense \(excluding Daily Adventure Incense\) activated during the event will last for three hours/gi, 'El Incienso (excepto el Incienso de Aventura Diario) durará 3 horas'],
    [/Take a few snapshots during Community Day for a surprise!?/gi, '¡Sacá instantáneas (fotos) durante el evento para encontrar Pokémon sorpresa!'],
    [/Trades made will require 50% less Stardust/gi, 'Los intercambios costarán un 50% menos de Polvos Estelares'],
    [/One additional Special Trade can be made for a maximum of two for the day/gi, 'Podés realizar 1 intercambio especial adicional (máximo 2 en el día)'],
    [/Increased chance to encounter Shiny/gi, 'Mayor probabilidad de encontrar su versión Variocolor (Shiny)'],
    [/Featured Attack/gi, 'Ataque exclusivo destacado al evolucionar'],
    [/Event-themed Field Research/gi, 'Misiones de investigación de campo temáticas en Poképaradas'],
    [/Timed Research/gi, 'Investigación temporal disponible en la vista Hoy'],
    [/Special Research/gi, 'Investigación especial disponible'],
    [/Wild spawns/gi, 'Apariciones especiales en estado salvaje'],
    [/Remote Raid Pass limit increased to (\d+)/gi, 'Límite de Pases de Incursión Remota aumentado a $1 por día'],
    [/Up to (\d+) free Raid Passes from spinning Gym Photo Discs/gi, 'Hasta $1 Pases de Incursión gratuitos al girar fotodiscos de gimnasios']
  ];

  rules.forEach(([rx, rep]) => { s = s.replace(rx, rep); });
  return s;
}

function translateTypeWord(enType) {
  const map = {
    normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico',
    grass: 'Planta', ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno',
    ground: 'Tierra', flying: 'Volador', psychic: 'Psíquico', bug: 'Bicho',
    rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón', dark: 'Siniestro',
    steel: 'Acero', fairy: 'Hada'
  };
  return map[String(enType).toLowerCase()] || enType;
}

function translateTaskToEs(text) {
  if (!text) return 'Misión de investigación de campo';
  let s = String(text).trim();

  s = s.replace(/\b(Normal|Fire|Water|Electric|Grass|Ice|Fighting|Poison|Ground|Flying|Psychic|Bug|Rock|Ghost|Dragon|Dark|Steel|Fairy)-type\b/gi,
    (_, t) => `de tipo ${translateTypeWord(t)}`
  );

  const taskRules = [
    [/^Catch (\d+) (de tipo [^\s]+) Pokémon$/i, 'Captura $1 Pokémon $2'],
    [/^Catch a (de tipo [^\s]+) Pokémon$/i, 'Captura un Pokémon $1'],
    [/^Catch (\d+) Pokémon with Weather Boost$/i, 'Captura $1 Pokémon potenciados por el clima'],
    [/^Catch (\d+) different species of Pokémon$/i, 'Captura $1 especies diferentes de Pokémon'],
    [/^Catch (\d+) Shadow Pokémon$/i, 'Captura $1 Pokémon Oscuros'],
    [/^Catch (\d+) Pokémon$/i, 'Captura $1 Pokémon'],
    [/^Make (\d+) Excellent Curveball Throws in a row$/i, 'Haz $1 lanzamientos curvos excelentes seguidos'],
    [/^Make (\d+) Great Curveball Throws in a row$/i, 'Haz $1 grandes lanzamientos curvos seguidos'],
    [/^Make (\d+) Nice Curveball Throws in a row$/i, 'Haz $1 buenos lanzamientos curvos seguidos'],
    [/^Make (\d+) Excellent Throws in a row$/i, 'Haz $1 lanzamientos excelentes seguidos'],
    [/^Make (\d+) Great Throws in a row$/i, 'Haz $1 grandes lanzamientos seguidos'],
    [/^Make (\d+) Nice Throws in a row$/i, 'Haz $1 buenos lanzamientos seguidos'],
    [/^Make (\d+) Excellent Curveball Throws$/i, 'Haz $1 lanzamientos curvos excelentes'],
    [/^Make (\d+) Great Curveball Throws$/i, 'Haz $1 grandes lanzamientos curvos'],
    [/^Make (\d+) Excellent Throws$/i, 'Haz $1 lanzamientos excelentes'],
    [/^Make (\d+) Great Throws$/i, 'Haz $1 grandes lanzamientos'],
    [/^Make (\d+) Nice Throws$/i, 'Haz $1 buenos lanzamientos'],
    [/^Make (\d+) Curveball Throws$/i, 'Haz $1 lanzamientos curvos'],
    [/^Use (\d+) Berries to help catch Pokémon$/i, 'Usa $1 Bayas para ayudarte a capturar Pokémon'],
    [/^Use (\d+) Pinap Berries while catching Pokémon$/i, 'Usa $1 Bayas Pinia al capturar Pokémon'],
    [/^Use (\d+) Razz Berries while catching Pokémon$/i, 'Usa $1 Bayas Frambu al capturar Pokémon'],
    [/^Use (\d+) Nanab Berries while catching Pokémon$/i, 'Usa $1 Bayas Latano al capturar Pokémon'],
    [/^Power up Pokémon (\d+) times$/i, 'Da más poder a un Pokémon $1 veces'],
    [/^Evolve (\d+) Pokémon$/i, 'Evoluciona $1 Pokémon'],
    [/^Evolve a Pokémon$/i, 'Evoluciona un Pokémon'],
    [/^Win (\d+) raids$/i, 'Gana $1 incursiones'],
    [/^Win a raid$/i, 'Gana una incursión'],
    [/^Win in the GO Battle League (\d+) times$/i, 'Gana $1 combates en la Liga Combates GO'],
    [/^Win a Trainer Battle in the GO Battle League$/i, 'Gana un combate en la Liga Combates GO'],
    [/^Defeat (\d+) Team GO Rocket Grunts$/i, 'Derrota a $1 Reclutas del Team GO Rocket'],
    [/^Defeat a Team GO Rocket Leader$/i, 'Derrota a un Líder del Team GO Rocket'],
    [/^Purify (\d+) Shadow Pokémon$/i, 'Purifica $1 Pokémon Oscuros'],
    [/^Hatch (\d+) Eggs$/i, 'Eclosiona $1 huevos'],
    [/^Hatch an Egg$/i, 'Eclosiona un huevo'],
    [/^Spin (\d+) PokéStops or Gyms$/i, 'Gira $1 Poképaradas o Gimnasios'],
    [/^Earn (\d+) candies walking with your buddy$/i, 'Consigue $1 caramelos caminando con tu compañero'],
    [/^Earn (\d+) hearts with your buddy$/i, 'Consigue $1 corazones con tu compañero'],
    [/^Take (\d+) snapshots of wild Pokémon$/i, 'Saca $1 instantáneas de Pokémon salvajes'],
    [/^Take a snapshot of a wild Pokémon$/i, 'Saca una instantánea de un Pokémon salvaje'],
    [/^Send (\d+) Gifts and add a sticker to each$/i, 'Envía $1 regalos con una pegatina en cada uno'],
    [/^Send (\d+) Gifts to friends$/i, 'Envía $1 regalos a amigos'],
    [/^Trade a Pokémon$/i, 'Intercambia un Pokémon'],
    [/^Explore (\d+) km$/i, 'Explora $1 km'],
    [/^Complete (\d+) Field Research tasks$/i, 'Completa $1 tareas de investigación de campo']
  ];

  for (const [rx, rep] of taskRules) {
    if (rx.test(s)) return s.replace(rx, rep);
  }
  return s;
}

// ==================== RESPALDOS CURADOS EN ESPAÑOL ====================
const FALLBACK_RAIDS = [
  { id: 384, name: 'Rayquaza', tier: '5', types: ['dragon', 'flying'], shiny: true, cp20: 2191, cp25: 2739, counters: ['Mamoswine Oscuro', 'Baxcalibur', 'Kyurem Blanco/Negro', 'Weavile Oscuro'] },
  { id: 150, name: 'Mewtwo', tier: '5', types: ['psychic'], shiny: true, cp20: 2387, cp25: 2984, counters: ['Mega-Tyranitar', 'Necrozma (Alas del Alba)', 'Hydreigon', 'Mega-Gengar'] },
  { id: 448, name: 'Mega-Lucario', tier: 'mega', types: ['fighting', 'steel'], shiny: true, cp20: 1544, cp25: 1930, counters: ['Groudon Primigenio', 'Mega-Blaziken', 'Mega-Charizard Y', 'Terrakion'] },
  { id: 6, name: 'Mega-Charizard Y', tier: 'mega', types: ['fire', 'flying'], shiny: true, cp20: 1651, cp25: 2064, counters: ['Mega-Tyranitar', 'Rhyperior Oscuro', 'Rampardos', 'Mega-Diancie'] },
  { id: 248, name: 'Tyranitar Oscuro', tier: 'shadow', types: ['rock', 'dark'], shiny: true, cp20: 2191, cp25: 2739, counters: ['Mega-Lucario', 'Terrakion', 'Conkeldurr', 'Machamp Oscuro'] },
  { id: 145, name: 'Zapdos Oscuro', tier: 'shadow', types: ['electric', 'flying'], shiny: true, cp20: 2015, cp25: 2519, counters: ['Mamoswine Oscuro', 'Rhyperior', 'Rampardos', 'Baxcalibur'] },
  { id: 445, name: 'Garchomp', tier: '3', types: ['dragon', 'ground'], shiny: true, cp20: 2264, cp25: 2830, counters: ['Mamoswine', 'Weavile', 'Glaceon', 'Mega-Gardevoir'] },
  { id: 68, name: 'Machamp', tier: '3', types: ['fighting'], shiny: true, cp20: 1746, cp25: 2183, counters: ['Mewtwo', 'Mega-Rayquaza', 'Mega-Alakazam', 'Gardevoir'] },
  { id: 147, name: 'Dratini', tier: '1', types: ['dragon'], shiny: true, cp20: 574, cp25: 718, counters: ['Cualquier atacante Hielo, Dragón o Hada'] },
  { id: 704, name: 'Goomy', tier: '1', types: ['dragon'], shiny: true, cp20: 557, cp25: 697, counters: ['Cualquier atacante Hielo, Dragón o Hada'] }
];

const FALLBACK_RESEARCH = [
  {
    task: 'Haz 5 grandes lanzamientos seguidos',
    category: 'throw',
    rewards: [{ id: 327, name: 'Spinda', shiny: true, cp15: 523 }]
  },
  {
    task: 'Haz 3 lanzamientos excelentes seguidos',
    category: 'throw',
    rewards: [
      { id: 246, name: 'Larvitar', shiny: true, cp15: 445 },
      { id: 374, name: 'Beldum', shiny: true, cp15: 418 },
      { id: 443, name: 'Gible', shiny: true, cp15: 477 }
    ]
  },
  {
    task: 'Gana una incursión',
    category: 'battle',
    rewards: [
      { id: 408, name: 'Cranidos', shiny: true, cp15: 780 },
      { id: 410, name: 'Shieldon', shiny: true, cp15: 382 }
    ]
  },
  {
    task: 'Gana 5 incursiones',
    category: 'battle',
    rewards: [
      { id: 142, name: 'Aerodactyl', shiny: true, cp15: 1193 },
      { id: 105, name: 'Marowak de Alola', shiny: true, cp15: 786 }
    ]
  },
  {
    task: 'Captura 5 Pokémon potenciados por el clima',
    category: 'catch',
    rewards: [
      { id: 37, name: 'Vulpix', shiny: true, cp15: 378 },
      { id: 60, name: 'Poliwag', shiny: true, cp15: 355 },
      { id: 459, name: 'Snover', shiny: true, cp15: 497 }
    ]
  },
  {
    task: 'Captura 7 especies diferentes de Pokémon',
    category: 'catch',
    rewards: [{ id: 129, name: 'Magikarp', shiny: true, cp15: 117 }]
  },
  {
    task: 'Consigue 2 caramelos caminando con tu compañero',
    category: 'buddy',
    rewards: [
      { id: 618, name: 'Stunfisk de Galar', shiny: true, cp15: 926 },
      { id: 597, name: 'Ferroseed', shiny: true, cp15: 404 }
    ]
  },
  {
    task: 'Eclosiona un huevo',
    category: 'buddy',
    rewards: [
      { id: 226, name: 'Mantine', shiny: true, cp15: 903 },
      { id: 559, name: 'Scraggy', shiny: true, cp15: 588 }
    ]
  },
  {
    task: 'Da más poder a un Pokémon 5 veces',
    category: 'event',
    rewards: [
      { id: 1, name: 'Bulbasaur', shiny: true, cp15: 477 },
      { id: 4, name: 'Charmander', shiny: true, cp15: 420 },
      { id: 7, name: 'Squirtle', shiny: true, cp15: 405 }
    ]
  }
];

const FALLBACK_EGGS = [
  { id: 172, name: 'Pichu', eggType: '2 km', sync: false, shiny: true, cp20: 270, types: ['electric'] },
  { id: 173, name: 'Cleffa', eggType: '2 km', sync: false, shiny: true, cp20: 383, types: ['fairy'] },
  { id: 446, name: 'Munchlax', eggType: '2 km', sync: false, shiny: true, cp20: 1068, types: ['normal'] },
  { id: 957, name: 'Tinkatink', eggType: '2 km', sync: false, shiny: false, cp20: 548, types: ['fairy', 'steel'] },
  { id: 236, name: 'Tyrogue', eggType: '5 km', sync: false, shiny: true, cp20: 281, types: ['fighting'] },
  { id: 447, name: 'Riolu', eggType: '5 km', sync: false, shiny: true, cp20: 567, types: ['fighting'] },
  { id: 921, name: 'Pawmi', eggType: '5 km', sync: false, shiny: true, cp20: 365, types: ['electric'] },
  { id: 52, name: 'Meowth de Galar', eggType: '7 km', sync: false, shiny: true, cp20: 604, types: ['steel'] },
  { id: 618, name: 'Stunfisk de Galar', eggType: '7 km', sync: false, shiny: true, cp20: 1235, types: ['ground', 'steel'] },
  { id: 554, name: 'Darumaka de Galar', eggType: '7 km', sync: false, shiny: true, cp20: 824, types: ['ice'] },
  { id: 636, name: 'Larvesta', eggType: '10 km', sync: false, shiny: true, cp20: 848, types: ['bug', 'fire'] },
  { id: 996, name: 'Frigibax', eggType: '10 km', sync: false, shiny: true, cp20: 713, types: ['dragon', 'ice'] },
  { id: 885, name: 'Dreepy', eggType: '10 km', sync: false, shiny: false, cp20: 472, types: ['dragon', 'ghost'] },
  { id: 935, name: 'Charcadet', eggType: '10 km', sync: false, shiny: true, cp20: 440, types: ['fire'] },
  { id: 624, name: 'Pawniard', eggType: '12 km', sync: false, shiny: true, cp20: 819, types: ['dark', 'steel'] },
  { id: 629, name: 'Vullaby', eggType: '12 km', sync: false, shiny: true, cp20: 727, types: ['dark', 'flying'] },
  { id: 757, name: 'Salandit', eggType: '12 km', sync: false, shiny: true, cp20: 641, types: ['poison', 'fire'] },
  { id: 965, name: 'Varoom', eggType: '12 km', sync: false, shiny: false, cp20: 632, types: ['steel', 'poison'] },
  { id: 443, name: 'Gible', eggType: '10 km', sync: true, shiny: true, cp20: 635, types: ['dragon', 'ground'] },
  { id: 374, name: 'Beldum', eggType: '10 km', sync: true, shiny: true, cp20: 558, types: ['steel', 'psychic'] }
];

const KANTO_SAMPLE = [
  { id: 1, name: 'Bulbasaur', types: ['grass', 'poison'] },
  { id: 4, name: 'Charmander', types: ['fire'] },
  { id: 7, name: 'Squirtle', types: ['water'] },
  { id: 25, name: 'Pikachu', types: ['electric'] },
  { id: 39, name: 'Jigglypuff', types: ['normal', 'fairy'] },
  { id: 52, name: 'Meowth', types: ['normal'] },
  { id: 54, name: 'Psyduck', types: ['water'] },
  { id: 59, name: 'Arcanine', types: ['fire'] },
  { id: 65, name: 'Alakazam', types: ['psychic'] },
  { id: 68, name: 'Machamp', types: ['fighting'] },
  { id: 94, name: 'Gengar', types: ['ghost', 'poison'] },
  { id: 130, name: 'Gyarados', types: ['water', 'flying'] },
  { id: 131, name: 'Lapras', types: ['water', 'ice'] },
  { id: 133, name: 'Eevee', types: ['normal'] },
  { id: 143, name: 'Snorlax', types: ['normal'] },
  { id: 149, name: 'Dragonite', types: ['dragon', 'flying'] },
  { id: 150, name: 'Mewtwo', types: ['psychic'] },
  { id: 151, name: 'Mew', types: ['psychic'] }
];

// ==================== ESTADO GLOBAL ====================
let state = {
  raids: [...FALLBACK_RAIDS],
  events: [],
  research: [...FALLBACK_RESEARCH],
  eggs: [...FALLBACK_EGGS],
  activeTier: 'all',
  raidSearch: '',
  eventFilter: 'active',
  researchCat: 'all',
  researchSearch: '',
  eggDist: 'all',
  eggSearch: '',
  eggShinyView: false,
  selectedBoss: null,
  shinyModal: false
};

// ==================== UTILIDADES DE FECHA Y SPRITES ====================
function parseLocalDate(str) {
  if (!str || typeof str !== 'string') return null;
  if (/[Zz]|[+-]\d{2}:\d{2}$/.test(str)) {
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : d.getTime();
  }
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (m) {
    return new Date(
      Number(m[1]),
      Number(m[2]) - 1,
      Number(m[3]),
      m[4] ? Number(m[4]) : 0,
      m[5] ? Number(m[5]) : 0,
      m[6] ? Number(m[6]) : 0
    ).getTime();
  }
  const fallback = new Date(str).getTime();
  return isNaN(fallback) ? null : fallback;
}

function formatShortDate(ts) {
  if (!ts) return '—';
  return new Date(ts).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatFullDateEs(ts) {
  if (!ts) return 'Por confirmar';
  return new Date(ts).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatDurationEs(startTs, endTs) {
  if (!startTs || !endTs || endTs <= startTs) return 'Duración variable';
  const mins = Math.round((endTs - startTs) / 60000);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  if (days > 0 && hours > 0) return `${days} día${days > 1 ? 's' : ''} y ${hours} h`;
  if (days > 0) return `${days} día${days > 1 ? 's' : ''}`;
  if (hours > 0) return `${hours} hora${hours > 1 ? 's' : ''}`;
  return `${mins} minutos`;
}

function formatCountdown(targetTs, prefix = 'Termina en') {
  if (!targetTs) return '';
  const diff = targetTs - Date.now();
  if (diff <= 0) return 'Finalizado';
  const mins = Math.floor(diff / 60000);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  const remMins = mins % 60;
  if (days > 0) return `${prefix} ${days}d ${hours}h`;
  if (hours > 0) return `${prefix} ${hours}h ${remMins}m`;
  return `${prefix} ${remMins} min`;
}

// Extrae el ID de Pokédex desde URLs actuales (/pm371.icon.png) y clásicas (pokemon_icon_371_00.png)
function extractDexId(imageUrl) {
  if (!imageUrl) return null;
  const str = String(imageUrl);
  const patterns = [
    /(?:\/pm|pokemon_icon_(?:pm)?)0*(\d{1,4})(?:[._-]|$)/i,
    /\/official-artwork\/(?:shiny\/)?0*(\d{1,4})\.png/i,
    /\/pokemon\/0*(\d{1,4})\.png/i
  ];
  for (const rx of patterns) {
    const m = str.match(rx);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num > 0 && num <= 1025) return num;
    }
  }
  return null;
}

function resolvePokemonId(name, imageUrl = '') {
  const fromUrl = extractDexId(imageUrl);
  if (fromUrl) return fromUrl;

  if (name) {
    const rawLower = String(name).toLowerCase().trim();
    if (POKEMON_NAME_TO_ID[rawLower]) return POKEMON_NAME_TO_ID[rawLower];

    const cleaned = rawLower
      .replace(/^(mega-|mega\s+|shadow\s+|primal\s+|alolan\s+|galarian\s+|hisuian\s+|paldean\s+)/i, '')
      .replace(/\s+(oscuro|primigenio|de alola|de galar|de hisui|de paldea|blanco|negro)$/i, '')
      .replace(/\([^)]*\)/g, '')
      .trim();

    if (POKEMON_NAME_TO_ID[cleaned]) return POKEMON_NAME_TO_ID[cleaned];

    const firstWord = cleaned.split(/\s+/)[0];
    if (POKEMON_NAME_TO_ID[firstWord]) return POKEMON_NAME_TO_ID[firstWord];
  }
  return null;
}

function isSpecialFormSprite(name = '', imageUrl = '') {
  const combined = `${name} ${imageUrl}`.toLowerCase();
  return /mega|primal|primigeni|alola|galar|hisui|paldea|origin|origen|therian|tótem|dawn|dusk|white|black|blanco|negro|\.f[a-z0-9_]+/i.test(combined);
}

function getSpriteUrl(id, shiny = false, fallbackImg = '', preferFallback = false) {
  if (!shiny && preferFallback && fallbackImg) {
    return fallbackImg;
  }
  if (id && Number(id) > 0) {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${Number(id)}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${Number(id)}.png`;
  }
  return fallbackImg || POKEBALL_PLACEHOLDER_SVG;
}

function handleSpriteError(imgEl, rawFallback = '', dexId = 0) {
  const artworkUrl = dexId && Number(dexId) > 0
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${Number(dexId)}.png`
    : '';
  if (rawFallback && imgEl.src !== rawFallback && !imgEl.dataset.triedRaw) {
    imgEl.dataset.triedRaw = '1';
    imgEl.src = rawFallback;
    return;
  }
  if (artworkUrl && imgEl.src !== artworkUrl && !imgEl.dataset.triedArt) {
    imgEl.dataset.triedArt = '1';
    imgEl.src = artworkUrl;
    return;
  }
  imgEl.onerror = null;
  imgEl.src = POKEBALL_PLACEHOLDER_SVG;
}

function renderTypeBadge(typeKey) {
  const t = TYPES_ES[typeKey] || { name: typeKey, color: '#64748b' };
  return `<span class="type-badge" style="background:${t.color}">${t.name}</span>`;
}

function calculateTypeEffectiveness(types) {
  const scores = {};
  Object.keys(TYPES_ES).forEach(atk => { scores[atk] = 1; });

  types.forEach(def => {
    const info = TYPE_CHART[def];
    if (!info) return;
    info.weak.forEach(t => { scores[t] *= 1.6; });
    info.resist.forEach(t => { scores[t] *= 0.625; });
    info.immune.forEach(t => { scores[t] *= 0.390625; });
  });

  const doubleWeak = [];
  const weak = [];
  const resist = [];

  Object.entries(scores).forEach(([type, mult]) => {
    if (mult >= 2.4) doubleWeak.push(type);
    else if (mult >= 1.5) weak.push(type);
    else if (mult <= 0.65) resist.push(type);
  });

  return { doubleWeak, weak, resist };
}

function getWeatherBoosts(types) {
  const boosts = new Set();
  types.forEach(t => {
    if (WEATHER_BOOST[t]) boosts.add(WEATHER_BOOST[t]);
  });
  return Array.from(boosts);
}

// ==================== EXTRACCIÓN ENRIQUECIDA DE EVENTOS EN ESPAÑOL ====================
function normalizePokeEntry(item) {
  if (!item) return null;
  if (typeof item === 'string') {
    const name = localizePokemonName(item);
    return { name, image: '', id: resolvePokemonId(item, ''), shiny: false, extra: '' };
  }
  const rawName = item.name || item.pokemon || item.species || '';
  if (!rawName) return null;
  const image = item.image || item.icon || '';
  const extra = item.eggType || item.distance || item.tier || '';
  return {
    name: localizePokemonName(rawName),
    image,
    id: resolvePokemonId(rawName, image),
    shiny: Boolean(item.canBeShiny || item.shiny),
    extra
  };
}

function dedupePokeList(list) {
  const seen = new Set();
  return list.filter(p => {
    if (!p || !p.name) return false;
    const key = p.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function buildEventDetails(ev, translatedTitle, translatedHeading) {
  const extra = ev.extraData || {};
  const bonuses = [];
  const featuredPokemon = [];
  const raidBosses = [];
  const shinyPokemon = [];
  const eggPokemon = [];
  const researchTasks = [];
  const moves = [];
  const notes = [];
  const tips = [];

  const pushPoke = (targetArr, rawList) => {
    if (!Array.isArray(rawList)) return;
    rawList.forEach(item => {
      const parsed = normalizePokeEntry(item);
      if (parsed) targetArr.push(parsed);
    });
  };

  if (Array.isArray(extra.bonuses)) {
    extra.bonuses.forEach(b => bonuses.push(translateBonusText(b.text || b.title || b)));
  }
  if (Array.isArray(extra.bonusDisclaimers)) {
    extra.bonusDisclaimers.forEach(d => notes.push(translateBonusText(d)));
  }
  pushPoke(featuredPokemon, extra.spawns);
  pushPoke(shinyPokemon, extra.shinies);
  pushPoke(eggPokemon, extra.eggs);

  if (Array.isArray(extra.moves)) {
    extra.moves.forEach(m => {
      const mName = m.name || m.move || '';
      const pName = m.pokemon ? localizePokemonName(m.pokemon) : '';
      if (mName) moves.push(pName ? `${pName}: ${mName}` : mName);
    });
  }

  [extra.raidbattles, extra.raids].forEach(rb => {
    if (!rb) return;
    if (Array.isArray(rb)) {
      pushPoke(raidBosses, rb);
    } else if (typeof rb === 'object') {
      pushPoke(raidBosses, rb.bosses);
      pushPoke(raidBosses, rb.tier5);
      pushPoke(raidBosses, rb.mega);
      pushPoke(raidBosses, rb.shadow);
      pushPoke(raidBosses, rb.tier3);
      pushPoke(raidBosses, rb.tier1);
      pushPoke(shinyPokemon, rb.shinies);
    }
  });

  const parseResearchArray = (arr) => {
    if (!Array.isArray(arr)) return;
    arr.forEach(r => {
      if (typeof r === 'string') {
        researchTasks.push({ task: translateTaskToEs(r), rewards: [] });
        return;
      }
      const taskText = translateTaskToEs(r.task || r.text || r.title || '');
      const rewards = [];
      if (Array.isArray(r.rewards)) {
        r.rewards.forEach(rw => {
          const p = normalizePokeEntry(rw);
          if (p) rewards.push(p);
        });
      } else if (r.reward) {
        const p = normalizePokeEntry(r.reward);
        if (p) rewards.push(p);
      }
      if (taskText) researchTasks.push({ task: taskText, rewards });
    });
  };
  parseResearchArray(extra.research);
  parseResearchArray(extra.fieldresearch);
  parseResearchArray(extra.timedresearch);
  parseResearchArray(extra.specialresearch);

  if (extra.communityday) {
    const cd = extra.communityday;
    if (Array.isArray(cd.bonuses)) {
      cd.bonuses.forEach(b => bonuses.push(translateBonusText(b.text || b)));
    }
    pushPoke(featuredPokemon, cd.spawns);
    pushPoke(shinyPokemon, cd.shinies);
    if (Array.isArray(cd.bonusDisclaimers)) {
      cd.bonusDisclaimers.forEach(d => notes.push(translateBonusText(d)));
    }
    parseResearchArray(cd.specialresearch);
    parseResearchArray(cd.timedresearch);
    tips.push('Activá una Megaevolución del mismo tipo que el Pokémon protagonista para ganar más Caramelos y Caramelos ++ (XL) por captura.');
    tips.push('Evolucioná al Pokémon protagonista hasta 5 horas después de finalizado el evento para obtener su movimiento exclusivo.');
  }

  if (extra.spotlight) {
    const sp = extra.spotlight;
    if (sp.bonus) bonuses.push(translateBonusText(sp.bonus));
    if (sp.name) {
      pushPoke(featuredPokemon, [{ name: sp.name, image: sp.image }]);
    }
    pushPoke(featuredPokemon, sp.list);
    tips.push('La Hora Destacada dura exactamente 60 minutos (18:00 a 19:00 hs). Prepará espacio en tu bolsa antes de empezar.');
  }

  ['raidday', 'hatchday', 'researchday', 'rocket', 'gobattleleague', 'showcase', 'maxbattle'].forEach(subKey => {
    const sub = extra[subKey];
    if (!sub || typeof sub !== 'object') return;
    if (Array.isArray(sub.bonuses)) {
      sub.bonuses.forEach(b => bonuses.push(translateBonusText(b.text || b)));
    }
    pushPoke(featuredPokemon, sub.spawns);
    pushPoke(raidBosses, sub.bosses);
    pushPoke(eggPokemon, sub.eggs);
    pushPoke(shinyPokemon, sub.shinies);
    parseResearchArray(sub.research);
  });

  if (extra.generic) {
    if (extra.generic.hasSpawns) {
      notes.push('Apariciones especiales en estado salvaje habilitadas durante todo el evento.');
    }
    if (extra.generic.hasFieldResearchTasks) {
      notes.push('Misiones de investigación de campo exclusivas disponibles al girar Poképaradas.');
    }
  }

  const cleanFeatured = dedupePokeList(featuredPokemon);
  const cleanRaids = dedupePokeList(raidBosses);
  const cleanShinies = dedupePokeList(shinyPokemon);
  const cleanEggs = dedupePokeList(eggPokemon);
  const cleanBonuses = [...new Set(bonuses.filter(Boolean))];

  const whatsNew = [];
  if (cleanShinies.length > 0) {
    whatsNew.push(`✨ Variocolor (Shiny) destacados/debut: ${cleanShinies.map(p => p.name).join(', ')}.`);
  }
  if (moves.length > 0) {
    whatsNew.push(`⚡ Ataque exclusivo del evento: ${moves.join(' · ')}.`);
  }
  const specialForms = [...cleanFeatured, ...cleanRaids, ...cleanEggs]
    .filter(p => /de alola|de galar|de hisui|de paldea|oscuro|primigenio|mega|disfraz|origen|tótem/i.test(p.name));
  if (specialForms.length > 0) {
    whatsNew.push(`🎭 Formas especiales disponibles: ${dedupePokeList(specialForms).map(p => p.name).join(', ')}.`);
  }
  if (cleanRaids.length > 0) {
    whatsNew.push(`🔥 Rotación especial de incursiones con ${cleanRaids.map(p => p.name).join(', ')}.`);
  }
  if (cleanEggs.length > 0) {
    whatsNew.push(`🥚 Nuevas eclosiones temáticas en huevos: ${cleanEggs.map(p => p.name).join(', ')}.`);
  }
  if (whatsNew.length === 0) {
    if (cleanFeatured.length > 0) {
      whatsNew.push(`🐾 Apariciones salvajes aumentadas de ${cleanFeatured.map(p => p.name).join(', ')}.`);
    }
    if (cleanBonuses.length > 0) {
      whatsNew.push(`🎁 Bonus principal activo: ${cleanBonuses[0]}`);
    } else {
      whatsNew.push(`📌 Rotación temática "${translatedTitle}" con objetivos y recompensas por tiempo limitado.`);
    }
  }

  let overview = '';
  const lowHeading = translatedHeading.toLowerCase();
  if (lowHeading.includes('comunidad')) {
    overview = `Evento especial de ${translatedHeading} protagonizado por ${cleanFeatured.map(p => p.name).join(', ') || 'especies destacadas'}, con probabilidad variocolor aumentada (1 en 25), movimiento exclusivo al evolucionar y bonificaciones de captura.`;
  } else if (lowHeading.includes('hora destacada')) {
    overview = `Durante 1 hora, ${cleanFeatured.map(p => p.name).join(', ') || 'el Pokémon destacado'} aparecerá masivamente en estado salvaje acompañado de una bonificación especial.`;
  } else if (lowHeading.includes('incursiones')) {
    overview = `Evento centrado en incursiones con aparición frecuente de ${cleanRaids.map(p => p.name).join(', ') || 'jefes destacados'} en gimnasios y mayor probabilidad de obtener pases o recompensas.`;
  } else if (lowHeading.includes('combates go')) {
    overview = `Evento competitivo de la Liga Combates GO con sets adicionales de combates diarios, recompensas aumentadas de Polvos Estelares y encuentros especiales.`;
  } else if (lowHeading.includes('exhibición')) {
    overview = `Concurso en Poképaradas participantes donde podés inscribir tus Pokémon más grandes (XXXL) o pesados para ganar incubadoras, trozos estrella y PX.`;
  } else if (lowHeading.includes('rocket')) {
    overview = `El Team GO Rocket invade Poképaradas y globos con mayor frecuencia. Permite usar MT de Ataque Cargado para olvidar el movimiento "Frustración" en Pokémon Oscuros.`;
  } else {
    overview = `Evento oficial "${translatedTitle}" activo en Pokémon GO con apariciones temáticas en estado salvaje, objetivos especiales y recompensas por tiempo limitado.`;
  }

  if (cleanBonuses.length === 0) {
    if (notes.length > 0) {
      cleanBonuses.push(...notes);
    } else {
      cleanBonuses.push('Apariciones temáticas, bonificaciones activas y recompensas especiales durante la vigencia del evento.');
    }
  }

  if (tips.length === 0) {
    tips.push('Activá una Megaevolución del mismo tipo que los Pokémon salvajes del evento para sumar +1 o +2 Caramelos extra y mayor chance de Caramelos ++ (XL).');
    if (cleanRaids.length > 0) {
      tips.push('Revisá la pestaña "Incursiones" para consultar los PC 100% IV y debilidades exactas de los jefes.');
    }
  }

  return {
    whatsNew,
    overview,
    bonuses: cleanBonuses,
    featuredPokemon: cleanFeatured,
    raidBosses: cleanRaids,
    shinyPokemon: cleanShinies,
    eggPokemon: cleanEggs,
    researchTasks,
    moves,
    notes,
    tips
  };
}

function generateDefaultEvents() {
  const now = Date.now();
  const oneHour = 3600000;
  const oneDay = 86400000;
  return [
    {
      eventID: 'default-season',
      name: 'Temporada Actual de Pokémon GO',
      type: 'Temporada Oficial',
      status: 'active',
      startTs: now - 5 * oneDay,
      endTs: now + 60 * oneDay,
      timeText: `${formatShortDate(now - 5 * oneDay)} → ${formatShortDate(now + 60 * oneDay)}`,
      countdownText: formatCountdown(now + 60 * oneDay),
      summary: 'Rotación activa de incursiones, huevos de 2 a 12 km, misiones de campo y bonus de temporada.',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/384.png',
      link: 'https://leekduck.com/events/',
      details: {
        whatsNew: [
          '🔥 Rotación renovada de jefes de incursión de 1★, 3★, 5★ Legendarios, Mega y Oscuros.',
          '🥚 Nuevas especies disponibles en huevos de 2, 5, 7, 10 y 12 km.'
        ],
        overview: 'Temporada oficial en curso con rotación renovada de jefes de incursión, Pokémon en huevos, investigaciones de campo y bonificaciones permanentes.',
        bonuses: [
          'Un pase de incursión gratuito adicional al girar fotodiscos de gimnasios (según rotación vigente)',
          'Mayor daño de amistad al combatir junto a amigos en incursiones',
          'Rotación renovada de Pokémon en huevos de 2, 5, 7, 10 y 12 km'
        ],
        featuredPokemon: [
          { name: 'Rayquaza', id: 384 },
          { name: 'Mewtwo', id: 150 },
          { name: 'Mega-Lucario', id: 448 }
        ],
        raidBosses: [],
        shinyPokemon: [],
        eggPokemon: [],
        researchTasks: [],
        moves: [],
        notes: ['Datos cargados en español desde el respaldo local.'],
        tips: ['Mantené tu racha diaria de capturas y giros de Poképaradas para maximizar PX y Polvos Estelares.']
      }
    },
    {
      eventID: 'default-spotlight',
      name: 'Próxima Hora Destacada Semanal',
      type: 'Hora Destacada',
      status: 'upcoming',
      startTs: now + 20 * oneHour,
      endTs: now + 21 * oneHour,
      timeText: `${formatShortDate(now + 20 * oneHour)} (1 hora)`,
      countdownText: formatCountdown(now + 20 * oneHour, 'Empieza en'),
      summary: 'Aparición masiva de un Pokémon destacado durante 60 minutos con bonus especial.',
      image: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
      link: 'https://leekduck.com/events/',
      details: {
        whatsNew: ['🐾 Aparición salvaje masiva durante 60 minutos con bonus doble activo.'],
        overview: 'Cada martes de 18:00 a 19:00 hs un Pokémon protagonista aparece masivamente en estado salvaje acompañado de un bonus doble.',
        bonuses: ['2× Polvos Estelares o Caramelos por captura durante toda la hora'],
        featuredPokemon: [{ name: 'Pikachu', id: 25 }],
        raidBosses: [],
        shinyPokemon: [],
        eggPokemon: [],
        researchTasks: [],
        moves: [],
        notes: [],
        tips: ['Activá Trozo Estrella o Huevo Suerte al inicio de la hora para duplicar aún más las ganancias.']
      }
    }
  ];
}

// ==================== HELPER FETCH CON MIRRORS CDN ====================
async function fetchJsonWithFallback(paths) {
  const bases = [
    'https://raw.githubusercontent.com/bigfoott/ScrapedDuck/data/',
    'https://cdn.jsdelivr.net/gh/bigfoott/ScrapedDuck@data/'
  ];
  for (const path of paths) {
    for (const base of bases) {
      try {
        const res = await fetch(`${base}${path}`, { cache: 'no-store' });
        if (res.ok) {
          return await res.json();
        }
      } catch (e) {
        // Probar siguiente espejo
      }
    }
  }
  return null;
}

// ==================== SINCRONIZACIÓN CON APIS PÚBLICAS ====================
async function syncLiveData() {
  const dot = document.getElementById('api-status-dot');
  const text = document.getElementById('api-status-text');
  dot.className = 'status-dot loading';
  text.textContent = 'Sincronizando en español...';

  await ensureFullDexMap();

  let loadedCount = 0;

  // 1. Raids en vivo
  try {
    const rawRaids = await fetchJsonWithFallback(['raids.min.json', 'raids.json']);
    if (Array.isArray(rawRaids) && rawRaids.length > 0) {
      state.raids = rawRaids.map(r => {
        const tierRaw = String(r.tier || '').toLowerCase();
        const nameRaw = String(r.name || '').toLowerCase();
        const isShadow = tierRaw.includes('shadow') || nameRaw.includes('shadow') || nameRaw.includes('oscuro');

        let tier = '3';
        if (tierRaw.includes('mega') || tierRaw.includes('primal')) tier = 'mega';
        else if (isShadow) tier = 'shadow';
        else if (tierRaw.includes('5')) tier = '5';
        else if (tierRaw.includes('1')) tier = '1';

        const id = resolvePokemonId(r.name, r.image);
        const types = (r.types || []).map(t => (t.name || t).toLowerCase()).filter(t => TYPES_ES[t]);

        return {
          id,
          rawImage: r.image || '',
          name: localizePokemonName(r.name),
          tier,
          isShadow,
          types: types.length ? types : ['normal'],
          shiny: Boolean(r.canBeShiny),
          cp20: r.combatPower?.normal?.max || '—',
          cp25: r.combatPower?.boosted?.max || '—',
          counters: []
        };
      });
      loadedCount++;
    }
  } catch (e) { console.warn('Raids fallback:', e); }

  // 2. Eventos en vivo
  try {
    const rawEvents = await fetchJsonWithFallback(['events.json', 'events.min.json']);
    if (Array.isArray(rawEvents) && rawEvents.length > 0) {
      const now = Date.now();
      const mapped = rawEvents.map(ev => {
        const startTs = parseLocalDate(ev.start);
        const endTs = parseLocalDate(ev.end);

        let status = 'past';
        if (endTs !== null && endTs <= now) {
          status = 'past';
        } else if (startTs !== null && startTs > now) {
          status = 'upcoming';
        } else if (endTs !== null && endTs > now) {
          status = 'active';
        }

        const esName = translateEventTitle(ev.name);
        const esType = translateEventHeading(ev.heading || ev.eventType || 'Evento PoGO');
        const details = buildEventDetails(ev, esName, esType);

        const timeText = startTs && endTs
          ? `${formatShortDate(startTs)} → ${formatShortDate(endTs)}`
          : (endTs ? `Hasta ${formatShortDate(endTs)}` : 'Fecha finalizada');

        const countdownText = status === 'active'
          ? formatCountdown(endTs, 'Termina en')
          : (status === 'upcoming' ? formatCountdown(startTs, 'Empieza en') : 'Evento finalizado');

        return {
          eventID: ev.eventID || '',
          name: esName,
          type: esType,
          status,
          startTs: startTs || 0,
          endTs: endTs || 0,
          timeText,
          countdownText,
          summary: details.whatsNew[0] || details.bonuses[0] || details.overview,
          image: ev.image || '',
          link: ev.link || 'https://leekduck.com/events/',
          details
        };
      });

      const activeList = mapped.filter(e => e.status === 'active').sort((a, b) => a.endTs - b.endTs);
      const upcomingList = mapped.filter(e => e.status === 'upcoming').sort((a, b) => a.startTs - b.startTs);
      const pastList = mapped.filter(e => e.status === 'past').sort((a, b) => b.endTs - a.endTs).slice(0, 10);

      state.events = [...activeList, ...upcomingList, ...pastList];
      if (state.events.length > 0) loadedCount++;
    }
  } catch (e) { console.warn('Events fallback:', e); }

  if (state.events.length === 0) {
    state.events = generateDefaultEvents();
  }

  // 3. Misiones de Campo en vivo
  try {
    const rawResearch = await fetchJsonWithFallback(['research.min.json', 'research.json']);
    if (Array.isArray(rawResearch) && rawResearch.length > 0) {
      state.research = rawResearch.map(item => {
        const rawType = String(item.type || '').toLowerCase();
        let category = 'event';
        if (rawType.includes('catch')) category = 'catch';
        else if (rawType.includes('throw')) category = 'throw';
        else if (rawType.includes('battle') || rawType.includes('raid') || rawType.includes('rocket')) category = 'battle';
        else if (rawType.includes('buddy') || rawType.includes('hatch') || rawType.includes('explore') || rawType.includes('spin')) category = 'buddy';

        const rewards = (item.rewards || []).map(rw => ({
          id: resolvePokemonId(rw.name, rw.image),
          name: localizePokemonName(rw.name),
          image: rw.image || '',
          shiny: Boolean(rw.canBeShiny),
          cp15: rw.combatPower?.max || null
        }));

        return {
          task: translateTaskToEs(item.text || 'Misión de campo'),
          category,
          rewards
        };
      }).filter(r => r.rewards.length > 0);
      loadedCount++;
    }
  } catch (e) { console.warn('Research fallback:', e); }

  // 4. Huevos en vivo
  try {
    const rawEggs = await fetchJsonWithFallback(['eggs.min.json', 'eggs.json']);
    if (Array.isArray(rawEggs) && rawEggs.length > 0) {
      state.eggs = rawEggs.map(eg => ({
        id: resolvePokemonId(eg.name, eg.image),
        name: localizePokemonName(eg.name),
        eggType: eg.eggType || '5 km',
        sync: Boolean(eg.isAdventureSync),
        gift: Boolean(eg.isGiftExchange),
        shiny: Boolean(eg.canBeShiny),
        cp20: eg.combatPower?.max || '—',
        image: eg.image || '',
        types: []
      }));
      loadedCount++;
    }
  } catch (e) { console.warn('Eggs fallback:', e); }

  if (loadedCount > 0) {
    dot.className = 'status-dot online';
    text.textContent = `En vivo (${loadedCount}/4) · Español`;
  } else {
    dot.className = 'status-dot fallback';
    text.textContent = 'Modo Local · Español';
  }

  renderRaids();
  renderEvents();
  renderResearch();
  renderEggs();
}

// ==================== RENDERIZADO DE INCURSIONES ====================
function renderRaids() {
  const grid = document.getElementById('raids-grid');
  const query = state.raidSearch.trim().toLowerCase();

  const filtered = state.raids.filter(b => {
    const isShadowBoss = Boolean(b.isShadow || b.tier === 'shadow' || b.name.toLowerCase().includes('oscuro'));
    const matchTier = state.activeTier === 'all'
      || (state.activeTier === 'shadow' && isShadowBoss)
      || (state.activeTier !== 'shadow' && b.tier === state.activeTier);
    const typeNames = b.types.map(t => (TYPES_ES[t]?.name || t).toLowerCase()).join(' ');
    const matchText = !query || b.name.toLowerCase().includes(query) || typeNames.includes(query);
    return matchTier && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No se encontraron incursiones con ese filtro.</p>`;
    return;
  }

  const tierLabels = { '5': '5★ Legendario', 'mega': 'Mega / Primigenio', 'shadow': 'Oscuro', '3': '3★', '1': '1★' };

  grid.innerHTML = filtered.map((boss, idx) => {
    const useFormSprite = isSpecialFormSprite(boss.name, boss.rawImage);
    const spriteSrc = getSpriteUrl(boss.id, false, boss.rawImage, useFormSprite);
    return `
      <article class="boss-card" data-boss-index="${idx}">
        <div>
          <div class="boss-card-top">
            <span class="tier-badge tier-${boss.tier}">${tierLabels[boss.tier] || boss.tier}</span>
            ${boss.shiny ? '<span class="shiny-badge">✨ Variocolor</span>' : ''}
          </div>
          <div class="boss-sprite-wrap">
            <img src="${spriteSrc}" alt="${boss.name}" loading="lazy" onerror="handleSpriteError(this, '${boss.rawImage || ''}', ${boss.id || 0})" />
          </div>
          <h3 class="boss-name">${boss.name}</h3>
          <div class="types-row">
            ${boss.types.map(renderTypeBadge).join('')}
          </div>
        </div>
        <div class="cp-box">
          <div><span>100% Nv.20</span><strong>${boss.cp20}</strong></div>
          <div><span>100% Clima</span><strong>${boss.cp25}</strong></div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.boss-card').forEach((card, idx) => {
    card.addEventListener('click', () => openBossModal(filtered[idx]));
  });
}

// ==================== MODAL DETALLE DE JEFE ====================
function openBossModal(boss) {
  state.selectedBoss = boss;
  state.shinyModal = false;
  renderBossModalContent();
  document.getElementById('detail-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderBossModalContent() {
  const boss = state.selectedBoss;
  if (!boss) return;

  const eff = calculateTypeEffectiveness(boss.types);
  const boosts = getWeatherBoosts(boss.types);
  const weakList = [...eff.doubleWeak, ...eff.weak];
  const recommendedText = boss.counters && boss.counters.length
    ? boss.counters.join(', ')
    : `Atacantes de tipo ${weakList.map(t => TYPES_ES[t]?.name || t).join(' / ') || 'Neutro'}`;

  const useFormSprite = !state.shinyModal && isSpecialFormSprite(boss.name, boss.rawImage);
  const modalSpriteSrc = getSpriteUrl(boss.id, state.shinyModal, boss.rawImage, useFormSprite);

  const modalBody = document.getElementById('modal-body');
  modalBody.innerHTML = `
    <div class="modal-hero">
      <img id="modal-sprite" src="${modalSpriteSrc}" alt="${boss.name}" onerror="handleSpriteError(this, '${boss.rawImage || ''}', ${boss.id || 0})" />
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <h2 style="font-size:1.5rem;">${boss.name}</h2>
          ${boss.shiny ? `<button id="btn-toggle-shiny" class="btn-small">${state.shinyModal ? '✨ Ver Normal' : '✨ Ver Variocolor'}</button>` : ''}
        </div>
        <div class="types-row" style="justify-content:flex-start;margin-bottom:8px;">
          ${boss.types.map(renderTypeBadge).join('')}
        </div>
        <p class="small muted">Clima potenciado: <strong>${boosts.join(' · ') || 'Viento'}</strong></p>
      </div>
    </div>

    <div class="modal-section">
      <h4>🎯 Valores de PC 100% IV</h4>
      <div class="cp-box">
        <div><span>Captura Normal (Nv. 20)</span><strong>${boss.cp20} PC</strong></div>
        <div><span>Con Clima a Favor (Nv. 25)</span><strong>${boss.cp25} PC</strong></div>
      </div>
    </div>

    <div class="modal-section">
      <h4>⚔️ Debilidades y Mejores Atacantes</h4>
      ${eff.doubleWeak.length ? `<p class="small" style="margin-bottom:6px;"><strong>Doble Debilidad (×2,56 daño):</strong> ${eff.doubleWeak.map(renderTypeBadge).join(' ')}</p>` : ''}
      <p class="small" style="margin-bottom:8px;"><strong>Débil contra (×1,6 daño):</strong> ${eff.weak.length ? eff.weak.map(renderTypeBadge).join(' ') : '—'}</p>
      <p class="small muted"><strong>Atacantes recomendados:</strong> ${recommendedText}</p>
    </div>

    <div class="modal-section">
      <h4>📋 Armar Plantilla Rápida para Grupos</h4>
      <div class="tpl-inputs-row">
        <input type="text" id="tpl-gym" placeholder="Gimnasio (ej. Palacio Barolo, Monserrat)" value="Palacio Barolo (Monserrat)" />
        <input type="time" id="tpl-time" value="18:15" />
      </div>
      <div id="tpl-output" class="template-preview"></div>
      <button id="btn-copy-tpl" class="btn-primary" style="width:100%;">Copiar plantilla para WhatsApp / Telegram</button>
    </div>
  `;

  const updatePreview = () => {
    const gym = document.getElementById('tpl-gym').value.trim() || 'Gimnasio a confirmar';
    const time = document.getElementById('tpl-time').value || '__:__';
    const weakNames = weakList.map(t => TYPES_ES[t]?.name || t).join(', ');
    document.getElementById('tpl-output').textContent =
`🔥 *INCURSIÓN ${boss.name.toUpperCase()}*
📍 *Gimnasio:* ${gym}
⏰ *Entramos:* ${time}
🎯 *100% IV:* ${boss.cp20} (Clima: ${boss.cp25})
⚔️ *Debilidad:* ${weakNames}

👥 *Lista:*
1. `;
  };

  updatePreview();
  document.getElementById('tpl-gym').addEventListener('input', updatePreview);
  document.getElementById('tpl-time').addEventListener('input', updatePreview);

  const shinyBtn = document.getElementById('btn-toggle-shiny');
  if (shinyBtn) {
    shinyBtn.addEventListener('click', () => {
      state.shinyModal = !state.shinyModal;
      renderBossModalContent();
    });
  }

  document.getElementById('btn-copy-tpl').addEventListener('click', (e) => {
    navigator.clipboard.writeText(document.getElementById('tpl-output').textContent);
    e.target.textContent = '✅ ¡Plantilla copiada!';
    setTimeout(() => { e.target.textContent = 'Copiar plantilla para WhatsApp / Telegram'; }, 1800);
  });
}

// ==================== RENDERIZADO DE EVENTOS Y MODAL DETALLE AMPLIADO ====================
function renderEvents() {
  const grid = document.getElementById('events-grid');
  const filtered = state.events.filter(ev => {
    if (state.eventFilter === 'all') return ev.status === 'active' || ev.status === 'upcoming';
    return ev.status === state.eventFilter;
  });

  if (!filtered.length) {
    const msg = state.eventFilter === 'active'
      ? 'No hay eventos especiales activos en este preciso momento. Revisá la pestaña "Próximos".'
      : 'No hay eventos en esta categoría en este momento.';
    grid.innerHTML = `<p class="muted">${msg}</p>`;
    return;
  }

  const statusMeta = {
    active: { label: '🟢 EN CURSO AHORA', cls: 'ev-active' },
    upcoming: { label: '⏳ PRÓXIMO', cls: 'ev-upcoming' },
    past: { label: '⏹ FINALIZADO', cls: 'ev-past' }
  };

  grid.innerHTML = filtered.map((ev, idx) => {
    const st = statusMeta[ev.status] || statusMeta.active;
    const d = ev.details || {};
    const quickTags = [];
    if (d.featuredPokemon?.length) quickTags.push(`🐾 ${d.featuredPokemon.length} salvajes`);
    if (d.raidBosses?.length) quickTags.push(`🔥 ${d.raidBosses.length} incursiones`);
    if (d.eggPokemon?.length) quickTags.push(`🥚 ${d.eggPokemon.length} huevos`);
    if (d.shinyPokemon?.length) quickTags.push(`✨ ${d.shinyPokemon.length} shiny`);
    if (d.bonuses?.length) quickTags.push(`🎁 ${d.bonuses.length} bonus`);

    return `
      <article class="event-card" data-ev-idx="${idx}">
        <div class="event-banner" style="${ev.image ? `background-image:url('${ev.image}')` : ''}">
          <span class="event-status-badge ${st.cls}">${st.label}</span>
          <span class="event-type-tag">${ev.type}</span>
        </div>
        <div class="event-body">
          <div>
            <h3 class="event-title">${ev.name}</h3>
            <p class="event-time">🕒 ${ev.timeText}</p>
            <p class="event-countdown">${ev.countdownText}</p>
          </div>
          <div class="event-bonus">${ev.summary}</div>
          ${quickTags.length ? `<div class="event-tags-row">${quickTags.map(t => `<span class="event-mini-tag">${t}</span>`).join('')}</div>` : ''}
          <div class="event-cta">
            <span>Tocá para ver qué hay de nuevo y qué Pokémon salen</span>
            <span>➔</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.event-card').forEach((card, idx) => {
    card.addEventListener('click', () => openEventModal(filtered[idx]));
  });
}

async function openEventModal(ev) {
  const modalBody = document.getElementById('modal-body');
  const statusLabels = {
    active: '🟢 En curso ahora',
    upcoming: '⏳ Próximo evento',
    past: '⏹ Evento finalizado'
  };

  const renderEventModalHTML = (eventObj, isLoadingExtended = false) => {
    const d = eventObj.details || {
      whatsNew: [], overview: '', bonuses: [], featuredPokemon: [], raidBosses: [],
      shinyPokemon: [], eggPokemon: [], researchTasks: [], moves: [], notes: [], tips: []
    };

    const renderPokeChips = (list, isShiny = false) => list.map(p => {
      const useForm = !isShiny && isSpecialFormSprite(p.name, p.image);
      const imgSrc = getSpriteUrl(p.id, isShiny, p.image, useForm);
      return `
        <div class="mini-poke-chip">
          <img src="${imgSrc}" alt="${p.name}" onerror="handleSpriteError(this, '${p.image || ''}', ${p.id || 0})" />
          <div>
            <div>${isShiny || p.shiny ? '✨ ' : ''}${p.name}</div>
            ${p.extra ? `<div class="mini-poke-sub">${p.extra}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    modalBody.innerHTML = `
      ${eventObj.image ? `<img src="${eventObj.image}" alt="${eventObj.name}" class="modal-event-banner" />` : ''}
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="tier-badge tier-3">${eventObj.type}</span>
        <span class="small muted">${statusLabels[eventObj.status] || ''}</span>
      </div>
      <h2 style="font-size:1.5rem;margin-bottom:10px;line-height:1.2;">${eventObj.name}</h2>

      ${isLoadingExtended ? `<div class="modal-loading-pill">⏳ Cargando listado completo de Pokémon, bonus y misiones del evento...</div>` : ''}

      <div class="modal-meta-grid">
        <div class="modal-meta-box">
          <span>Inicio (Hora Local)</span>
          <strong>${formatFullDateEs(eventObj.startTs)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Finalización (Hora Local)</span>
          <strong>${formatFullDateEs(eventObj.endTs)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Duración Total</span>
          <strong>${formatDurationEs(eventObj.startTs, eventObj.endTs)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>Estado Actual</span>
          <strong style="color:#34d399;">${eventObj.countdownText}</strong>
        </div>
      </div>

      ${d.whatsNew && d.whatsNew.length > 0 ? `
        <div class="whats-new-box">
          <h4>🆕 ¿Qué hay de nuevo en este evento?</h4>
          <ul class="modal-list">
            ${d.whatsNew.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="modal-section">
        <h4>📖 Resumen y Mecánica del Evento</h4>
        <p class="small" style="color:#e2e8f0;line-height:1.55;">${d.overview}</p>
      </div>

      <div class="modal-section">
        <h4>🎁 Bonificaciones Activas</h4>
        <ul class="modal-list">
          ${d.bonuses.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>

      ${d.featuredPokemon && d.featuredPokemon.length > 0 ? `
        <div class="modal-section">
          <h4>🐾 Pokémon que Salen en Estado Salvaje (${d.featuredPokemon.length})</h4>
          <div class="mini-poke-grid">${renderPokeChips(d.featuredPokemon, false)}</div>
        </div>
      ` : ''}

      ${d.raidBosses && d.raidBosses.length > 0 ? `
        <div class="modal-section">
          <h4>🔥 Jefes de Incursión del Evento (${d.raidBosses.length})</h4>
          <div class="mini-poke-grid">${renderPokeChips(d.raidBosses, false)}</div>
        </div>
      ` : ''}

      ${d.eggPokemon && d.eggPokemon.length > 0 ? `
        <div class="modal-section">
          <h4>🥚 Pokémon que Salen en Huevos (${d.eggPokemon.length})</h4>
          <div class="mini-poke-grid">${renderPokeChips(d.eggPokemon, false)}</div>
        </div>
      ` : ''}

      ${d.shinyPokemon && d.shinyPokemon.length > 0 ? `
        <div class="modal-section">
          <h4>✨ Variocolor (Shiny) Destacados / Nuevos (${d.shinyPokemon.length})</h4>
          <div class="mini-poke-grid">${renderPokeChips(d.shinyPokemon, true)}</div>
        </div>
      ` : ''}

      ${d.moves && d.moves.length > 0 ? `
        <div class="modal-section">
          <h4>⚡ Ataques Exclusivos Destacados</h4>
          <ul class="modal-list">
            ${d.moves.map(m => `<li>${m}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${d.researchTasks && d.researchTasks.length > 0 ? `
        <div class="modal-section">
          <h4>🎯 Misiones de Investigación del Evento (${d.researchTasks.length})</h4>
          <div class="event-research-list">
            ${d.researchTasks.map(r => `
              <div class="event-research-row">
                <strong>${r.task}</strong>
                ${r.rewards && r.rewards.length > 0
                  ? `<div class="mini-poke-grid">${renderPokeChips(r.rewards, false)}</div>`
                  : '<span class="small muted">Recompensa temática</span>'}
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      ${d.tips && d.tips.length > 0 ? `
        <div class="modal-section">
          <h4>💡 Consejos para Aprovechar el Evento</h4>
          <ul class="modal-list">
            ${d.tips.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="modal-actions-row">
        <button id="btn-copy-event" class="btn-primary" style="flex:1;">📋 Copiar ficha completa en español</button>
        ${eventObj.link ? `<a href="${eventObj.link}" target="_blank" rel="noopener noreferrer" class="btn-secondary">Ver anuncio original ↗</a>` : ''}
      </div>
    `;

    document.getElementById('btn-copy-event').addEventListener('click', (e) => {
      const shareText = [
        `📅 *${eventObj.name}* (${eventObj.type})`,
        `🕒 ${eventObj.timeText} (${eventObj.countdownText})`,
        ``,
        `🆕 *Qué hay de nuevo:*`,
        ...d.whatsNew.map(w => `• ${w}`),
        ``,
        `🎁 *Bonificaciones:*`,
        ...d.bonuses.map(b => `• ${b}`),
        ...(d.featuredPokemon?.length ? [``, `🐾 *Salvajes:* ${d.featuredPokemon.map(p => p.name).join(', ')}`] : []),
        ...(d.raidBosses?.length ? [`🔥 *Incursiones:* ${d.raidBosses.map(p => p.name).join(', ')}`] : []),
        ...(d.eggPokemon?.length ? [`🥚 *Huevos:* ${d.eggPokemon.map(p => p.name).join(', ')}`] : []),
        ...(d.shinyPokemon?.length ? [`✨ *Variocolor:* ${d.shinyPokemon.map(p => p.name).join(', ')}`] : [])
      ].join('\n');
      navigator.clipboard.writeText(shareText);
      e.target.textContent = '✅ ¡Ficha copiada al portapapeles!';
      setTimeout(() => { e.target.textContent = '📋 Copiar ficha completa en español'; }, 1800);
    });
  };

  const needsFetch = Boolean(ev.eventID && !ev._fetchedExtended && !ev.eventID.startsWith('default-'));
  renderEventModalHTML(ev, needsFetch);
  document.getElementById('detail-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (needsFetch) {
    const fullEvData = await fetchJsonWithFallback([`events/${ev.eventID}.json`]);
    ev._fetchedExtended = true;
    if (fullEvData) {
      ev.details = buildEventDetails(fullEvData, ev.name, ev.type);
    }
    renderEventModalHTML(ev, false);
  }
}

// ==================== RENDERIZADO DE MISIONES DE CAMPO ====================
function renderResearch() {
  const listEl = document.getElementById('research-list');
  const q = state.researchSearch.trim().toLowerCase();

  const catLabels = {
    catch: '🎯 Captura',
    throw: '⚾ Lanzamientos',
    battle: '⚔️ Combate / Incursión',
    buddy: '🐾 Compañero / Huevo',
    event: '✨ Especial'
  };

  const filtered = state.research.filter(item => {
    const matchCat = state.researchCat === 'all' || item.category === state.researchCat;
    const rewardNames = item.rewards.map(r => r.name.toLowerCase()).join(' ');
    const matchText = !q || item.task.toLowerCase().includes(q) || rewardNames.includes(q);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p class="muted">No se encontraron misiones con ese filtro.</p>`;
    return;
  }

  listEl.innerHTML = filtered.map(item => `
    <article class="research-card">
      <div class="research-header">
        <h3 class="research-task-title">${item.task}</h3>
        <span class="research-cat-tag">${catLabels[item.category] || 'Misión'}</span>
      </div>
      <div class="research-rewards-list">
        ${item.rewards.map(rw => {
          const useForm = isSpecialFormSprite(rw.name, rw.image);
          const imgSrc = getSpriteUrl(rw.id, false, rw.image, useForm);
          return `
            <div class="reward-item">
              <div class="reward-left">
                <img src="${imgSrc}" alt="${rw.name}" loading="lazy" onerror="handleSpriteError(this, '${rw.image || ''}', ${rw.id || 0})" />
                <div>
                  <div class="reward-name">${rw.name}</div>
                  <div class="reward-sub">${rw.cp15 ? `100% IV (Nv.15): ${rw.cp15} PC` : 'Recompensa de misión'}</div>
                </div>
              </div>
              ${rw.shiny ? '<span class="shiny-badge">✨ Variocolor</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    </article>
  `).join('');
}

// ==================== RENDERIZADO DE HUEVOS ====================
function renderEggs() {
  const grid = document.getElementById('eggs-grid');
  const q = state.eggSearch.trim().toLowerCase();

  const filtered = state.eggs.filter(eg => {
    const matchDist = state.eggDist === 'all'
      || (state.eggDist === 'sync' && eg.sync)
      || (!eg.sync && eg.eggType.toLowerCase() === state.eggDist.toLowerCase());
    const matchText = !q || eg.name.toLowerCase().includes(q);
    return matchDist && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p class="muted">No se encontraron Pokémon en huevos con ese filtro.</p>`;
    return;
  }

  const badgeClass = (eg) => {
    if (eg.sync) return 'egg-sync';
    if (eg.eggType.includes('2')) return 'egg-2';
    if (eg.eggType.includes('5')) return 'egg-5';
    if (eg.eggType.includes('7')) return 'egg-7';
    if (eg.eggType.includes('12')) return 'egg-12';
    return 'egg-10';
  };

  grid.innerHTML = filtered.map(eg => {
    const showShiny = state.eggShinyView && eg.shiny;
    const useForm = !showShiny && isSpecialFormSprite(eg.name, eg.image);
    const imgSrc = getSpriteUrl(eg.id, showShiny, eg.image, useForm);
    return `
      <article class="boss-card">
        <div>
          <div class="boss-card-top">
            <span class="tier-badge ${badgeClass(eg)}">${eg.sync ? `👟 ${eg.eggType} Sincro` : `🥚 ${eg.eggType}`}</span>
            ${eg.shiny ? '<span class="shiny-badge">✨ Variocolor</span>' : ''}
          </div>
          <div class="boss-sprite-wrap">
            <img src="${imgSrc}" alt="${eg.name}" loading="lazy" onerror="handleSpriteError(this, '${eg.image || ''}', ${eg.id || 0})" />
          </div>
          <h3 class="boss-name">${eg.name}</h3>
          ${eg.types && eg.types.length ? `<div class="types-row">${eg.types.map(renderTypeBadge).join('')}</div>` : ''}
        </div>
        <div class="cp-box">
          <div><span>Origen</span><strong>${eg.sync ? 'Sincroaventura' : (eg.gift ? 'Regalo / Mateo' : 'Poképarada / Líder')}</strong></div>
          <div><span>100% Nv.20</span><strong>${eg.cp20} PC</strong></div>
        </div>
      </article>
    `;
  }).join('');
}

// ==================== CALCULADORA DE TIPOS Y CHECKLIST ====================
function initGuideTools() {
  const sel1 = document.getElementById('calc-type-1');
  const sel2 = document.getElementById('calc-type-2');

  Object.entries(TYPES_ES).forEach(([key, val]) => {
    sel1.innerHTML += `<option value="${key}">${val.name}</option>`;
    sel2.innerHTML += `<option value="${key}">${val.name}</option>`;
  });
  sel1.value = 'dragon';
  sel2.value = 'flying';

  const updateCalc = () => {
    const types = [sel1.value];
    if (sel2.value && sel2.value !== sel1.value) types.push(sel2.value);
    const eff = calculateTypeEffectiveness(types);

    document.getElementById('calc-results').innerHTML = `
      ${eff.doubleWeak.length ? `
        <div>
          <div class="calc-group-title">💥 Doble Debilidad (×2,56 daño)</div>
          <div class="calc-badges">${eff.doubleWeak.map(renderTypeBadge).join('')}</div>
        </div>` : ''}
      <div>
        <div class="calc-group-title">⚔️ Súper Efectivo (×1,6 daño)</div>
        <div class="calc-badges">${eff.weak.length ? eff.weak.map(renderTypeBadge).join('') : '<span class="muted small">Ninguno</span>'}</div>
      </div>
      <div>
        <div class="calc-group-title">🛡️ Resistencias (No usar)</div>
        <div class="calc-badges">${eff.resist.length ? eff.resist.map(renderTypeBadge).join('') : '<span class="muted small">Ninguna</span>'}</div>
      </div>
    `;
  };

  sel1.addEventListener('change', updateCalc);
  sel2.addEventListener('change', updateCalc);
  updateCalc();

  const tasks = [
    'Girar fotodisco y reclamar Pase de Incursión diario gratis',
    'Abrir y enviar regalos para subir amistad (PX) y conseguir huevos de 7 km',
    'Completar 1 investigación de campo para el sello diario',
    'Jugar, alimentar y sacar foto a tu Compañero Pokémon',
    'Activar una Megaevolución gratuita disponible',
    'Dejar Pokémon en gimnasios para las 50 Pokémonedas diarias'
  ];

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem('pogo_daily_tasks') || '{}') || {};
  } catch (e) {
    saved = {};
  }

  const listEl = document.getElementById('daily-checklist');

  const renderChecklist = () => {
    listEl.innerHTML = tasks.map((task, i) => `
      <li class="${saved[i] ? 'done' : ''}" data-idx="${i}">
        <input type="checkbox" ${saved[i] ? 'checked' : ''} />
        <span>${task}</span>
      </li>
    `).join('');

    listEl.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', () => {
        const idx = li.dataset.idx;
        saved[idx] = !saved[idx];
        try { localStorage.setItem('pogo_daily_tasks', JSON.stringify(saved)); } catch (e) {}
        renderChecklist();
      });
    });
  };

  document.getElementById('btn-reset-checklist').addEventListener('click', () => {
    Object.keys(saved).forEach(k => delete saved[k]);
    try { localStorage.setItem('pogo_daily_tasks', '{}'); } catch (e) {}
    renderChecklist();
  });

  renderChecklist();
}

// ==================== MINIJUEGO: ¿QUIÉN ES ESE POKÉMON? ====================
let bestScoreInit = 0;
try {
  bestScoreInit = Number(localStorage.getItem('pogo_game_best') || 0) || 0;
} catch (e) {
  bestScoreInit = 0;
}

const game = {
  mode: 'silhouette',
  streak: 0,
  best: bestScoreInit,
  sound: true,
  currentPokemon: null,
  timer: null,
  timeLeft: 15,
  answered: false
};

function playTone(freq, duration = 0.14) {
  if (!game.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

async function fetchRandomPokemon(rangeStr) {
  const [min, max] = rangeStr.split('-').map(Number);
  const randId = Math.floor(Math.random() * (max - min + 1)) + min;
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${randId}`);
    if (!res.ok) throw new Error('PokeAPI error');
    const data = await res.json();
    const cleanName = data.name.charAt(0).toUpperCase() + data.name.slice(1).split('-')[0];
    return {
      id: data.id,
      name: cleanName,
      types: data.types.map(t => t.type.name)
    };
  } catch (e) {
    return KANTO_SAMPLE[Math.floor(Math.random() * KANTO_SAMPLE.length)];
  }
}

async function startNewRound() {
  clearInterval(game.timer);
  game.answered = false;
  game.timeLeft = 15;

  const sprite = document.getElementById('game-sprite');
  const optionsBox = document.getElementById('game-options');
  const hintBox = document.getElementById('game-hint-box');
  const nextBtn = document.getElementById('btn-game-next');

  hintBox.classList.add('hidden');
  nextBtn.classList.add('hidden');
  optionsBox.innerHTML = '<p class="muted" style="grid-column:1/-1;">Escaneando radar...</p>';

  const genRange = document.getElementById('game-gen').value;
  const target = await fetchRandomPokemon(genRange);
  game.currentPokemon = target;

  sprite.src = getSpriteUrl(target.id);
  sprite.className = game.mode === 'silhouette' ? 'silhouette' : 'revealed';

  if (game.mode === 'silhouette') {
    document.getElementById('game-prompt').textContent = '¿Qué Pokémon se esconde en la silueta?';
    const distractors = [];
    while (distractors.length < 3) {
      const candidate = KANTO_SAMPLE[Math.floor(Math.random() * KANTO_SAMPLE.length)];
      if (candidate.name !== target.name && !distractors.includes(candidate.name)) {
        distractors.push(candidate.name);
      }
    }
    const choices = [target.name, ...distractors].sort(() => Math.random() - 0.5);
    optionsBox.innerHTML = choices.map(name =>
      `<button class="option-btn" data-answer="${name}">${name}</button>`
    ).join('');
  } else {
    document.getElementById('game-prompt').textContent = `¡Apareció ${target.name}! Elegí un ataque SÚPER EFECTIVO:`;
    const eff = calculateTypeEffectiveness(target.types);
    const validWeak = [...eff.doubleWeak, ...eff.weak];
    const correctType = validWeak[Math.floor(Math.random() * validWeak.length)] || 'dragon';

    const allTypes = Object.keys(TYPES_ES).filter(t => !validWeak.includes(t));
    const wrongTypes = allTypes.sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [correctType, ...wrongTypes].sort(() => Math.random() - 0.5);

    optionsBox.innerHTML = choices.map(t =>
      `<button class="option-btn" data-answer="${t}" data-valid="${validWeak.includes(t)}">Tipo ${TYPES_ES[t].name}</button>`
    ).join('');
  }

  optionsBox.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => handleGameAnswer(btn));
  });

  const bar = document.getElementById('game-timer-bar');
  bar.style.width = '100%';
  game.timer = setInterval(() => {
    game.timeLeft -= 0.1;
    bar.style.width = `${Math.max(0, (game.timeLeft / 15) * 100)}%`;
    if (game.timeLeft <= 0) {
      clearInterval(game.timer);
      handleGameAnswer(null);
    }
  }, 100);
}

function handleGameAnswer(selectedBtn) {
  if (game.answered) return;
  game.answered = true;
  clearInterval(game.timer);

  const sprite = document.getElementById('game-sprite');
  sprite.className = 'revealed';

  const buttons = document.querySelectorAll('.option-btn');
  let isCorrect = false;

  if (game.mode === 'silhouette') {
    isCorrect = selectedBtn && selectedBtn.dataset.answer === game.currentPokemon.name;
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.answer === game.currentPokemon.name) btn.classList.add('correct');
      else if (btn === selectedBtn) btn.classList.add('wrong');
    });
  } else {
    isCorrect = selectedBtn && selectedBtn.dataset.valid === 'true';
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.valid === 'true') btn.classList.add('correct');
      else if (btn === selectedBtn) btn.classList.add('wrong');
    });
  }

  if (isCorrect) {
    game.streak += 1;
    if (game.streak > game.best) {
      game.best = game.streak;
      try { localStorage.setItem('pogo_game_best', String(game.best)); } catch (e) {}
    }
    playTone(587.33, 0.12);
    setTimeout(() => playTone(880, 0.2), 110);
    document.getElementById('game-prompt').textContent = `🎉 ¡Correcto! Es ${game.currentPokemon.name}`;
  } else {
    game.streak = 0;
    playTone(220, 0.25);
    document.getElementById('game-prompt').textContent = `❌ Era ${game.currentPokemon.name}`;
  }

  document.getElementById('game-streak').textContent = game.streak;
  document.getElementById('game-best').textContent = game.best;
  document.getElementById('btn-game-next').classList.remove('hidden');
}

function initGame() {
  document.getElementById('game-best').textContent = game.best;

  document.querySelectorAll('[data-gmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gmode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      game.mode = btn.dataset.gmode;
      startNewRound();
    });
  });

  document.getElementById('game-gen').addEventListener('change', startNewRound);
  document.getElementById('btn-game-next').addEventListener('click', startNewRound);

  document.getElementById('btn-game-hint').addEventListener('click', () => {
    if (!game.currentPokemon || game.answered) return;
    const typeNames = game.currentPokemon.types.map(t => TYPES_ES[t]?.name || t).join(' / ');
    const hintBox = document.getElementById('game-hint-box');
    hintBox.textContent = `💡 Pista: Tipo ${typeNames}`;
    hintBox.classList.remove('hidden');
  });

  document.getElementById('btn-sound').addEventListener('click', (e) => {
    game.sound = !game.sound;
    e.target.textContent = game.sound ? '🔊' : '🔇';
  });
}

// ==================== RELOJ LOCAL Y NAVEGACIÓN ====================
function updateLiveClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateLiveClock();
  setInterval(updateLiveClock, 30000);

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const targetId = `tab-${tab.dataset.tab}`;
      document.getElementById(targetId).classList.add('active');
      if (tab.dataset.tab === 'minigame' && !game.currentPokemon) {
        startNewRound();
      }
    });
  });

  document.querySelectorAll('[data-tier]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-tier]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeTier = pill.dataset.tier;
      renderRaids();
    });
  });
  document.getElementById('raid-search').addEventListener('input', (e) => {
    state.raidSearch = e.target.value;
    renderRaids();
  });

  document.querySelectorAll('[data-evfilter]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-evfilter]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.eventFilter = pill.dataset.evfilter;
      renderEvents();
    });
  });

  document.querySelectorAll('[data-rcat]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-rcat]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.researchCat = pill.dataset.rcat;
      renderResearch();
    });
  });
  document.getElementById('research-search').addEventListener('input', (e) => {
    state.researchSearch = e.target.value;
    renderResearch();
  });

  document.querySelectorAll('[data-eggd]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-eggd]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.eggDist = pill.dataset.eggd;
      renderEggs();
    });
  });
  document.getElementById('egg-search').addEventListener('input', (e) => {
    state.eggSearch = e.target.value;
    renderEggs();
  });
  document.getElementById('btn-eggs-shiny').addEventListener('click', (e) => {
    state.eggShinyView = !state.eggShinyView;
    e.target.textContent = state.eggShinyView ? '✨ Viendo Variocolor' : '✨ Ver Variocolor';
    renderEggs();
  });

  const closeDetailModal = () => {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.style.overflow = '';
  };
  document.getElementById('btn-close-modal').addEventListener('click', closeDetailModal);
  document.getElementById('detail-modal').addEventListener('click', (e) => {
    if (e.target.id === 'detail-modal') closeDetailModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('detail-modal').classList.contains('hidden')) {
      closeDetailModal();
    }
  });

  document.getElementById('btn-refresh').addEventListener('click', syncLiveData);

  initGuideTools();
  initGame();
  initVisitCounter();
  syncLiveData();
});

// ==================== CONTADOR DE VISITAS GLOBAL ====================
async function initVisitCounter() {
  const countEl = document.getElementById('visit-count');
  if (!countEl) return;

  // Evita sumar múltiples veces en la misma sesión de pestaña
  const sessionKey = 'pogo_hub_counted_session';
  const alreadyCounted = sessionStorage.getItem(sessionKey);
  const namespace = 'pogo-hub-es-web';
  const key = 'visitas';
  const endpoint = alreadyCounted
    ? `https://api.counterapi.dev/v1/${namespace}/${key}`
    : `https://api.counterapi.dev/v1/${namespace}/${key}/up`;

  try {
    const res = await fetch(endpoint, { cache: 'no-store' });
    if (!res.ok) throw new Error('Counter API error');
    const data = await res.json();
    const total = Number(data.count ?? data.value ?? 0);
    if (total > 0) {
      sessionStorage.setItem(sessionKey, '1');
      countEl.textContent = total.toLocaleString('es-AR');
      return;
    }
    throw new Error('Invalid count');
  } catch (e) {
    // Respaldo local si hay bloqueador de rastreadores o sin conexión
    let localVisits = Number(localStorage.getItem('pogo_local_visits') || 0) || 0;
    if (!alreadyCounted) {
      localVisits += 1;
      localStorage.setItem('pogo_local_visits', String(localVisits));
      sessionStorage.setItem(sessionKey, '1');
    }
    countEl.textContent = `${Math.max(1, localVisits).toLocaleString('es-AR')} (local)`;
  }
}
