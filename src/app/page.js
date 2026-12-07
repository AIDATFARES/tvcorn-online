import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import PosterStrip from '@/components/PosterStrip';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'TVCorn IPTV: Best IPTV Subscription, 50,000+ Channels';
const description =
  'TVCorn (also written TV Corn IPTV) is the best IPTV subscription: 50,000+ channels, 200,000+ VOD movies and series in 4K, free trial and 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, flat dark overlay, copy on the right */}
      <section className="tc-hero" aria-labelledby="hero-title">
        <Image
          className="tc-hero__bg"
          src="/images/sections/tc-hero-friends.webp"
          alt="Five friends cheering a match together on a sofa with snacks, watching TV through a TVCorn IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="tc-hero__shade" aria-hidden="true" />
        <div className="container tc-hero__inner">
          <div className="tc-hero__copy">
            <p className="tc-hero__pill">{homeFrom ? `Plans from ${homeFrom}` : 'TVCorn IPTV'}</p>
            <h1 id="hero-title">TVCorn IPTV: every game, show and movie on your own TV</h1>
            <p className="lead">
              Watch <Link href="/channels/">50,000+ live channels</Link> and 200,000+ on-demand movies and series in up to 4K. TVCorn (or TV Corn IPTV, however you type it) runs through a free player app on your <Link href="/devices/">TV, stick, phone or computer</Link>, and there is a short <Link href="/installation/">setup guide</Link> for each one.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="tc-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp help, 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="TVCorn key facts">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="3, 6 or 12 months: choose yours" id="plans-title" center>
            Every TVCorn plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [help at any hour](/support/). The longer you commit, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            Nobody has to visit your home and there is no dish or rented box. A [compatible device](/devices/) and your normal internet connection do the job.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is inside" title="Live channels and on-demand, easy to browse" id="cats-title">
            Sport, movies, news, children’s shows and international channels each get their own section, so tonight’s game or the next episode is a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Movie and series posters */}
      <section className="section section--tight" aria-labelledby="posters-title">
        <div className="container">
          <SectionHead eyebrow="On-demand library" title="200,000+ movies and series, new and classic" id="posters-title" center>
            A small taste of the covers inside the library. Films and series are sorted by genre, season and episode.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Player screenshots" title="See the app before you subscribe" id="gallery-title">
            Untouched captures from a player app showing live sport, news, series and movie shelves. They all come with a single [TVCorn plan](/pricing/); the [channels page](/channels/) explains how the groups are built. Tap one to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own screen?</p>
              <p>Browse the <Link href="/pricing/">plans</Link>, find your <Link href="/devices/">device</Link>, or ask whether a favourite channel is on the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, several rooms</span>
              <h2 id="home-title">Fit the screens to your household</h2>
              <p className="lead">
                With two or three screens, the game can run in the lounge, a series in the bedroom and a cartoon on a tablet, all at the same moment on one TVCorn login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the app on as many devices as you like; only simultaneous streams are capped</span></li>
                <li><Icon name="check" /> <span>Not sure about the length? Read our <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/tc-remote-wall.webp"
                alt="A hand with a TV remote in front of a wall of channel thumbnails, illustrating the TVCorn channel range"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already have" id="devices-title">
            Use TVCorn on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, tablet or computer. Each has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Installation guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start your own IPTV business with TVCorn</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and fix your own retail price. One credit covers one month on one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller details <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> to add, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Direct WhatsApp contact</strong> with the TVCorn team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Answers before you order" id="faq-title">
              The most common questions in a few lines each. For more, see the [full FAQ](/faq/) or the [help centre](/support/).
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth IPTV guides" id="blog-title">
            Two detailed, practical reads from the TVCorn team, collected on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for your first channel?"
        text="Pick a plan today, or [request a free trial](/free-trial/) and test the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'Choose a TVCorn plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for the free trial"
      />
    </>
  );
}
