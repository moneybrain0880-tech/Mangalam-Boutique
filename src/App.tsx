/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { QuickViewModal } from './components/QuickViewModal';
import { ZariDivider } from './components/WhatsAppIcon';
import { getProductById, PRODUCTS } from './data/products';
import { TRANSLATIONS } from './data/translations';
import type { CartItem, CategoryKey, CustomerDetails, Language, Product } from './types/store';
import { formatINR } from './utils/whatsapp';

const CART_STORAGE_KEY = 'mangalam_boutique_cart_v1';
const CUSTOMER_STORAGE_KEY = 'mangalam_boutique_customer_v1';

const CATEGORY_ORDER: CategoryKey[] = [
  'all',
  'jewellery',
  'party',
  'printed',
  'sarees',
  'lehengas',
  'suits',
  'pashmina',
  'cotton',
];

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.key === 'string' &&
        typeof item.productId === 'string' &&
        typeof item.sizeCode === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        Boolean(getProductById(item.productId)),
    );
  } catch {
    return [];
  }
}

function loadSavedCustomer(): CustomerDetails {
  try {
    const raw = window.localStorage.getItem(CUSTOMER_STORAGE_KEY);
    if (!raw) return { name: '', address: '' };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      address: typeof parsed?.address === 'string' ? parsed.address : '',
    };
  } catch {
    return { name: '', address: '' };
  }
}

interface ToastState {
  message: string;
  showBagAction: boolean;
}

export default function App() {
  // Default language MUST be Hindi (हिन्दी) on initial load
  const [lang, setLang] = useState<Language>('hi');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [cart, setCart] = useState<CartItem[]>(loadSavedCart);
  const [customer, setCustomer] = useState<CustomerDetails>(loadSavedCustomer);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    sizeCode: string;
    imageIndex: number;
  }>({ product: null, sizeCode: '', imageIndex: 0 });
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[lang];

  // Keep <html lang> & page title synced with active language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'hi'
        ? 'मंगलम् बुटीक | नवीन शाहदरा, दिल्ली — WhatsApp ऑर्डर स्टोर'
        : 'Mangalam Boutique | Naveen Shahdara, Delhi — WhatsApp Ordering Store';
  }, [lang]);

  // Persist cart & delivery details locally
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage quota errors
    }
  }, [customer]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string, showBagAction = false) => {
    setToast({ message, showBagAction });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const categoryCounts = useMemo<Record<CategoryKey, number>>(
    () => ({
      all: PRODUCTS.length,
      jewellery: PRODUCTS.filter((p) => p.category === 'jewellery').length,
      party: PRODUCTS.filter((p) => p.category === 'party').length,
      printed: PRODUCTS.filter((p) => p.category === 'printed').length,
      sarees: PRODUCTS.filter((p) => p.category === 'sarees').length,
      lehengas: PRODUCTS.filter((p) => p.category === 'lehengas').length,
      suits: PRODUCTS.filter((p) => p.category === 'suits').length,
      pashmina: PRODUCTS.filter((p) => p.category === 'pashmina').length,
      cotton: PRODUCTS.filter((p) => p.category === 'cotton').length,
    }),
    [],
  );

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const { totalCount, totalAmount } = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        const product = getProductById(item.productId);
        if (!product) return acc;
        return {
          totalCount: acc.totalCount + item.quantity,
          totalAmount: acc.totalAmount + product.price * item.quantity,
        };
      },
      { totalCount: 0, totalAmount: 0 },
    );
  }, [cart]);

  const handleAddToBag = useCallback(
    (product: Product, sizeCode: string, quantity: number) => {
      const key = `${product.id}__${sizeCode}`;
      setCart((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key
              ? { ...entry, quantity: Math.min(20, entry.quantity + quantity) }
              : entry,
          );
        }
        return [...prev, { key, productId: product.id, sizeCode, quantity }];
      });
      showToast(TRANSLATIONS[lang].toast.added(product.title[lang]), true);
    },
    [lang, showToast],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: Math.min(20, entry.quantity + delta) }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const handleClearBag = useCallback(() => {
    setCart([]);
  }, []);

  const handleOpenQuickView = useCallback(
    (product: Product, sizeCode?: string, imageIndex = 0) => {
      setQuickViewState({
        product,
        sizeCode: sizeCode || product.defaultSizeCode,
        imageIndex,
      });
    },
    [],
  );

  const handleCloseQuickView = useCallback(() => {
    setQuickViewState({ product: null, sizeCode: '', imageIndex: 0 });
  }, []);

  const showMobileBagBar = totalCount > 0 && !cartOpen && !quickViewState.product;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#241614]">
      {/* Sticky Luxury Header */}
      <Header
        lang={lang}
        onChangeLang={setLang}
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        t={t}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Compact Luxury Deep Maroon & Antique Gold Hero */}
        <Hero lang={lang} t={t} onQuickView={(p) => handleOpenQuickView(p)} />

        {/* Product Catalogue Section */}
        <section
          id="catalogue"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-14 scroll-mt-16"
        >
          {/* Section Header + Category Filter Bar */}
          <div className="text-center max-w-2xl mx-auto">
            <ZariDivider className="mb-3" />
            <h2
              className="text-[24px] sm:text-[32px] font-bold text-[#6D1A1A] leading-tight text-balance"
              style={{
                fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
              }}
            >
              {t.catalogueHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#66514C] leading-relaxed">
              {t.catalogueSubheading}
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#E6D5B8] pb-4">
            <div
              role="tablist"
              aria-label={t.catalogueHeading}
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
            >
              {CATEGORY_ORDER.map((categoryKey) => {
                const isActive = activeCategory === categoryKey;
                return (
                  <button
                    key={categoryKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(categoryKey)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#6D1A1A] text-[#FAF7F2] border-[#6D1A1A] shadow-2xs'
                        : 'bg-white text-[#4A3733] border-[#E6D5B8] hover:border-[#C5A059] hover:text-[#6D1A1A]'
                    }`}
                  >
                    <span>{t.categories[categoryKey]}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-[#DFC58E]' : 'text-[#8F7B75]'
                      }`}
                    >
                      ({categoryCounts[categoryKey]})
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#7A615B] tabular-nums shrink-0 text-center sm:text-right">
              {t.showingCount(visibleProducts.length)}
            </p>
          </div>

          {/* Responsive Product Grid */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                t={t}
                onAddToBag={handleAddToBag}
                onQuickView={handleOpenQuickView}
                priority={index < 3}
              />
            ))}
          </div>
        </section>

        {/* Quiet Editorial Ordering Guide / Assurance Strip */}
        <section className="border-t border-[#E6D5B8] bg-[#F3ECE0]/60">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-11 sm:py-14">
            <div className="text-center mb-8 sm:mb-10">
              <h2
                className="text-xl sm:text-2xl font-bold text-[#6D1A1A] text-balance"
                style={{
                  fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                }}
              >
                {t.assurance.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#E6D5B8]">
              {t.assurance.items.map((step) => (
                <div key={step.number} className="md:px-8 first:md:pl-0 last:md:pr-0">
                  <span className="block text-sm font-bold text-[#8C6A2E] tabular-nums">
                    {step.number}
                  </span>
                  <h3
                    className="mt-1.5 text-[17px] font-bold text-[#241614]"
                    style={{
                      fontFamily: lang === 'hi' ? 'var(--font-display-hi)' : 'var(--font-display)',
                    }}
                  >
                    {step.heading}
                  </h3>
                  <p className="mt-2 text-sm text-[#66514C] leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Boutique Footer */}
      <Footer lang={lang} t={t} hasMobileBar={showMobileBagBar} />

      {/* Mobile Sticky Bottom Bag Summary Bar (only shown when bag has items) */}
      <AnimatePresence>
        {showMobileBagBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 p-2.5 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E6D5B8]"
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="w-full h-11 px-4 rounded-lg bg-[#6D1A1A] hover:bg-[#521212] text-[#FAF7F2] flex items-center justify-between text-sm font-semibold shadow-md cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 tabular-nums">
                <ShoppingBag className="w-4 h-4 text-[#DFC58E]" />
                <span>
                  {t.cart.itemCount(totalCount)} · {formatINR(totalAmount)}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#DFC58E] font-bold">
                <span>{t.cart.viewBagBar}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-intrusive Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className={`fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md px-4 py-3 rounded-xl bg-[#241614] text-[#FAF7F2] border border-[#C5A059]/45 shadow-xl flex items-center justify-between gap-3 text-xs sm:text-sm ${
              showMobileBagBar ? 'bottom-[70px] sm:bottom-6' : 'bottom-5 sm:bottom-6'
            }`}
          >
            <span className="truncate">{toast.message}</span>
            {toast.showBagAction && (
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  setCartOpen(true);
                }}
                className="text-[#DFC58E] font-bold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.toast.viewBag}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Image & Quick View Modal */}
      <QuickViewModal
        product={quickViewState.product}
        products={visibleProducts}
        initialSizeCode={quickViewState.sizeCode}
        initialImageIndex={quickViewState.imageIndex}
        lang={lang}
        t={t}
        onClose={handleCloseQuickView}
        onSelectProduct={(p) => handleOpenQuickView(p, undefined, 0)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-out Shopping Bag & WhatsApp Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        lang={lang}
        t={t}
        customer={customer}
        onChangeCustomer={setCustomer}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearBag}
        onNotifyCopied={() => showToast(t.toast.copied, false)}
      />
    </div>
  );
}
