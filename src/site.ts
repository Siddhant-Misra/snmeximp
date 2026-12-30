// One place for company details and product data.
// Everything in [square brackets] is a placeholder to replace before going live.

// Site root including the base path, so links work in a subfolder and on a domain.
export const homeUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const company = {
  name: 'SNM EXIMP',
  tagline: 'Export • Import • Global Trade',
  slogan: 'From Our Land, To Your World',
  // Contact details below are from the company letterhead (Downloads/snmeximp.png).
  email: 'snmeximp@outlook.com',
  phone: '+91 87782 42360',
  whatsapp: '918778242360', // assumed same as phone: confirm it is on WhatsApp
  address: '104/D, Nu Tech South Terrace, Chinmaya Nagar, Chennai 600092, India',
  website: 'https://www.snmeximp.com',
  fssaiLicense: '', // 14-digit number; the site hides the licence line while this is empty
};

export type ImageKey =
  | 'riceBowl' | 'riceSpiced' | 'riceMacro1' | 'riceMacro2' | 'riceHeap' | 'riceCilantro'
  | 'paddyDrying' | 'blackRice' | 'jaggeryCubes' | 'jaggeryLarge' | 'jaggerySmall' | 'jaggerySizes'
  | 'makhana' | 'cardamom'
  | 'craftShop' | 'craftSofaSwings' | 'craftSwing' | 'craftChairs';

export type Product = {
  name: string;
  agl?: string; // average grain length, uncooked (rice only)
  forms: string[];
  description: string;
  image?: ImageKey;
  imageAlt?: string;
};

export type Category = {
  id: string;
  name: string;
  summary: string;
  image: ImageKey;
  imageAlt: string;
  groups: { title: string; items: Product[] }[];
  spec?: { label: string; value: string }[]; // typical export spec, shown in the popup
  specNote?: string;
};

// Rice AGL ranges are SNMEXIMP's own figures (given 2026-12-30).
// Forms marked "confirm" in the reply to the owner are still to be checked.
export const categories: Category[] = [
  {
    id: 'rice',
    name: 'Rice',
    summary:
      'Basmati and non-basmati rice, from extra-long 1121 to IR-64 and black rice, in raw, steam, sella and golden sella forms.',
    image: 'riceBowl',
    imageAlt: 'Uncooked long-grain basmati rice in an orange bowl',
    groups: [
      {
        title: 'Basmati rice',
        items: [
          {
            name: '1121 Basmati',
            agl: '8.30–8.35 mm',
            forms: ['Raw', 'Steam', 'Sella', 'Golden Sella'],
            description:
              'Our flagship extra-long grain basmati. Elongates well on cooking and stays separate, fluffy and aromatic.',
            image: 'riceBowl',
            imageAlt: 'Uncooked basmati rice in a bowl',
          },
          {
            name: '1718 Basmati',
            agl: '8.35–8.40 mm',
            forms: ['Raw', 'Steam', 'Sella'],
            description:
              'An improved 1121-type variety with extra-long, slender grains and excellent cooking elongation.',
            image: 'riceHeap',
            imageAlt: 'Heap of long white basmati rice grains',
          },
          {
            name: '1509 Basmati',
            agl: '8.35–8.40 mm',
            forms: ['Raw', 'Steam', 'Sella', 'Golden Sella'],
            description:
              'Extra-long grain that matches 1121 in length and look at a sharper price point.',
            image: 'riceMacro1',
            imageAlt: 'Close-up of long basmati rice grains',
          },
          {
            name: '1401 Basmati',
            agl: '7.65–7.70 mm',
            forms: ['Raw', 'Steam', 'Sella'],
            description: 'Long grain with a strong natural aroma and soft texture.',
            image: 'riceMacro2',
            imageAlt: 'Macro shot of basmati rice grains',
          },
          {
            name: 'Pusa Basmati',
            agl: '7.40–7.45 mm',
            forms: ['Raw', 'Steam', 'Sella'],
            description: 'Long, slender grain with a pleasant aroma. A dependable everyday basmati.',
            image: 'riceSpiced',
            imageAlt: 'Cooked basmati rice with whole spices',
          },
          {
            name: 'Traditional Basmati',
            agl: '7.30 mm',
            forms: ['Raw', 'Steam'],
            description:
              'The classic basmati of the Indo-Gangetic plains, prized for its rich aroma and delicate taste.',
            image: 'riceCilantro',
            imageAlt: 'Bowl of cooked basmati rice with coriander and lime',
          },
        ],
      },
      {
        title: 'Non-basmati and speciality rice',
        items: [
          {
            name: 'Sugandha Golden Sella',
            forms: ['Golden Sella'],
            description:
              'Parboiled long-grain rice with a golden colour and firm, separate grains. Economical for catering and bulk buyers.',
            image: 'paddyDrying',
            imageAlt: 'Golden rice paddy hung up to dry',
          },
          {
            name: 'IR-64',
            forms: ['Raw', 'Parboiled'],
            description:
              'India\'s most widely traded long-grain non-basmati rice, for wholesale and food service.',
          },
          {
            name: 'Black Rice',
            forms: ['Whole grain'],
            description:
              'Whole-grain rice with a deep purple-black bran, nutty taste and a naturally high antioxidant content.',
            image: 'blackRice',
            imageAlt: 'Uncooked black rice on a plate',
          },
        ],
      },
    ],
    spec: [
      { label: 'Moisture', value: '12.5% max' },
      { label: 'Broken grains', value: '1% max' },
      { label: 'Purity', value: '95% min' },
      { label: 'Sortex', value: '100% sortex cleaned' },
      { label: 'Packing', value: '1, 5, 10, 20, 25, 50 kg' },
      { label: 'Bag type', value: 'PP, non-woven, jute, BOPP' },
    ],
    specNote:
      'AGL is the average grain length of uncooked rice. Specification values are typical; the final specification is agreed per contract.',
  },
  {
    id: 'spices',
    name: 'Spices',
    summary: 'Whole green cardamom, sorted and graded by size, with more Indian spices on request.',
    image: 'cardamom',
    imageAlt: 'Pile of whole green cardamom pods',
    groups: [
      {
        title: 'Spices',
        items: [
          {
            name: 'Green Cardamom',
            forms: ['Graded by size', 'Bulk', 'Retail packs'],
            description:
              'Whole green cardamom pods with a strong, sweet aroma. Sorted and size-graded to your specification.',
            image: 'cardamom',
            imageAlt: 'Whole green cardamom pods',
          },
        ],
      },
    ],
  },
  {
    id: 'jaggery',
    name: 'Jaggery',
    summary:
      'Natural, unrefined cane jaggery (gur), from large solid blocks to small pieces, cubes and powder.',
    image: 'jaggeryLarge',
    imageAlt: 'Large solid blocks of golden jaggery stacked together',
    groups: [
      {
        title: 'Jaggery',
        items: [
          {
            name: 'Large Jaggery Blocks',
            forms: ['Large blocks', 'Bulk'],
            description:
              'Big, solid blocks of traditional jaggery, moulded for wholesale buyers, re-packers and food manufacturers.',
            image: 'jaggeryLarge',
            imageAlt: 'Large solid blocks of jaggery',
          },
          {
            name: 'Small Jaggery Blocks',
            forms: ['Small blocks', 'Retail packs', 'Bulk'],
            description: 'Small, hand-sized pieces of jaggery, easy to pack and sell in retail.',
            image: 'jaggerySmall',
            imageAlt: 'Small pieces of jaggery in a steel bowl',
          },
          {
            name: 'Jaggery Cubes',
            forms: ['Retail packs', 'Bulk'],
            description: 'Bite-sized cubes, easy to portion for households, cafés and sweets makers.',
            image: 'jaggeryCubes',
            imageAlt: 'Cubes of jaggery on a plate',
          },
          {
            name: 'Jaggery Powder',
            forms: ['Retail packs', 'Bulk'],
            description: 'Free-flowing powdered jaggery, a natural sweetener for drinks, baking and cooking.',
          },
        ],
      },
    ],
  },
  {
    id: 'makhana',
    name: 'Makhana',
    summary:
      'Makhana (fox nuts / lotus seeds), raw and roasted, graded by size from 4 mm up to 7 mm.',
    image: 'makhana',
    imageAlt: 'Roasted makhana in a white bowl',
    groups: [
      {
        title: 'Makhana',
        items: [
          {
            name: 'Raw Makhana (Phool Makhana)',
            forms: ['4 mm and above', 'Up to 7 mm', 'Bulk', 'Retail packs'],
            description:
              'Popped, sun-dried fox nuts, graded by size from 4 mm and above up to 7 mm. Light, crunchy and high in protein.',
            image: 'makhana',
            imageAlt: 'Roasted makhana in a bowl',
          },
          {
            name: 'Roasted and Flavoured Makhana',
            forms: ['Roasted', 'Flavoured'],
            description: 'Ready-to-eat roasted makhana, plain or flavoured, for snack brands and retail.',
          },
        ],
      },
    ],
  },
  {
    id: 'handicrafts',
    name: 'Handicrafts',
    summary:
      'Handmade cane and bamboo furniture, swing chairs, lamps and décor, crafted by Indian artisans.',
    image: 'craftShop',
    imageAlt: 'Handmade cane swing chairs and sofas outside a workshop',
    groups: [
      {
        title: 'Cane and bamboo furniture',
        items: [
          {
            name: 'Sofa Sets',
            forms: ['Cane', 'Bamboo', 'With cushions'],
            description:
              'Sofas with matching chairs and coffee tables, from classic cane designs to curved lounge sets.',
            image: 'craftSofaSwings',
            imageAlt: 'Cane sofas with hanging swing chairs behind them',
          },
          {
            name: 'Swing Chairs (Jhoola)',
            forms: ['Hanging', 'Egg chairs', 'With cushions'],
            description: 'Hand-woven hanging swing and egg chairs for homes, verandas and resorts.',
            image: 'craftSwing',
            imageAlt: 'Hand-woven cane hanging swing chair',
          },
          {
            name: 'Chairs and Rocking Chairs',
            forms: ['Armchairs', 'Peacock chairs', 'Rocking chairs'],
            description: 'Classic cane armchairs, high-back peacock chairs and rocking chairs.',
            image: 'craftChairs',
            imageAlt: 'Row of cane armchairs',
          },
          {
            name: 'Dining Sets',
            forms: ['Table and chairs'],
            description: 'Bamboo dining tables with matching chairs, in natural and stained finishes.',
          },
          {
            name: 'Stools and Moodhas',
            forms: ['Woven cane', 'Bamboo', 'Two-tone'],
            description: 'Hand-woven cane stools and moodhas (ottomans) in natural and two-tone weaves.',
          },
        ],
      },
      {
        title: 'Lighting and décor',
        items: [
          {
            name: 'Lamps',
            forms: ['Pendant lamps', 'Table lamps', 'Floor lamps'],
            description: 'Woven bamboo and cane lampshades that cast warm, patterned light.',
          },
          {
            name: 'Wall Décor',
            forms: ['Wall hangings', 'Decorative plates'],
            description: 'Carved and painted bamboo wall hangings and hand-painted woven plates.',
          },
          {
            name: 'Baskets and Bags',
            forms: ['Baskets', 'Handbags'],
            description: 'Hand-woven cane and bamboo baskets and painted handbags.',
          },
          {
            name: 'Bamboo Mugs',
            forms: ['Mugs'],
            description: 'Natural bamboo mugs, shaped and finished by hand.',
          },
        ],
      },
    ],
  },
];

// Credits for the Creative Commons photos used on the site (required by their licences).
export const photoCredits = [
  { what: 'Basmati rice', by: 'cookbookman17', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://www.flickr.com/photos/58545726@N02/6121427720' },
  { what: 'Spiced basmati rice', by: 'SaucyGlo', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://www.flickr.com/photos/67238971@N04/6876139960' },
  { what: 'Basmati rice (close-up 1)', by: 'quinn.anya', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://www.flickr.com/photos/53326337@N00/2257003858' },
  { what: 'Basmati rice (close-up 2)', by: 'quinn.anya', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://www.flickr.com/photos/53326337@N00/2256208947' },
  { what: 'Basmati Rice, Kolkata', by: 'Biswarup Ganguly', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=13296958' },
  { what: 'Cooked cilantro lime basmati rice', by: 'Brian Child', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=41139851' },
  { what: 'Planting Rice Paddy', by: 'mckaysavage', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://www.flickr.com/photos/56796376@N00/3245015364' },
  { what: 'Drying Rice Grains', by: 'rumpleteaser', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://www.flickr.com/photos/45958245@N00/5026319882' },
  { what: 'Black rice 1', by: 'Vee Satayamas', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Black_rice_1.jpg' },
  { what: 'Jaggery cubes', by: 'Mangosapiens', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=82026022' },
  { what: 'Kolhapur Jaggery Dhep (Block)', by: 'Sushant Medhe Pawar', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Organic_Chemical_free_Kolhapur_Jaggery_Dhep_(Block)_-_1_Kg_each.jpg' },
  { what: 'Jiggery, shaped', by: 'Sengai Podhuvan', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Jiggery,_shaped.JPG' },
  { what: 'Jagger 2', by: 'Ferdous', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Jagger_2.jpg' },
  { what: 'Calamus rotang chooral furniture 01', by: 'Vijayanrajapuram', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Calamus_rotang_chooral_furniture_01.jpg' },
  { what: 'Calamus rotang chooral furniture 02', by: 'Vijayanrajapuram', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Calamus_rotang_chooral_furniture_02.jpg' },
  { what: 'Calamus rotang chooral furniture 10', by: 'Vijayanrajapuram', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Calamus_rotang_chooral_furniture_10.jpg' },
  { what: 'Cane chair making and sale 07', by: 'Vijayanrajapuram', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Cane_chair_making_and_sale_07.jpg' },
  { what: 'Aarhus container terminal', by: 'Guillaume Baviere', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Aarhus_container_terminal.jpg' },
  { what: 'Cardamom small', by: 'Miansari66', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Cardamom_small.JPG', source: 'https://commons.wikimedia.org/wiki/File:Cardamom_small.JPG' },
  { what: 'Makhana as Snack from India', by: 'Toddy', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/w/index.php?curid=148836653' },
];
