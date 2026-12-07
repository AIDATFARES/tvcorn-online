export const faqCategories = [
  {
    id: 'basics',
    title: 'About TVCorn',
    items: [
      { q: 'What is TVCorn?', a: 'TVCorn is an IPTV subscription service. Your live TV, movies and series arrive over the internet, so you do not need an aerial, a dish or a cable box. Install a player app on a TV, stick, phone or computer, sign in with the login we send, and the channel list appears. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is the name TVCorn, TV Corn or TVCorn IPTV?', a: 'All three are used. People search for TVCorn, TV Corn, TVCorn IPTV, TV Corn IPTV and tvcorn.online, and every one of them leads to this service and this official website.' },
      { q: 'What does a TVCorn subscription include?', a: 'Every plan opens 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. Plans differ only by length and by how many screens can play together. The [channels page](/channels/) shows how everything is sorted.' },
      { q: 'Can I test it before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and internet line.' },
      { q: 'Where is TVCorn available?', a: 'It is aimed at homes in the USA, Canada and Europe, and the channel list also holds TV from many other regions. Somewhere else? [Ask first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can take 3, 6 or 12 months, for 1, 2 or 3 screens. The [pricing page](/pricing/) shows the total and the monthly equivalent on every card.' },
      { q: 'What is a screen?', a: 'A device that is playing right now. The app may be installed on as many devices as you wish; the plan only sets how many can stream at the same moment.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which helps in a shared household.' },
      { q: 'Can I add a screen or extend my plan?', a: 'In most cases, yes. [Message the team](/contact/) with your current plan and they explain how to add a screen or lengthen it.' },
      { q: 'Does my plan renew by itself?', a: 'No. This website keeps no card details, so nothing is charged automatically. You decide when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app should I use?', a: 'That depends on your device. When you order, we suggest an app that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Can I watch while travelling?', a: 'Yes. The login works on any internet connection, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address in the WhatsApp chat. The [login types answer](/support/getting-started/#login-types) explains the three.' },
      { q: 'Is the setup complicated?', a: 'No. Install a player, type in the login and wait for the list to load, which takes a few minutes. Use the [guide for your device](/installation/) or ask us to guide you.' },
      { q: 'Is the TV guide included?', a: 'Yes. The EPG comes with every plan and shows what is on now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally cures it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches on your line in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem prevents you from watching and we cannot solve it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan for roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) lists the checks in order.' },
      { q: 'One channel refuses to play. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. A person answers WhatsApp messages about setup, playback and your account day and night.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. Nothing is charged and no card is requested. You pay only if you later choose a [plan](/pricing/).' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up paying customers use, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long is the trial?', a: 'The team states the exact length in the WhatsApp chat when it sends your access. It is long enough to try your favourite channels and your internet line.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play a 4K title, look at the TV guide, and use the app on the device you will really watch on. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Complete the short form on this page. It opens WhatsApp with your answers already typed, and you only press send.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit covers one month for one client connection. A 12-month, one-screen line takes 12 credits; a 3-month, two-screen line takes 6.' },
  { q: 'Who decides the retail price?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick look at your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. TVCorn supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
