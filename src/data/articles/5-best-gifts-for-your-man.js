// The December gift guide the Style News ads link to (brief "Style News · Gift
// Guide Ads (December)", V2). Text as written in 5_Best_Gifts_for_Your_Man_This_Year.docx,
// with two facts about the Arket tote brought in line with Arket's own product
// page (nylon, not canvas; "shoulder strap", not "webbing strap").
//
// No prices anywhere: visitors come from several countries and currencies.
// Son of John is ours (rel="sponsored", gets the UTM parameters); the other four
// are other people's shops (external: true → new tab, rel="nofollow").

const IMG = '/images/gift-guide/';
const SOJ = 'https://www.sonofjohnlabel.com/products/pine-green';
const COS = 'https://www.cos.com/en-nl/men/menswear/knitwear/cardigans/product/wool-boucl-crew-neck-cardigan-brown-1353154001';
const ALD = 'https://eu.aimeleondore.com/products/corduroy-unisphere-hat-4';
const ARKET = 'https://www.arket.com/en-nl/men/bags/travel/product/36-hour-leather-detailed-tote-brown-1301860004/';
const JOMALONE = 'https://www.jomalone.com/product/25969/146655/home/vanilla-scotch-scented-candle';

export default {
  slug: '5-best-gifts-for-your-man',
  partner: true,
  kicker: 'Gift guide',
  title: '5 Best Gifts for Your Man This Year',
  dek: 'He already owns the watch. He has opinions about denim. This year, give him five things he will actually use, and keep.',
  description:
    'Five gifts he will actually use and keep: a bouclé cardigan, a corduroy cap, better boxers, a weekend tote and a candle. The Style News gift guide.',
  author: 'The Style News Editors',
  date: '2026-12-18',
  dateLabel: '18 December 2026',
  readingTime: '5 min read',
  hero: {
    src: IMG + 'opening-flatlay.jpg',
    alt: 'A brown bouclé cardigan, a sand corduroy cap, a brown tote, a candle with a tartan bow and a pair of boxer shorts laid out on a dark wooden table between brown wrapping paper and twine',
    caption: 'Photography: Style News',
    full: true, // a 4:5 photograph: shown at column width, not capped like a product shot
    width: 1080,
    height: 1350,
  },

  blocks: [
    { type: 'p', html: `Buying for a man with taste is its own discipline. He is not short of things; he is short of the right things. The best gifts this season pass three tests. They are well made, they earn their place in a considered wardrobe, and they carry the quiet confidence of a choice he would have made himself.` },
    { type: 'p', html: `Our edit runs from the knit he will wear into March to the candle that will scent the room long after the wrapping paper has gone. Nothing loud, nothing novelty. Just five pieces worth unwrapping.` },

    {
      type: 'gift',
      num: '01',
      h2: 'The Cardigan, Reconsidered',
      name: 'COS Wool Bouclé Cardigan',
      href: COS,
      external: true,
      img: IMG + 'cos-wool-boucle-cardigan.jpg',
      width: 800,
      height: 1200,
      alt: 'Man wearing the COS bouclé cardigan open over a white tee with pleated black trousers',
      caption: 'COS wool bouclé cardigan, worn open over a ribbed white tee.',
      credit: 'COS',
      text: [
        `The cardigan has shed its schoolmaster reputation. In the right hands it is the most useful layer a man can own: sharper than a hoodie, softer than a blazer, and right for almost every room he walks into.`,
        `COS gets the proportions right. The wool-blend bouclé gives the knit a nubby, tactile surface that photographs beautifully and wears even better. Raglan sleeves keep the shoulder relaxed, and two patch pockets give it a utilitarian edge. Wear it open over a ribbed white tee with pleated black trousers, as the brand does, or button it up under a wool overcoat once the temperature drops.`,
      ],
      why: `it bridges the office and the weekend without trying too hard.`,
    },

    {
      type: 'gift',
      num: '02',
      h2: 'A Cap With a Point of View',
      name: 'Aimé Leon Dore Corduroy Unisphere Hat',
      href: ALD,
      external: true,
      img: IMG + 'aime-leon-dore-corduroy-unisphere-hat.jpg',
      width: 960,
      height: 1200,
      alt: 'Sand corduroy cap with the Unisphere embroidered in burgundy above the Aimé Leon Dore logo',
      caption: 'Aimé Leon Dore corduroy Unisphere hat in sand.',
      credit: 'Aimé Leon Dore',
      text: [
        `Few labels have shaped how grown men dress casually quite like Aimé Leon Dore. Teddy Santis's Queens-born brand turned the humble ball cap into a signal: you know where it comes from, and so does anyone paying attention.`,
        `This one is cut in sand-toned corduroy, with the Unisphere from the 1964 World's Fair embroidered in burgundy above the script logo and a nod to Queens as “the world's borough.” The wide wale gives it texture and a slightly vintage softness, a welcome change from standard cotton twill. It pairs as easily with a camel overcoat as with a fleece on Sunday morning.`,
      ],
      why: `it is the one accessory that makes a casual outfit look decided.`,
    },

    {
      type: 'gift',
      num: '03',
      h2: 'The Foundation Layer',
      name: 'Son of John Boxers',
      href: SOJ,
      img: IMG + 'son-of-john-pine-green-boxers.jpg',
      width: 900,
      height: 928,
      alt: 'Son of John loose-fitting cotton boxer shorts in pine green',
      caption: 'Son of John boxers in pine green.',
      text: [
        `The best-dressed men start from the inside out. Underwear is the most worn and least considered part of any wardrobe, which is exactly why upgrading it makes such a good gift.`,
        `Son of John is from Amsterdam. The brand started in a small storage room and now works from the city's canals. Its boxers are made from 100% certified cotton fabric, with no microplastics against the skin, cut in a classic loose shape with an elasticated waist. The deep pine green is a quiet departure from navy and grey. Each pair arrives in a matching drawstring pouch, so the gift is already wrapped.`,
      ],
      img2: IMG + 'son-of-john-drawstring-pouch.jpg',
      width2: 798,
      height2: 924,
      alt2: 'Pine green cotton drawstring pouch with a yellow Son of John label',
      caption2: 'Every pair comes in its own drawstring pouch.',
      why: `he'll reach for them first every morning, and he'll know who chose them.`,
    },

    {
      type: 'gift',
      num: '04',
      h2: 'The Weekend Escape Bag',
      name: 'Arket 36-Hour Leather-Detailed Tote',
      href: ARKET,
      external: true,
      img: IMG + 'arket-36-hour-tote.jpg',
      width: 900,
      height: 1200,
      alt: 'Man in a brown overcoat and grey trousers carrying the brown Arket tote by its leather handles',
      caption: 'Arket 36-hour tote in brown, carried tonal.',
      credit: 'Arket',
      text: [
        `Every man needs a bag that moves between a Friday afternoon meeting and a Saturday morning train. Arket's 36-hour tote is built for exactly that window.`,
        `The body is a deep chocolate nylon, folded into clean, origami-like angles, with a zip top and silver-tone hardware. Leather handles add warmth, and a detachable shoulder strap lets him carry it cross-body when his hands are full. Carry it tonal, with a brown overcoat and grey trousers, and it looks as considered as anything else he owns.`,
      ],
      why: `it holds a weekend's worth of essentials and still looks right in the office.`,
    },

    {
      type: 'gift',
      num: '05',
      h2: 'The Scent of the Season',
      name: 'Jo Malone London Vanilla Scotch Scented Candle',
      href: JOMALONE,
      external: true,
      img: IMG + 'jo-malone-vanilla-scotch-candle.jpg',
      width: 1000,
      height: 1000,
      alt: 'Jo Malone London Vanilla Scotch candle in a glass jar with a silver lid, topped with a navy and teal tartan bow',
      caption: 'Jo Malone London Vanilla Scotch candle, festive edition.',
      credit: 'Jo Malone London',
      text: [
        `A great candle is not a throwaway gift. It is the finishing touch to a room, and for the man who has built his space with care, it sets the mood for every evening in.`,
        `Vanilla Scotch pairs the sweetness of vanilla with the warmth of whisky, smoky rather than sugary and decidedly grown-up. The festive edition comes topped with a tartan bow in navy and teal, so it arrives gift-ready. Put it on the bookshelf, light it with a glass of something amber, and the room does the rest.`,
      ],
      why: `it turns an ordinary night at home into an occasion.`,
    },

    { type: 'h2', text: 'The Final Word', rule: true },
    { type: 'p', html: `The best gifts say <em>I know you</em>, not <em>I panicked</em>. Each piece here is something he would choose for himself on a good day: a knit for the cold, a cap with a story, an upgrade to the basics, a bag for the weekend and a candle for the nights in. Wrap one, or wrap all five.` },
  ],
};
