import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { href: '#hero', label: 'หน้าแรก' },
  { href: '#menu', label: 'เมนูเค้กและขนม' },
  { href: '#story', label: 'เรื่องราวของเรา' },
  { href: '#track', label: 'ติดตามคำสั่งซื้อ' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="font-display shrink-0 text-xl font-semibold tracking-tight whitespace-nowrap text-stone-900"
        >
          แก้มเบเกอร์รี่
        </a>

        <nav
          aria-label="เมนูหลัก"
          className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-rose-900 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors duration-150 hover:bg-rose-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-900"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>ตะกร้าสินค้า</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="เมนูนำทางมือถือ"
          className="border-t border-stone-200 bg-stone-50 px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 hover:text-stone-900"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
