/** Marketing blocks. Every claim in this file must stay true for TVCorn. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Soccer from league night to cup final', text: 'Domestic leagues, continental cups and national-team tournaments, with kick-off times visible in the guide before you sit down.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American leagues: NFL, NBA, MLB, NHL', text: 'National sports networks plus game-by-game channels that switch on around each fixture.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Grand Prix weekends and fight cards are filed in their own folders, so a busy Saturday needs no scrolling.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A 200,000+ title on-demand library', text: 'Recent releases and old favourites, each with a cover, a rating and a plot line to read before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series split into seasons', text: 'Pick a show, choose a season and carry on from the next unwatched episode instead of hunting for it.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K titles', text: 'Ultra HD material sits in one group, with Full HD versions alongside for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from morning to midnight', text: 'National and international bulletins, plus rolling coverage when something big happens.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'Major networks and regional affiliates sorted by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and lifestyle', text: 'Wildlife, travel, cooking, reality and music channels for evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels have a folder to themselves, which most players let you keep separate from the rest.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and all-ages titles in the on-demand library for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy in homes that speak several languages.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month plan on the [pricing page](/pricing/), or begin with a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The [order form](/order/) drafts the message for you. Once payment is sorted, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Enter the login and watch', text: 'Open the [guide for your device](/installation/), type in the details and the channel list loads. Stuck anywhere? A person replies on WhatsApp.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('tc-college-football'), title: 'College football, live', text: 'A game under way in the preview pane, with a column of US sports channels and their current shows next to it.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('tc-series-wall'), title: 'Series covers by streaming service', text: 'Rows of covers with title, year and score, filed under streaming-service folders down the left side.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('tc-nba-package'), title: 'NBA games, one channel each', text: 'Every fixture in the basketball group has its own numbered channel; the preview shows an end-of-game screen.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('tc-uefa-replay'), title: 'European football replays', text: 'A cup replay playing in the preview while the list of replay channels fills the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('tc-anime-shelf'), title: 'Anime on the on-demand shelf', text: 'A grid of anime covers inside an animation folder, other category groups listed alongside.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('tc-mlb-package'), title: 'Baseball, a channel per game', text: 'A pitcher mid-delivery in the preview; each MLB fixture is a separate line in the channel list.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('tc-sports-vip'), title: 'A studio show on a sports network', text: 'A pundit on a premium sports channel, with the group’s numbered channels stacked on the left.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('tc-disney-shelf'), title: 'Family and teen series', text: 'A page of colourful covers, each carrying its release year and rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('tc-news-aerial'), title: 'A live news bulletin', text: 'A bulletin with a ticker along the bottom and a list of news channels beside it.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('tc-champions-replay'), title: 'Champions League replays', text: 'A match replay open in the player, the competition’s numbered replay channels listed next to it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('tc-f1-interview'), title: 'Formula 1 coverage', text: 'A paddock-style interview on a racing channel, with motorsport channels and their programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('tc-hbo-originals'), title: 'A drama from a premium group', text: 'A period drama playing in the built-in player, a long column of premium network channels on the left.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('tc-nhl-night'), title: 'NHL with the programme timeline', text: 'Ice hockey in the large preview, the timeline of upcoming programmes running along the bottom.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. The final quality still depends on the source, your screen and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'TV guide in the app', text: 'Players that support it show an [EPG](/support/troubleshooting/#empty-guide) with what is on now and next, so nobody has to flick through channels.' },
  { icon: 'devices', title: 'Works on what you own', text: 'A player app on a [device already in your home](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or PC. No extra box to buy.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login style your app likes best. The [login types answer](${LOGIN}) explains each one briefly.` },
  { icon: 'grid', title: 'A tidy channel list', text: 'Sport, news, movies, kids and international TV are grouped by type and country, so the [line-up](/channels/) is quick to scan.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Choose how many screens play at once. The app can be installed on more devices; the [plan](/pricing/) only limits simultaneous streams.' },
  { icon: 'chat', title: 'Real people on support', text: 'Write to the [support team](/support/) on WhatsApp at any hour. Someone looks at your setup and answers with a fix.' },
  { icon: 'gift', title: 'Try before you pay', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and connection before spending anything.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test TVCorn on your own screen before you order.' },
  { icon: 'plans', title: 'One clear price', text: '[Every plan](/pricing/) lists its length, screens and full price. No contract, no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
