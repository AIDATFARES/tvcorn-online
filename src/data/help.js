/**
 * TVCorn help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'TVCorn Setup Help: Order, Login Types, First Channel',
    metaDescription: 'TVCorn setup help for the best IPTV subscription: order on WhatsApp, get an Xtream, M3U or MAG login and open 50,000+ channels in a player app.',
    intro: 'Day-one basics: how an order works, which login you will receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Select a length and a number of screens on the [pricing page](/pricing/) or in the [order form](/order/). Each opens WhatsApp with your choice already written, so you just press send.',
          'A TVCorn team member replies in that chat, confirms the total and the way to pay, then activates your line. No payment is taken on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: what will I receive?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most current players prefer it because it loads channel groups, the guide, movies and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address entered on a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you have and we send the login that fits. Every [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'TVCorn is watched inside player apps from independent developers. The best choice depends on your hardware, so the team names a player that runs well on your model at the moment.',
          'After installing it, follow the [guide for your device](/installation/). The player may sit on any number of devices; your plan only limits how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Copy the details exactly as they were sent. Usernames and passwords are case-sensitive, and even a trailing space causes an error. The first load downloads the channel list and guide, which can take a minute or two.',
          'When it finishes, star the channels you watch most so they move to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels that matter to you. WhatsApp opens with the answers ready to send.',
          'Test access reaches you in the chat at no charge, and you pick a plan only if you are happy. The [plan length guide](/blog/choose-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'TVCorn Troubleshooting: Buffering, Login, Empty Guide',
    metaDescription: 'TVCorn troubleshooting for a #1 IPTV service: cure buffering, a rejected login, a blank TV guide, a dead channel or a crashing app, with 24/7 help.',
    intro: 'Fast fixes for the problems we are asked about most. If none works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. While testing, pause downloads, console updates and any other streams in the house.',
          'Count the screens on your plan as well: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) takes you through each check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand instead of pasting them. Watch for capital letters, a zero that is really the letter O, and a missing http:// or port number in the server address.',
          'Still not working? Send a photo of the screen to the [team](/contact/) and we check the line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Look for Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check that the date, time and time zone on the device are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they play, the fault is limited to that one, so send us its exact name and the group it sits in.',
          'If nothing plays, restart the player and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, an almost full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'TVCorn Billing Help: Renewals, Screens, Refunds',
    metaDescription: 'TVCorn billing help for the best IPTV subscription: how renewals, extra screens and the 5-day refund window work. Plans from $35, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans do not renew on their own because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need a second or third screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to more screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops you from watching and support cannot fix it within 5 days of purchase, you may request a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login to yourself',
        body: [
          'Your login is meant for your own household. Do not post it online or give it to people outside your home: shared lines can be suspended, and extra viewers take up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
