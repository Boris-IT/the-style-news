const SHOP = 'https://www.sonofjohnlabel.com/products/';

export default {
  slug: 'amsterdam-trend',
  partner: true,
  featured: true,
  kicker: 'The list',
  title: 'The 5 Biggest Amsterdam Fashion Trends Going Global',
  dek: "Five things guys in Amsterdam are wearing right now that the rest of Europe hasn't caught onto yet.",
  description:
    'Five things men in Amsterdam are wearing right now: loose boxer shorts, relaxed-fit trousers, the henley, flat sneakers and navy on navy. What they are and how to wear them.',
  author: 'The Style News Editors',
  date: '2026-09-04',
  dateLabel: '4 September 2026',
  readingTime: '2 min read',
  hero: null,

  blocks: [
    { type: 'p', html: `Amsterdam has a way of dressing that everyone is starting to copy. Nothing loud, nothing complicated — just comfortable clothes that happen to look good. Here are the five you'll see all over the city right now, and how to wear them.` },

    {
      type: 'trend',
      num: '1',
      h2: 'Loose-fitting boxer shorts',
      img: '/images/boxers.jpg',
      alt: 'Man in navy loose-fitting boxer shorts stepping out of a car on an Amsterdam canal',
      cta: 'Shop Son of John',
      note: 'Shirt fabric, cut loose. Warranty included, ships worldwide.',
      href: 'https://www.sonofjohnlabel.com/products/3-pack-i-everyday-office',
      text: `Tight trunks are on the way out. Loose woven boxers are more comfortable and they just look better — more grown up, less teenager. The best ones we found are from <a href="https://www.sonofjohnlabel.com/products/3-pack-i-everyday-office" rel="sponsored noopener"><strong>Son of John</strong></a>. They're made from shirt fabric, which makes them thin but strong, and they come with a warranty. It's a small upgrade that lifts your whole outfit. Their own patterns, and a small logo on the back that finishes them off.`,
    },

    {
      type: 'trend',
      num: '2',
      h2: 'Relaxed-fit trousers',
      img: '/images/trousers.jpg',
      alt: 'Man in a cream sweater and wide camel pleated trousers on a city street',
      cta: 'Shop similar',
      note: 'The designer end. Look for a straight fall and room through the thigh.',
      href: 'https://www.therow.com/en-nl/collections/men-pants-shorts',
      external: true,
      text: `Skinny is done. You want space through the leg and a hem that falls straight over your shoe. Pleats are fine again. Keep the top half simple and it works with almost anything.`,
    },

    {
      type: 'trend',
      num: '3',
      h2: 'The henley',
      img: '/images/henley.jpg',
      alt: 'Charcoal ribbed henley worn open at the collar with washed denim',
      cta: 'Shop similar',
      note: 'Three or four buttons, worn open. A good one starts around €100.',
      href: 'https://www.mrporter.com/en-nl/mens/clothing/t-shirts/henley-t-shirts',
      external: true,
      text: `A t-shirt with a few buttons at the neck. That's it — and it looks a lot better than a plain tee without you doing anything extra. Leave the top buttons open. Waffle knit in winter, thin cotton the rest of the year.`,
    },

    {
      type: 'trend',
      num: '4',
      h2: 'Flat, low sneakers',
      img: '/images/sneakers.jpg',
      alt: 'Flat white sneakers with gum soles under a beige trouser hem',
      cta: 'Shop similar',
      note: 'Thin sole, suede or leather, gum bottom.',
      href: 'https://www.maisonmargiela.com/en-nl/maison-margiela/men/shoes/replica/',
      external: true,
      text: `Chunky trainers are over. Flat ones with a thin sole, in white or gum, are what you'll see everywhere. They go with everything, and they look better once they've been worn in a bit.`,
    },

    {
      type: 'trend',
      num: '5',
      h2: 'Navy on navy',
      img: '/images/navy.jpg',
      alt: 'Navy knit worn with dark indigo denim and white sneakers',
      cta: 'Shop similar',
      note: 'Two shades apart, not matched. Any weight of knit works.',
      href: 'https://www.mrporter.com/en-nl/mens/clothing/knitwear',
      external: true,
      text: `Black got boring. Navy top, navy trousers, slightly different shades so it isn't a suit. It looks put together without much thought, which is the whole point.`,
    },

    { type: 'entry', num: 'The verdict', h2: 'Why it works' },
    { type: 'p', html: `None of this is complicated and none of it is expensive to try. It's comfortable clothes that look good, which is why it's spreading. Start with number one — it's the one nobody sees coming.` },

    {
      type: 'cta',
      text: 'Number one on the list is from Son of John, which ships worldwide.',
      ctaText: 'Shop Son of John',
      href: 'https://www.sonofjohnlabel.com/products/3-pack-i-everyday-office',
    },
  ],
};
