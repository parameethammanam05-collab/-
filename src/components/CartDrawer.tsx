import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Trash2,
  Truck,
  Store,
  X,
} from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE } from '../data/bakeryData';
import { CartItem, DeliveryMethod, Order, PaymentMethod } from '../types/bakery';
import { PatisserieVisual } from './PatisserieVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onOrderComplete: (order: Order) => void;
  onTrackOrder: (orderNumber: string) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

const DELIVERY_SLOTS = [
  'วันนี้ · รอบบ่าย 14:00 – 17:00 น.',
  'พรุ่งนี้ · รอบเช้า 09:00 – 12:00 น.',
  'พรุ่งนี้ · รอบบ่าย 13:00 – 16:00 น.',
  'มะรืน · รอบเช้า 09:00 – 12:00 น.',
];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderComplete,
  onTrackOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery');
  const [deliverySlot, setDeliverySlot] = useState(DELIVERY_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('promptpay');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    deliveryMethod === 'pickup' || items.length === 0 || qualifiesFreeDelivery
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const amountRemainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = customerName.trim();
    const cleanPhone = customerPhone.replace(/[\s-]/g, '');
    const cleanAddress = customerAddress.trim();
    const cleanPostal = postalCode.trim();

    if (cleanName.length < 2) {
      setFormError('กรุณาระบุชื่อ-นามสกุลผู้รับให้ถูกต้อง');
      return;
    }
    if (!/^0\d{8,9}$/.test(cleanPhone)) {
      setFormError('กรุณาระบุเบอร์โทรศัพท์มือถือ 9–10 หลัก (ขึ้นต้นด้วย 0)');
      return;
    }
    if (deliveryMethod === 'delivery') {
      if (cleanAddress.length < 10) {
        setFormError('กรุณาระบุที่อยู่จัดส่งอย่างละเอียด');
        return;
      }
      if (!/^\d{5}$/.test(cleanPostal)) {
        setFormError('กรุณาระบุรหัสไปรษณีย์ 5 หลัก');
        return;
      }
    }

    const randomNum = Math.floor(2601 + Math.random() * 700);
    const now = new Date();
    const timeText = now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    const newOrder: Order = {
      orderNumber: `KM-${randomNum}`,
      createdAt: `วันนี้ · ${timeText} น.`,
      status: 'confirmed',
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      deliveryMethod,
      deliverySlot,
      paymentMethod,
      customer: {
        name: cleanName,
        phone: customerPhone.trim(),
        address: deliveryMethod === 'delivery' ? cleanAddress : undefined,
        postalCode: deliveryMethod === 'delivery' ? cleanPostal : undefined,
      },
    };

    setConfirmedOrder(newOrder);
    onOrderComplete(newOrder);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ตะกร้าสินค้าและการสั่งซื้อ"
      onClick={handleCloseDrawer}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col border-l border-stone-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                aria-label="กลับไปหน้าตะกร้าสินค้า"
                onClick={() => setStep('cart')}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-stone-900">
              {step === 'cart' && 'ตะกร้าสินค้าของคุณ'}
              {step === 'checkout' && 'รายละเอียดการจัดส่งและชำระเงิน'}
              {step === 'confirmed' && 'ยืนยันคำสั่งซื้อเรียบร้อย'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="ปิดตะกร้าสินค้า"
            onClick={handleCloseDrawer}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-stone-900">
                    ยังไม่มีขนมในตะกร้า
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-stone-500">
                    เลือกชมเค้กปอนด์ ครัวซองต์ และเบเกอรี่อบสดใหม่จากหน้าเมนูเพื่อเริ่มสั่งซื้อ
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 cursor-pointer rounded-lg bg-rose-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-950"
                  >
                    เลือกชมเมนูขนม
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-lg border border-stone-200 bg-stone-50 p-3.5 text-xs text-stone-700">
                    {qualifiesFreeDelivery ? (
                      <span className="font-medium text-emerald-800">
                        ยินดีด้วย! คำสั่งซื้อของคุณได้รับสิทธิ์จัดส่งควบคุมอุณหภูมิฟรี
                      </span>
                    ) : (
                      <span>
                        สั่งเพิ่มอีก{' '}
                        <strong className="tabular-nums font-semibold text-stone-900">
                          ฿{amountRemainingForFree.toLocaleString()}
                        </strong>{' '}
                        เพื่อรับสิทธิ์จัดส่งฟรี (เมื่อครบ ฿{FREE_DELIVERY_THRESHOLD.toLocaleString()})
                      </span>
                    )}
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                      <div
                        className="h-full bg-rose-900 transition-transform duration-300"
                        style={{
                          width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <ul className="divide-y divide-stone-200">
                    {items.map((item) => (
                      <li key={item.cartItemId} className="flex gap-4 py-4">
                        <PatisserieVisual
                          image={item.image}
                          illustration={item.illustration}
                          alt={item.productName}
                          className="h-20 w-24 shrink-0 rounded-md border border-stone-200"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold text-stone-900">
                                {item.productName}
                              </h3>
                              <button
                                type="button"
                                aria-label={`ลบ ${item.productName}`}
                                onClick={() => onRemoveItem(item.cartItemId)}
                                className="cursor-pointer p-1 text-stone-400 hover:text-rose-900"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-stone-500">{item.variantLabel}</p>
                            {item.inscription && (
                              <p className="mt-1 text-xs text-rose-900">
                                ข้อความหน้าเค้ก: “{item.inscription}”
                              </p>
                            )}
                            {item.includeCandles && (
                              <p className="mt-0.5 text-xs text-stone-500">
                                + เทียนวันเกิดและมีดตัดเค้ก
                              </p>
                            )}
                            {item.kitchenNote && (
                              <p className="mt-0.5 text-xs text-stone-500">
                                หมายเหตุ: {item.kitchenNote}
                              </p>
                            )}
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex h-8 items-center rounded-md border border-stone-200 bg-white">
                              <button
                                type="button"
                                aria-label="ลดจำนวน"
                                onClick={() => onUpdateQty(item.cartItemId, -1)}
                                className="inline-flex h-full w-8 cursor-pointer items-center justify-center text-stone-600 hover:bg-stone-100"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="tabular-nums min-w-7 text-center text-xs font-semibold text-stone-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="เพิ่มจำนวน"
                                onClick={() => onUpdateQty(item.cartItemId, 1)}
                                className="inline-flex h-full w-8 cursor-pointer items-center justify-center text-stone-600 hover:bg-stone-100"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-semibold text-stone-900">
                              ฿{(item.unitPrice * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-stone-900">วิธีการรับสินค้า</h3>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`flex cursor-pointer flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${
                      deliveryMethod === 'delivery'
                        ? 'border-rose-900 bg-rose-50/40'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Truck className="h-4 w-4 text-rose-900" />
                    <span className="mt-2 text-sm font-semibold text-stone-900">
                      จัดส่งด่วน
                    </span>
                    <span className="mt-0.5 text-xs text-stone-500">
                      {qualifiesFreeDelivery ? 'ฟรี (ครบ ฿1,200)' : `ค่าส่ง ฿${STANDARD_DELIVERY_FEE}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`flex cursor-pointer flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${
                      deliveryMethod === 'pickup'
                        ? 'border-rose-900 bg-rose-50/40'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <Store className="h-4 w-4 text-rose-900" />
                    <span className="mt-2 text-sm font-semibold text-stone-900">
                      รับที่ร้านเอง
                    </span>
                    <span className="mt-0.5 text-xs text-stone-500">สุขุมวิท 49 (ฟรี)</span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="delivery-slot"
                  className="block text-sm font-semibold text-stone-900"
                >
                  รอบวันและเวลาที่ต้องการรับสินค้า
                </label>
                <select
                  id="delivery-slot"
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-rose-900 focus:outline-none"
                >
                  {DELIVERY_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3.5 border-t border-stone-200 pt-5">
                <h3 className="text-sm font-semibold text-stone-900">ข้อมูลผู้สั่งและผู้รับ</h3>
                <div>
                  <label htmlFor="customer-name" className="block text-xs font-medium text-stone-700">
                    ชื่อ-นามสกุล *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="เช่น คุณกานดา สุขใจ"
                    className="mt-1 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-rose-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-medium text-stone-700">
                    เบอร์โทรศัพท์ติดต่อ *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="081-234-5678"
                    className="mt-1 w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 focus:border-rose-900 focus:outline-none"
                  />
                </div>

                {deliveryMethod === 'delivery' && (
                  <>
                    <div>
                      <label
                        htmlFor="customer-address"
                        className="block text-xs font-medium text-stone-700"
                      >
                        ที่อยู่จัดส่ง (บ้านเลขที่ อาคาร ซอย ถนน เขต) *
                      </label>
                      <textarea
                        id="customer-address"
                        rows={2}
                        required
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="เช่น 125/4 ซอยทองหล่อ 13 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ"
                        className="mt-1 w-full rounded-lg border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-rose-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer-postal"
                        className="block text-xs font-medium text-stone-700"
                      >
                        รหัสไปรษณีย์ *
                      </label>
                      <input
                        id="customer-postal"
                        type="text"
                        maxLength={5}
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="10110"
                        className="tabular-nums mt-1 w-36 rounded-lg border border-stone-300 px-3.5 py-2 text-sm text-stone-900 focus:border-rose-900 focus:outline-none"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-3 border-t border-stone-200 pt-5">
                <h3 className="text-sm font-semibold text-stone-900">ช่องทางการชำระเงิน</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('promptpay')}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                      paymentMethod === 'promptpay'
                        ? 'border-rose-900 bg-rose-50/40 text-stone-900'
                        : 'border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <QrCode className="h-4 w-4 shrink-0 text-rose-900" />
                    <span>PromptPay QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-rose-900 bg-rose-50/40 text-stone-900'
                        : 'border-stone-200 text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <span>เก็บเงินปลายทาง (COD)</span>
                  </button>
                </div>

                {paymentMethod === 'promptpay' ? (
                  <div className="flex items-center gap-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
                    <svg
                      viewBox="0 0 84 84"
                      className="h-20 w-20 shrink-0 rounded border border-stone-200 bg-white p-1.5"
                      aria-label="คิวอาร์โค้ด PromptPay"
                    >
                      <rect x="4" y="4" width="22" height="22" fill="none" stroke="#1C1917" strokeWidth="4" />
                      <rect x="10" y="10" width="10" height="10" fill="#1C1917" />
                      <rect x="58" y="4" width="22" height="22" fill="none" stroke="#1C1917" strokeWidth="4" />
                      <rect x="64" y="10" width="10" height="10" fill="#1C1917" />
                      <rect x="4" y="58" width="22" height="22" fill="none" stroke="#1C1917" strokeWidth="4" />
                      <rect x="10" y="64" width="10" height="10" fill="#1C1917" />
                      <rect x="34" y="8" width="6" height="6" fill="#1C1917" />
                      <rect x="44" y="14" width="6" height="6" fill="#1C1917" />
                      <rect x="34" y="34" width="16" height="16" fill="#881337" />
                      <rect x="12" y="38" width="12" height="6" fill="#1C1917" />
                      <rect x="56" y="38" width="16" height="6" fill="#1C1917" />
                      <rect x="36" y="60" width="10" height="10" fill="#1C1917" />
                      <rect x="54" y="56" width="8" height="16" fill="#1C1917" />
                      <rect x="68" y="62" width="10" height="10" fill="#1C1917" />
                    </svg>
                    <div className="text-xs leading-relaxed text-stone-600">
                      <p className="font-semibold text-stone-900">บจก. แก้มเบเกอร์รี่ สตูดิโอ</p>
                      <p className="mt-0.5">
                        ยอดชำระสุทธิ:{' '}
                        <span className="tabular-nums font-semibold text-rose-900">
                          ฿{total.toLocaleString()}
                        </span>
                      </p>
                      <p className="mt-1 text-stone-500">
                        สแกนจ่ายผ่านแอปธนาคารแล้วกดปุ่มยืนยันคำสั่งซื้อด้านล่างได้ทันที
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="rounded-lg border border-stone-200 bg-stone-50 p-3.5 text-xs leading-relaxed text-stone-600">
                    ชำระเงินสดหรือสแกนจ่ายกับพนักงานจัดส่งเมื่อได้รับขนม ยอดรวมทั้งหมด{' '}
                    <span className="tabular-nums font-semibold text-stone-900">
                      ฿{total.toLocaleString()}
                    </span>{' '}
                    กรุณาตรวจสอบเบอร์โทรศัพท์ให้สามารถติดต่อได้ในวันจัดส่ง
                  </p>
                )}
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
                >
                  {formError}
                </div>
              )}
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="space-y-6 py-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-mono text-xs font-medium text-emerald-800">
                      Order #{confirmedOrder.orderNumber}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-semibold text-stone-900">
                      ยืนยันคำสั่งซื้อ #{confirmedOrder.orderNumber} — กำลังเตรียมอบและจัดแต่ง
                    </h3>
                    <p className="mt-1 text-xs text-stone-600">
                      บันทึกรายการเรียบร้อยเมื่อ {confirmedOrder.createdAt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">ผู้รับ</span>
                  <span className="font-medium text-stone-900">{confirmedOrder.customer.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">รอบรับสินค้า</span>
                  <span className="font-medium text-stone-900">{confirmedOrder.deliverySlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">ช่องทางชำระเงิน</span>
                  <span className="font-medium text-stone-900">
                    {confirmedOrder.paymentMethod === 'promptpay'
                      ? 'PromptPay QR'
                      : 'เก็บเงินปลายทาง (COD)'}
                  </span>
                </div>
                <div className="border-t border-stone-200 pt-3">
                  <p className="mb-2 text-xs font-semibold text-stone-700">รายการขนมที่สั่ง</p>
                  <ul className="space-y-2">
                    {confirmedOrder.items.map((item) => (
                      <li key={item.cartItemId} className="flex justify-between text-xs">
                        <span className="text-stone-700">
                          {item.productName} ({item.variantLabel}) × {item.quantity}
                        </span>
                        <span className="tabular-nums font-medium text-stone-900">
                          ฿{(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-3 font-semibold text-stone-900">
                  <span>ยอดรวมสุทธิ</span>
                  <span className="tabular-nums text-base">
                    ฿{confirmedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onTrackOrder(confirmedOrder.orderNumber);
                  handleCloseDrawer();
                }}
                className="w-full cursor-pointer rounded-lg bg-rose-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-950"
              >
                ติดตามสถานะคำสั่งซื้อ #{confirmedOrder.orderNumber}
              </button>
            </div>
          )}
        </div>

        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-stone-200 bg-stone-50 px-6 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>ค่าสินค้า</span>
                <span className="tabular-nums">฿{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>ค่าจัดส่ง</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'ฟรี' : `฿${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 text-base font-semibold text-stone-900">
                <span>ยอดรวมทั้งสิ้น</span>
                <span className="tabular-nums">฿{total.toLocaleString()}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full cursor-pointer rounded-lg bg-rose-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-950"
              >
                ดำเนินการสั่งซื้อ
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="mt-4 w-full cursor-pointer rounded-lg bg-rose-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-950"
              >
                ยืนยันคำสั่งซื้อ · ฿{total.toLocaleString()}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
