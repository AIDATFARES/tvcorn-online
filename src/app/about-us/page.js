import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn About Us: Who Runs Your IPTV Subscription';
const description =
  'TVCorn (TV Corn IPTV) is a best-value IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD, free trial, 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Nothing hidden', text: 'Prices, setup guides and [policies](/terms-of-service/) are published on this site, so you decide knowing everything.' },
  { icon: 'devices', title: 'No box to buy', text: 'TVCorn runs on the [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you only read the steps you need.' },
  { icon: 'chat', title: 'Humans on the line', text: 'Your message goes to a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="Meet TVCorn"
        lead="TVCorn, also written TV Corn or TVCorn IPTV, is a [4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no technical know-how needed."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tc-series-wall.webp" alt="TVCorn player screen with rows of series covers, release years and scores" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What TVCorn gives you</h2>
            <p>
              TVCorn delivers live channels and an on-demand library over your internet connection, in up to 4K. Put a player app on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the full line-up shows up, arranged by genre and country.
            </p>
            <h2>The idea behind it</h2>
            <p>
              Homes rarely share one screen now. A match plays in the lounge, a drama on a tablet and the news on a phone, often at once. TVCorn is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never expects you to know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="TVCorn at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="What matters to us" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              TVCorn serves viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Hunting for one channel? Check the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer TVCorn to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs.
            </p>
            <h2>Rights holders</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders are acted upon.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/tc-college-football.webp" alt="TVCorn player showing live college football beside a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Questions before buying?" text="Send us a WhatsApp message first. A lot of answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
