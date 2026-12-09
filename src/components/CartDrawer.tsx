import {
  Check,
  ChevronDown,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getProductById, getSizeLabel } from '../data/products';
import type { Translations } from '../data/translations';
import type { CartItem, CustomerDetails, Language } from '../types/store';
import { buildCartOrderMessage, buildWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  lang: Language;
  t: Translations;
  customer: CustomerDetails;
  onChangeCustomer: (next: CustomerDetails) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onNotifyCopied: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  lang,
  t,
  customer,
  onChangeCustomer,
  onUpdateQty,
  onRemove,
  onClear,
  onNotifyCopied,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!open) {
      setDispatched(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const enrichedItems = items
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalCount = enrichedItems.reduce((sum, e) => sum + e.item.quantity, 0);
  const totalAmount = enrichedItems.reduce(
    (sum, e) => sum + e.product.price * e.item.quantity,
    0,
  );
  const totalSavings = enrichedItems.reduce((sum, e) => {
    if (e.product.mrp && e.product.mrp > e.product.price) {
      return sum + (e.product.mrp - e.product.price) * e.item.quantity;
    }
    return sum;
  }, 0);

  const whatsappMessage = buildCartOrderMessage(items, customer, lang);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      onNotifyCopied();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = whatsappMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onNotifyCopied();
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0909]/60 backdrop-blur-xs"
          />

          {/* Slide-out Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[440px] h-full bg-[#FAF7F2] border-l border-[#E6D5B8] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#E6D5B8] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <ShoppingBag className="w-5 h-5 text-[#6D1A1A] shrink-0" />
                <div className="min-w-0">
                  <h2
                    id="cart-drawer-title"
                    className="text-base sm:text-lg font-bold text-[#241614] leading-tight truncate"
                    style={{
                      fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                    }}
                  >
                    {t.cart.title}
                  </h2>
                  <p className="text-xs text-[#7A615B] tabular-nums">
                    {t.cart.itemCount(totalCount)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="w-9 h-9 rounded-full border border-[#E6D5B8] bg-[#FAF7F2] text-[#241614] hover:bg-[#6D1A1A] hover:text-white hover:border-[#6D1A1A] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Body */}
            {enrichedItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-white border border-[#E6D5B8] flex items-center justify-center text-[#C5A059] mb-4">
                  <ShoppingBag className="w-7 h-7 stroke-[1.6]" />
                </div>
                <h3
                  className="text-lg font-bold text-[#241614]"
                  style={{
                    fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                  }}
                >
                  {t.cart.emptyTitle}
                </h3>
                <p className="mt-2 text-sm text-[#66514C] max-w-xs leading-relaxed">
                  {t.cart.emptyText}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 px-6 py-2.5 rounded-lg bg-[#6D1A1A] hover:bg-[#521212] text-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer"
                >
                  {t.cart.browseCta}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
                  {/* Post-click WhatsApp confirmation notice */}
                  {dispatched && (
                    <div className="p-3.5 rounded-lg bg-[#ECF7F0] border border-[#167A41]/30 text-[#124D2B] text-xs leading-relaxed">
                      <p className="font-semibold text-[13px] mb-1">{t.cart.dispatchedTitle}</p>
                      <p>{t.cart.dispatchedBody}</p>
                      <button
                        type="button"
                        onClick={onClear}
                        className="mt-2 text-xs font-semibold text-[#6D1A1A] underline cursor-pointer"
                      >
                        {t.cart.clearBag}
                      </button>
                    </div>
                  )}

                  {/* Line Items */}
                  <ul className="divide-y divide-[#E6D5B8]/80">
                    {enrichedItems.map(({ item, product }) => {
                      const lineTotal = product.price * item.quantity;
                      return (
                        <li key={item.key} className="py-3.5 first:pt-0 flex gap-3.5">
                          <div
                            className={`w-[72px] h-24 rounded-lg overflow-hidden border border-[#E6D5B8] shrink-0 ${
                              product.imageFit === 'contain' ? 'bg-[#F6F1E7]' : 'bg-[#F3ECE0]'
                            }`}
                          >
                            <SafeImage
                              src={product.imageUrl}
                              alt={product.title[lang]}
                              fallbackTitle={product.title[lang]}
                              className={`w-full h-full ${
                                product.imageFit === 'contain'
                                  ? 'object-contain object-center p-0.5'
                                  : 'object-cover object-top'
                              }`}
                            />
                          </div>

                          <div className="flex-1 min-w-0 flex flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[13.5px] font-semibold text-[#241614] leading-snug line-clamp-2">
                                {product.title[lang]}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemove(item.key)}
                                aria-label={`${t.cart.removeAria}: ${product.title[lang]}`}
                                className="p-1 text-[#8F7B75] hover:text-[#6D1A1A] transition-colors cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <p className="text-xs text-[#7A615B] mt-1">
                              {product.isUnstitchedSet ||
                              item.sizeCode === 'Unstitched' ||
                              item.sizeCode === 'Semi-Stitched'
                                ? lang === 'hi'
                                  ? 'स्टिचिंग'
                                  : 'Option'
                                : t.cart.sizePrefix}
                              :{' '}
                              <span className="font-medium text-[#241614]">
                                {getSizeLabel(product, item.sizeCode, lang)}
                              </span>
                            </p>

                            <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
                              <div className="inline-flex items-center rounded-md border border-[#E6D5B8] bg-white">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, -1)}
                                  aria-label="Decrease quantity"
                                  className="w-8 h-8 inline-flex items-center justify-center text-[#6D1A1A] hover:bg-[#FAF7F2] cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-7 text-center text-xs font-bold tabular-nums text-[#241614]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.key, 1)}
                                  aria-label="Increase quantity"
                                  className="w-8 h-8 inline-flex items-center justify-center text-[#6D1A1A] hover:bg-[#FAF7F2] cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="text-right tabular-nums">
                                <span className="text-sm font-bold text-[#6D1A1A]">
                                  {formatINR(lineTotal)}
                                </span>
                                {item.quantity > 1 && (
                                  <span className="block text-[10.5px] text-[#8F7B75]">
                                    {formatINR(product.price)} × {item.quantity}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Customer Details Form */}
                  <div className="pt-4 border-t border-[#E6D5B8] space-y-3">
                    <h3 className="text-xs font-semibold tracking-wide text-[#6D1A1A]">
                      {t.cart.customerHeading}
                    </h3>

                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-medium text-[#4A3733] mb-1"
                      >
                        {t.cart.nameLabel}
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={customer.name}
                        onChange={(e) =>
                          onChangeCustomer({ ...customer, name: e.target.value })
                        }
                        placeholder={t.cart.namePlaceholder}
                        autoComplete="name"
                        className="w-full h-10 px-3 rounded-lg bg-white border border-[#E6D5B8] text-sm text-[#241614] placeholder:text-[#A38F89] focus:border-[#6D1A1A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-address"
                        className="block text-xs font-medium text-[#4A3733] mb-1"
                      >
                        {t.cart.addressLabel}
                      </label>
                      <textarea
                        id="customer-address"
                        rows={2}
                        value={customer.address}
                        onChange={(e) =>
                          onChangeCustomer({ ...customer, address: e.target.value })
                        }
                        placeholder={t.cart.addressPlaceholder}
                        autoComplete="street-address"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#E6D5B8] text-sm text-[#241614] placeholder:text-[#A38F89] focus:border-[#6D1A1A] focus:outline-none transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Collapsible WhatsApp Message Preview */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowPreview((v) => !v)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7A615B] hover:text-[#6D1A1A] cursor-pointer"
                    >
                      <span>{showPreview ? t.cart.hidePreview : t.cart.viewPreview}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          showPreview ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {showPreview && (
                      <pre className="mt-2 p-3 rounded-lg bg-white border border-[#E6D5B8] text-[11.5px] text-[#3A2925] whitespace-pre-wrap font-sans leading-relaxed">
                        {whatsappMessage}
                      </pre>
                    )}
                  </div>
                </div>

                {/* Sticky Checkout Footer */}
                <div className="px-5 py-4 bg-white border-t border-[#E6D5B8] shrink-0 space-y-3">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center justify-between text-[#66514C]">
                      <span>{t.cart.subtotal}</span>
                      <span className="tabular-nums">{formatINR(totalAmount + totalSavings)}</span>
                    </div>
                    {totalSavings > 0 && (
                      <div className="flex items-center justify-between text-[#167A41] text-xs font-medium">
                        <span>{t.cart.savings}</span>
                        <span className="tabular-nums">− {formatINR(totalSavings)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[#66514C] text-xs">
                      <span>{t.cart.delivery}</span>
                      <span>{t.cart.deliveryValue}</span>
                    </div>
                    <div className="pt-2 border-t border-[#E6D5B8]/80 flex items-center justify-between text-base font-bold text-[#241614]">
                      <span>{t.cart.total}</span>
                      <span className="text-lg text-[#6D1A1A] tabular-nums">
                        {formatINR(totalAmount)}
                      </span>
                    </div>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDispatched(true)}
                    className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-[#167A41] hover:bg-[#116234] text-white text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 shrink-0" />
                    <span>{t.cart.sendWhatsApp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#E6D5B8] bg-[#FAF7F2] hover:border-[#C5A059] text-[#4A3733] text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#167A41]" />
                        <span className="text-[#167A41] font-semibold">{t.cart.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.cart.copyMessage}</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-[#7A615B] leading-snug">
                    {t.cart.noPrepayNote}
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
