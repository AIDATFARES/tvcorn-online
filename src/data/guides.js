import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay player-neutral: the TVCorn
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG
 * portal) and which player currently runs best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Type in your TVCorn login',
  body: `Use the [login type](${LOGIN}) from our WhatsApp message: Xtream Codes (server address, username, password) or an M3U link. Fill the boxes one at a time. Logins are case-sensitive, and a stray space after the password is the most common reason a sign-in fails.`,
};

const firstLoadStep = {
  title: 'Let the list load, then choose favourites',
  body: 'The first time you sign in, the player fetches the channel list and TV guide, which can take a minute or two. Once it settles, open a group, start a channel and star the ones you use most so they rise to the top.',
};

const sharedRequirements = [
  'An active TVCorn plan or trial, with the login we sent on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player refuses my login',
    a: 'Type the details by hand instead of pasting. Look out for capital letters, a zero that is really the letter O, and a server address that has to start with http:// and include its port. Still failing? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: `Restart the device and the router, use a cable if you can and pause large downloads on the network. Make sure you stay within the screens of [your plan](/pricing/). The [buffering guide](${BUFFER}) lists every check.`,
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data can need a few minutes after the first sign-in. If it stays empty, choose Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) has more detail.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick turns almost any HDMI television into a TVCorn screen. Install one player from the Amazon Appstore, enter your [login](${LOGIN}) once, and your channels are ready every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen open Find and choose Search. You can also hold the microphone button on the remote and say the name of the player we recommended.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait until the button says Open. Unsure which player to pick? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or shuts down', a: 'Open Settings, Applications, Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A nearly full stick is the usual culprit, so remove apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all install players from Google Play. After sign-in, TVCorn feels like any built-in channel app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV go to the Apps tab and choose Search for apps. On older Android TV models, start the Play Store from the app row.' },
      { title: 'Install the player', body: 'Search for the player we named, or the one on the [getting started page](/support/getting-started/), press Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app sticks on its start screen', a: 'Open Settings, Apps, choose the player and clear its cache and data. Restart through Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and have an app store with several IPTV players. Some accept your TVCorn login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow a similar route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifying glass to find the player we named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, go to the player’s website on a phone or computer, enter the code and add your TVCorn M3U link or Xtream details. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) and we will go through it with you.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App catalogues differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a free HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions use webOS and the LG Content Store. Install a player there and TVCorn plays on the set with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Launch the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store. On some models it is named Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and open it from the home bar once it is done.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website along with your TVCorn playlist. If not, type your login straight into the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [buffering guide](${BUFFER}) explains why a wired link is steadier.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, TVCorn runs in an App Store player operated with the Siri Remote, one of the neatest living-room setups. Other devices have their own pages in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS version'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Look for the player we named, select Get and open it when the download is complete.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and choose Restart, or go to Settings, System, Restart. If that fails, delete and reinstall the app, and [let us know](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro: `A MAG box needs no apps. It loads TVCorn from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](${LOGIN}) for its settings.`,
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address on the label under the box (it usually begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and message it to TVCorn [on WhatsApp](/contact/). We attach it to your plan and reply with a portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box open Settings, System settings, Servers, Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 TVCorn, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal, or unplug the box for ten seconds. The TVCorn channel list loads while it starts.' },
    ],
    troubleshooting: [
      { q: 'An authentication error appears at start-up', a: `Compare the MAC address you sent with the label, one character at a time, check the portal URL for typos and restart. The [login types answer](${LOGIN}) explains portals.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, TVCorn goes wherever your iPhone or iPad does: the kitchen, the garden or a hotel abroad. At home it works nicely together with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we recommended and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Go to Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot of it, and the [buffering guide](${BUFFER}) shows how to cut usage.` },
    ],
  },
  android: {
    intro: `Google Play carries many IPTV players for Android phones and tablets, so TVCorn can follow you anywhere with a [steady connection](${BUFFER}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing and choose your television.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we recommended from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays just one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch TVCorn in a native Mac App Store player or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we suggested from the Mac App Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: `In an IPTV player, type your TVCorn login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings, Privacy and Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Apps change fast, so the [TVCorn team](/contact/) names one that runs well on your exact model right now. Ask on WhatsApp any time.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. The number that may stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
