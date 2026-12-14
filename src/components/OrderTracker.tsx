import { FormEvent, useEffect, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { Order, OrderStatus } from '../types/bakery';

interface OrderTrackerProps {
  orders: Order[];
  activeOrderNumber: string;
  onSelectOrderNumber: (orderNumber: string) => void;
}

const STEPS: { key: OrderStatus; title: string; subtitle: string }[] = [
  {
    key: 'confirmed',
    title: 'รับคำสั่งซื้อแล้ว',
    subtitle: 'ส่งรายการเข้าสู่ครัวเบเกอรี่เรียบร้อย',
  },
  {
    key: 'baking',
    title: 'กำลังอบและแต่งหน้าเค้ก',
    subtitle: 'เชฟกำลังอบสดใหม่และเขียนหน้าเค้กตามสั่ง',
  },
  {
    key: 'ready',
    title: 'พร้อมจัดส่ง / รับหน้าร้าน',
    subtitle: 'บรรจุกล่องควบคุมอุณหภูมิพร้อมส่งถึงมือคุณ',
  },
  {
    key: 'completed',
    title: 'ส่งมอบเรียบร้อย',
    subtitle: 'ขอบคุณที่ไว้วางใจร้านแก้มเบเกอร์รี่',
  },
];

export function OrderTracker({
  orders,
  activeOrderNumber,
  onSelectOrderNumber,
}: OrderTrackerProps) {
  const [query, setQuery] = useState(activeOrderNumber);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setQuery(activeOrderNumber);
    const match = orders.find(
      (o) => o.orderNumber.toUpperCase() === activeOrderNumber.trim().toUpperCase(),
    );
    if (match) {
      setSearchedOrder(match);
      setNotFound(false);
    }
  }, [activeOrderNumber, orders]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const normalized = query.trim().toUpperCase().replace('#', '');
    if (!normalized) return;
    const match = orders.find((o) => o.orderNumber.toUpperCase() === normalized);
    if (match) {
      setSearchedOrder(match);
      setNotFound(false);
      onSelectOrderNumber(match.orderNumber);
    } else {
      setSearchedOrder(null);
      setNotFound(true);
    }
  };

  const activeStepIdx = searchedOrder
    ? STEPS.findIndex((s) => s.key === searchedOrder.status)
    : -1;

  return (
    <section id="track" className="border-t border-stone-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-stone-500">
              ตรวจสอบสถานะสดจากครัว
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-stone-900 sm:text-3xl">
              ติดตามคำสั่งซื้อของคุณ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              กรอกหมายเลขคำสั่งซื้อ (เช่น{' '}
              <span className="font-mono font-medium text-stone-900">KM-2600</span>)
              เพื่อดูขั้นตอนการอบและการจัดส่งแบบเรียลไทม์
            </p>

            <form onSubmit={handleSearch} className="mt-6 flex gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="กรอกเลขคำสั่งซื้อ เช่น KM-2600"
                  aria-label="หมายเลขคำสั่งซื้อ"
                  className="font-mono h-11 w-full rounded-lg border border-stone-300 bg-white pr-3.5 pl-10 text-sm text-stone-900 uppercase placeholder:normal-case focus:border-rose-900 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-11 shrink-0 cursor-pointer rounded-lg bg-stone-900 px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-stone-800"
              >
                ค้นหา
              </button>
            </form>

            {orders.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-medium text-stone-500">คำสั่งซื้อล่าสุดในเครื่องนี้</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {orders.slice(0, 4).map((o) => (
                    <button
                      key={o.orderNumber}
                      type="button"
                      onClick={() => {
                        setQuery(o.orderNumber);
                        onSelectOrderNumber(o.orderNumber);
                      }}
                      className={`font-mono cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        searchedOrder?.orderNumber === o.orderNumber
                          ? 'border-rose-900 bg-rose-900 text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      #{o.orderNumber}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {notFound && (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-8 text-center">
                <p className="text-base font-semibold text-stone-900">
                  ไม่พบหมายเลขคำสั่งซื้อ “{query}”
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  กรุณาตรวจสอบรหัสคำสั่งซื้ออีกครั้ง หรือทดลองค้นหาด้วยรหัสตัวอย่าง KM-2600
                </p>
              </div>
            )}

            {searchedOrder && !notFound && (
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono font-medium text-stone-900">
                        #{searchedOrder.orderNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>สั่งซื้อเมื่อ {searchedOrder.createdAt}</span>
                    </div>
                    <h3 className="font-display mt-1 text-xl font-semibold text-stone-900">
                      {STEPS[activeStepIdx]?.title ?? 'รับคำสั่งซื้อแล้ว'}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-500">ยอดชำระรวม</span>
                    <div className="tabular-nums text-lg font-semibold text-stone-900">
                      ฿{searchedOrder.total.toLocaleString()}
                    </div>
                  </div>
                </div>

                <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
                  {STEPS.map((step, idx) => {
                    const isDone = idx <= activeStepIdx;
                    return (
                      <li key={step.key} className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                              isDone
                                ? 'bg-rose-900 text-white'
                                : 'border border-stone-300 bg-white text-stone-400'
                            }`}
                          >
                            {isDone ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              isDone ? 'text-stone-900' : 'text-stone-400'
                            }`}
                          >
                            {step.title}
                          </span>
                        </div>
                        <p className="pl-8 text-xs leading-relaxed text-stone-500">
                          {step.subtitle}
                        </p>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-6 border-t border-stone-200 pt-5 text-xs text-stone-600">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>
                      <strong className="text-stone-900">ผู้รับ:</strong>{' '}
                      {searchedOrder.customer.name} ({searchedOrder.customer.phone})
                    </span>
                    <span>
                      <strong className="text-stone-900">รอบจัดส่ง:</strong>{' '}
                      {searchedOrder.deliverySlot}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {searchedOrder.items.map((item) => (
                      <li key={item.cartItemId} className="flex justify-between">
                        <span>
                          {item.productName} ({item.variantLabel}) × {item.quantity}
                          {item.inscription ? ` — ข้อความ “${item.inscription}”` : ''}
                        </span>
                        <span className="tabular-nums font-medium text-stone-900">
                          ฿{(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
