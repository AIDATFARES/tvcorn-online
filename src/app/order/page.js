import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Order Form: Pick a Plan, Confirm on WhatsApp';
const description =
  'TVCorn order form for the best IPTV subscription: choose 3, 6 or 12 months and 1-3 screens, name your device and confirm on WhatsApp. 50,000+ channels.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your TVCorn order"
        lead="Choose a plan, the screens and your device, and this form drafts the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? Look at the [prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
