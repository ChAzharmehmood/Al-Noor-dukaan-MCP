import { ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { BotanicalPlate } from './BotanicalVisuals';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ProductItem;
  onOrderViaAI: (prompt: string) => void;
}

export function ProductCard({ product, onOrderViaAI }: ProductCardProps) {
  const isLimited = product.stockStatus === 'Limited Stock';

  // Compute precise CSS transform to isolate and center an individual hammered
  // brass bowl from the 16:9 overhead studio photograph inside a 4:3 frame.
  const cropStyle = product.heroCrop
    ? (() => {
        const { xPercent, yPercent, scale } = product.heroCrop;
        // object-cover maps a 16:9 photo horizontally onto 12.5%..87.5% inside 4:3
        const xBox = ((xPercent - 12.5) / 75) * 100;
        const minTranslate = 100 - 100 * scale;
        const tx = Math.max(minTranslate, Math.min(0, 50 - xBox * scale));
        const ty = Math.max(minTranslate, Math.min(0, 50 - yPercent * scale));
        return {
          transformOrigin: '0 0',
          transform: `translate(${tx}%, ${ty}%) scale(${scale})`,
        };
      })()
    : undefined;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#17231D]/8 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-16px_rgba(17,49,36,0.22)]">
      {/* Visual container: uniform 4:3 framing across all 12 products */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE0]">
        {product.botanicalKey ? (
          <BotanicalPlate variant={product.botanicalKey} alt={product.alt} />
        ) : product.heroCrop && product.image ? (
          <div className="h-full w-full overflow-hidden transition-transform duration-500 ease-out group-hover:scale-105">
            <div style={cropStyle} className="h-full w-full">
              <SafeImage
                src={product.image}
                alt={product.alt}
                fallbackLabel={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(11,34,25,0.26)_100%)]"
            />
          </div>
        ) : (
          <SafeImage
            src={product.image || ''}
            alt={product.alt}
            fallbackLabel={product.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
      </div>

      {/* Text hierarchy: clean metadata without pill clutter */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#636E66]">
          <span className="truncate">{product.origin}</span>
          <span
            className={`shrink-0 font-medium ${
              isLimited ? 'text-[#9F7932]' : 'text-[#1F533E]'
            }`}
          >
            {product.stockStatus}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#113124]">
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4A554E]">
          {product.note}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#17231D]/8 pt-4">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-semibold tracking-tight text-[#113124] tabular-nums">
              Rs {product.price.toLocaleString('en-PK')}
            </span>
            <span className="text-xs text-[#636E66]">{product.unit}</span>
          </div>

          <button
            type="button"
            onClick={() => onOrderViaAI(product.promptHint)}
            className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#113124] transition-colors duration-200 hover:bg-[#F2ECE0] hover:text-[#1F533E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246]"
          >
            <span>Order via AI</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
