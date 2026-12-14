import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Search } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Navbar } from './components/Navbar';
import { OrderTracker } from './components/OrderTracker';
import { PatisserieVisual } from './components/PatisserieVisual';
import { ProductModal } from './components/ProductModal';
import {
  CATEGORIES,
  HERO_IMAGE,
  KITCHEN_METRICS,
  PRODUCTS,
  SAMPLE_ORDERS,
  TESTIMONIALS,
} from './data/bakeryData';
import { CartItem, CategoryId, Order, Product } from './types/bakery';

const STORAGE_CART_KEY = 'kaem_bakery_cart_v1';
const STORAGE_ORDERS_KEY = 'kaem_bakery_orders_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Order[];
        return parsed.length > 0 ? parsed : SAMPLE_ORDERS;
      }
      return SAMPLE_ORDERS;
    } catch {
      return SAMPLE_ORDERS;
    }
  });

  const [trackedOrderNumber, setTrackedOrderNumber] = useState<string>(
    () => orders[0]?.orderNumber ?? 'KM-2600',
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.englishName.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.cartItemId === newItem.cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === newItem.cartItemId
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item,
        );
      }
      return [...prev, newItem];
    });
    setToastMessage(`เพิ่ม “${newItem.productName}” ลงตะกร้าแล้ว`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) return;
    handleAddToCart({
      cartItemId: `${product.id}-${defaultVariant.id}--${product.supportsInscription ? 'c' : 'nc'}-`,
      productId: product.id,
      productName: product.name,
      image: product.image,
      illustration: product.illustration,
      variantId: defaultVariant.id,
      variantLabel: defaultVariant.label,
      unitPrice: defaultVariant.price,
      quantity: 1,
      includeCandles: product.supportsInscription ? true : undefined,
    });
  };

  const handleUpdateQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleOrderComplete = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setTrackedOrderNumber(newOrder.orderNumber);
    setCart([]);
  };

  const handleJumpToTracker = (orderNumber: string) => {
    setTrackedOrderNumber(orderNumber);
    const el = document.getElementById('track');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* 1. Storefront Hero */}
        <section id="hero" className="border-b border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-between py-2 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
                    <span>โฮมเมดเบเกอรี่</span>
                    <span aria-hidden="true">·</span>
                    <span>สุขุมวิท 49</span>
                    <span aria-hidden="true">·</span>
                    <span>อบสดใหม่ทุกเช้า</span>
                  </div>

                  <h1
                    className="font-display mt-4 font-semibold tracking-tight text-stone-900"
                    style={{
                      fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)',
                      lineHeight: 1.18,
                      textWrap: 'balance',
                    }}
                  >
                    เค้กและเบเกอรี่อบสดใหม่ เพื่อทุกช่วงเวลาพิเศษของคุณ
                  </h1>

                  <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-600">
                    แก้มเบเกอร์รี่คัดสรรเนยแท้จากฝรั่งเศส ครีมนมสดฮอกไกโด และผลไม้สดตามฤดูกาล
                    ปรุงด้วยสูตรหวานน้อย พร้อมบริการเขียนหน้าเค้กและจัดส่งควบคุมอุณหภูมิถึงบ้าน
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#menu"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-rose-900 px-6 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-rose-950"
                  >
                    <span>เลือกสั่งเค้กและขนม</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('whole-cakes');
                      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex h-11 cursor-pointer items-center px-3 text-sm font-medium whitespace-nowrap text-stone-700 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-900 hover:decoration-stone-900"
                  >
                    ดูเค้กปอนด์วันเกิด
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <PatisserieVisual
                  image={HERO_IMAGE}
                  alt="สตรอว์เบอร์รีครีมสดชอร์ตเค้กและครัวซองต์เนยสดฝรั่งเศสจากร้านแก้มเบเกอร์รี่"
                  className="aspect-[16/10] w-full rounded-xl border border-stone-200 lg:aspect-auto lg:h-full lg:min-h-[400px]"
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-stone-200 pt-8 lg:grid-cols-4">
              <div>
                <div className="text-sm font-semibold text-stone-900">อบสดใหม่วันละ 2 รอบ</div>
                <p className="mt-1 text-xs text-stone-500">ไม่มีขนมค้างคืน ส่งตรงจากเตาอบ</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-stone-900">เขียนหน้าเค้กและเทียนฟรี</div>
                <p className="mt-1 text-xs text-stone-500">ระบุข้อความอวยพรได้ในหน้าเลือกขนาด</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-stone-900">รถส่งควบคุมอุณหภูมิ</div>
                <p className="mt-1 text-xs text-stone-500">เค้กหน้าครีมสดไม่ละลายระหว่างทาง</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-stone-900">ส่งฟรีเมื่อครบ ฿1,200</div>
                <p className="mt-1 text-xs text-stone-500">หรือเลือกรับหน้าร้านที่สุขุมวิท 49</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Featured Collection & Catalog */}
        <section id="menu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium text-stone-500">เมนูประจำวันจากครัวแก้มเบเกอร์รี่</p>
              <h2 className="font-display mt-1.5 text-2xl font-semibold text-stone-900 sm:text-3xl">
                เลือกสั่งเค้กและเบเกอรี่
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาเค้ก ครัวซองต์ ยูซุ..."
                aria-label="ค้นหาเมนูขนม"
                className="h-10 w-full rounded-lg border border-stone-300 bg-white pr-3.5 pl-10 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-900 focus:outline-none"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="หมวดหมู่เบเกอรี่"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`h-9 shrink-0 cursor-pointer rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'bg-rose-900 text-white'
                      : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:text-stone-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-12 rounded-xl border border-stone-200 bg-white p-12 text-center">
              <p className="text-base font-semibold text-stone-900">
                ไม่พบเมนูที่ตรงกับคำค้นหา “{searchQuery}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 cursor-pointer rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                แสดงเมนูทั้งหมด
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const startingPrice = Math.min(...product.variants.map((v) => v.price));
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-rose-900"
                    >
                      <PatisserieVisual
                        image={product.image}
                        illustration={product.illustration}
                        alt={product.name}
                        className="aspect-[4/3] w-full border-b border-stone-100"
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                          <span>{product.categoryLabel}</span>
                          {product.highlightTag && (
                            <span className="font-medium text-rose-900">
                              {product.highlightTag}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="mt-2 block w-full cursor-pointer text-left"
                        >
                          <h3 className="text-base font-semibold text-stone-900 transition-colors group-hover:text-rose-900">
                            {product.name}
                          </h3>
                        </button>

                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
                          {product.tagline}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                        <div>
                          <span className="text-xs text-stone-500">เริ่มต้น</span>
                          <div className="tabular-nums text-base font-semibold text-stone-900">
                            ฿{startingPrice.toLocaleString()}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="h-10 cursor-pointer rounded-lg border border-stone-200 px-3 text-xs font-medium whitespace-nowrap text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50"
                          >
                            เลือกขนาด
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product)}
                            aria-label={`เพิ่ม ${product.name} ลงตะกร้า`}
                            className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg bg-rose-900 px-3.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-rose-950"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>ใส่ตะกร้า</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Story & Craftsmanship + Proof Adjacency */}
        <section id="story" className="border-t border-stone-200 bg-stone-100/70 py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-stone-500">ครัวเบเกอรี่โฮมเมด</p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-stone-900 sm:text-3xl">
                  ความพิถีพิถันในทุกขั้นตอน จากเตาอบบ้านแก้ม
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  ร้านแก้มเบเกอร์รี่เริ่มต้นจากความตั้งใจทำขนมให้คนในครอบครัวทานอย่างสบายใจ
                  เราจึงเลือกใช้เฉพาะเนยแท้จากแคว้นนอร์มังดี ไข่ไก่สดจากฟาร์มออร์แกนิก
                  และปรับลดปริมาณน้ำตาลลงจากสูตรมาตรฐาน เพื่อให้ได้รสชาติที่ละมุนและทานได้ทุกวัน
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-stone-200 pt-6 sm:grid-cols-3 lg:grid-cols-1">
                  {KITCHEN_METRICS.map((metric) => (
                    <div key={metric.label} className="flex items-baseline justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold text-stone-900">{metric.label}</div>
                        <p className="mt-0.5 text-xs text-stone-500">{metric.detail}</p>
                      </div>
                      <span className="tabular-nums shrink-0 font-display text-lg font-semibold text-rose-900">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center gap-6 lg:col-span-7">
                {TESTIMONIALS.map((item) => (
                  <figure
                    key={item.author}
                    className="rounded-xl border border-stone-200 bg-white p-6 sm:p-7"
                  >
                    <blockquote className="text-sm leading-relaxed text-stone-700 sm:text-base">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-stone-900">{item.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Order Tracker */}
        <OrderTracker
          orders={orders}
          activeOrderNumber={trackedOrderNumber}
          onSelectOrderNumber={setTrackedOrderNumber}
        />
      </main>

      <footer className="border-t border-stone-200 bg-stone-900 text-stone-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <div className="font-display text-xl font-semibold text-white">แก้มเบเกอร์รี่</div>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-400">
                ร้านเค้กและเบเกอรี่โฮมเมดอบสดใหม่ทุกวัน ย่านสุขุมวิท 49 กรุงเทพฯ
              </p>
            </div>

            <div className="text-sm">
              <div className="font-semibold text-white">เวลาเปิดทำการและที่ตั้ง</div>
              <p className="mt-2 text-stone-400">เปิดทุกวัน 08:00 – 19:30 น.</p>
              <p className="mt-1 text-stone-400">
                49/8 ซอยสุขุมวิท 49 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110
              </p>
            </div>

            <div className="text-sm">
              <div className="font-semibold text-white">ติดต่อสั่งเค้กจัดเลี้ยง</div>
              <p className="mt-2 tabular-nums text-stone-400">โทร. 02-114-8949</p>
              <p className="mt-1 text-stone-400">LINE Official: @kaembakery</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500">
            <span>© 2026 แก้มเบเกอร์รี่ (Kaem Bakery). สงวนลิขสิทธิ์.</span>
            <div className="flex items-center gap-6">
              <a href="#menu" className="hover:text-stone-300">
                เมนูขนม
              </a>
              <a href="#track" className="hover:text-stone-300">
                ติดตามคำสั่งซื้อ
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={handleOrderComplete}
        onTrackOrder={handleJumpToTracker}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-lg border border-stone-200 bg-stone-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-1 cursor-pointer font-semibold text-rose-200 underline underline-offset-2 hover:text-white"
          >
            ดูตะกร้า
          </button>
        </div>
      )}
    </div>
  );
}
