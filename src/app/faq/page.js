import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn FAQ: Free Trial, 4K, Screens, Refunds';
const description =
  'TVCorn FAQ on the best IPTV subscription: TVCorn or TV Corn IPTV, free trial, 50,000+ channels, 4K, 1-3 screens, devices, Xtream/M3U logins, 5-day refund.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="Your TVCorn questions, answered simply"
        lead="The questions customers ask TVCorn before and after subscribing, grouped by topic. Longer step-by-step fixes live in the [help centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Need setup steps? Each device has its own <Link href="/installation/">setup guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Did not find your question?"
        text="Message us on WhatsApp and a person replies, or use the [contact form](/contact/)."
        primary={{ href: '/free-trial/', label: 'Get a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
