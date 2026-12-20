import { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Clock,
  Leaf,
  MapPin,
  MessageSquareText,
  Percent,
  Phone,
  Truck,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  IMAGES,
  PRODUCTS,
  SHOP_DETAILS,
  type PageRoute,
  type ProductCategory,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onAskAgent: (prompt: string) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All 12 Items' },
  { id: 'nuts', label: 'Tree Nuts' },
  { id: 'fruits', label: 'Dried Fruits' },
  { id: 'gifts', label: 'Blends & Gifts' },
];

const BENEFITS = [
  {
    icon: Leaf,
    title: 'Fresh Stock Daily',
    description: 'Small-batch seasonal arrivals from Swat, Hunza, and trusted orchards.',
  },
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    description: 'Inspect your parcel comfortably at home before paying the rider.',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description: 'Sealed airtight packaging shipped across Islamabad and all major cities.',
  },
  {
    icon: Percent,
    title: 'Bulk Discounts up to 15%',
    description: 'Preferred pricing for wedding trays, corporate boxes, and family orders.',
  },
];

export function HomePage({ onNavigate, onAskAgent }: HomePageProps) {
  const [category, setCategory] = useState<ProductCategory>('all');

  const visibleProducts =
    category === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === category);

  return (
    <div>
      {/* Hero section: full-width atmospheric dry fruits photography */}
      <section className="relative overflow-hidden bg-[#0B2219]">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroSpread}
            alt="Assorted luxury dry fruits including almonds, pistachios, walnuts, dates, figs, apricots, and cashews in hammered brass bowls on emerald linen"
            loading="eager"
            fallbackLabel="Al-Noor Dry Fruits House"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B2219]/92 via-[#0B2219]/72 to-[#0B2219]/42"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-transparent to-[#0B2219]/30"
          />
        </div>

        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[640px] lg:px-8">
          <div className="max-w-2xl animate-fade-rise">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E8D7B2] uppercase">
              Blue Area · Islamabad
            </p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
              Al-Noor Dry Fruits House
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#E7E1D4] sm:text-xl">
              Premium Dry Fruits, Delivered Across Pakistan
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('agent')}
                className="inline-flex h-12 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#C9A45C] px-6 text-sm font-semibold text-[#0B2219] transition-colors duration-200 hover:bg-[#D8B876] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>Chat with AI Agent</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mcp')}
                className="inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#FAF7F2]/45 bg-[#0B2219]/35 px-6 text-sm font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors duration-200 hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]"
              >
                <span>Explore MCP Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#FAF7F2]/20 pt-6 text-xs text-[#DDD6C7]">
              <span>12 Hand-Graded Varieties</span>
              <span aria-hidden="true">·</span>
              <span>Cash on Delivery</span>
              <span aria-hidden="true">·</span>
              <span>Free Shipping Over Rs 5,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products catalog section */}
      <section id="products" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#17231D]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              Curated Harvest
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#113124] sm:text-[42px]">
              Signature Dry Fruits & Gift Boxes
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A554E] sm:text-base">
              Freshly weighed per kilogram with transparent daily rates. Click any item to
              confirm stock or place an order directly through our AI assistant.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F2ECE0] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] ${
                    active
                      ? 'bg-[#113124] text-[#FAF7F2]'
                      : 'text-[#4A554E] hover:text-[#113124]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOrderViaAI={onAskAgent}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us strip */}
      <section className="border-y border-[#17231D]/8 bg-[#F2ECE0]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              The Al-Noor Promise
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
              Why Families Trust Our Counter
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#B89246]/35 bg-[#FAF7F2] text-[#113124]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#113124]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A554E]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo gallery strip */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              From Our Shelves
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
              A Closer Look at Our Harvest
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4A554E]">
            Sorted by hand, sealed for aroma, and arranged into keepsake boxes for every occasion.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.title}
              className={`group overflow-hidden rounded-xl bg-[#F2ECE0] ${
                idx === 0 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-[#0B2219]/15 to-transparent"
                />
                <figcaption className="absolute right-0 bottom-0 left-0 p-3.5 text-[#FAF7F2]">
                  <p className="font-serif text-lg font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E8D7B2]">{item.subtitle}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </section>

      {/* Shop Info & Islamabad Boutique Split */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[#17231D]/10 bg-white lg:grid-cols-2">
          {/* Interior photograph */}
          <div className="relative min-h-[340px] bg-[#113124] lg:min-h-full">
            <SafeImage
              src={IMAGES.shopInterior}
              alt="Inside Al-Noor Dry Fruits House in Blue Area Islamabad with wooden shelves, glass jars, burlap sacks, and brass scoops"
              fallbackLabel="Blue Area Boutique"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Structured store details */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <p className="text-xs font-medium tracking-[0.14em] text-[#9F7932] uppercase">
              Visit or Order Home
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#113124] sm:text-4xl">
              Islamabad Shop & Delivery Information
            </h2>

            <div className="mt-7 space-y-6 text-sm text-[#4A554E]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7932]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-wider text-[#113124] uppercase">
                    Location
                  </h3>
                  <p className="mt-1">{SHOP_DETAILS.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7932]" aria-hidden="true" />
                <div>
                  <h3 className="font-sans text-xs font-semibold tracking-wider text-[#113124] uppercase">
                    Phone & WhatsApp
                  </h3>
                  <a
                    href={SHOP_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-medium text-[#113124] tabular-nums hover:text-[#1F533E]"
                  >
                    {SHOP_DETAILS.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7932]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-sans text-xs font-semibold tracking-wider text-[#113124] uppercase">
                    Shop Timings
                  </h3>
                  <dl className="mt-2 divide-y divide-[#17231D]/8">
                    {SHOP_DETAILS.timings.map((row) => (
                      <div
                        key={row.day}
                        className="flex flex-wrap justify-between gap-2 py-1.5"
                      >
                        <dt className="text-[#17231D]">{row.day}</dt>
                        <dd className="text-right tabular-nums text-[#4A554E]">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7932]" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-sans text-xs font-semibold tracking-wider text-[#113124] uppercase">
                    Delivery Charges
                  </h3>
                  <dl className="mt-2 divide-y divide-[#17231D]/8">
                    {SHOP_DETAILS.delivery.map((row) => (
                      <div
                        key={row.region}
                        className="flex items-center justify-between gap-2 py-1.5"
                      >
                        <dt className="text-[#17231D]">{row.region}</dt>
                        <dd
                          className={`font-medium tabular-nums ${
                            row.fee === 'Free Delivery'
                              ? 'text-[#1F533E]'
                              : 'text-[#17231D]'
                          }`}
                        >
                          {row.fee}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#17231D]/10 pt-6">
              <button
                type="button"
                onClick={() => onNavigate('agent')}
                className="cursor-pointer rounded-lg bg-[#113124] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F533E]"
              >
                Place Order via AI
              </button>
              <a
                href={SHOP_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg border border-[#17231D]/20 px-5 py-2.5 text-sm font-medium text-[#113124] transition-colors hover:bg-[#F2ECE0]"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
