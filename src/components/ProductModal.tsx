import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem, Product } from '../types/bakery';
import { PatisserieVisual } from './PatisserieVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [inscription, setInscription] = useState('');
  const [includeCandles, setIncludeCandles] = useState(true);
  const [kitchenNote, setKitchenNote] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setInscription('');
      setIncludeCandles(product.supportsInscription);
      setKitchenNote('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const lineTotal = activeVariant.price * quantity;

  const handleConfirmAdd = () => {
    const cleanInscription = product.supportsInscription ? inscription.trim() : '';
    const cleanNote = kitchenNote.trim();
    onAddToCart({
      cartItemId: `${product.id}-${activeVariant.id}-${cleanInscription}-${includeCandles ? 'c' : 'nc'}-${cleanNote}`,
      productId: product.id,
      productName: product.name,
      image: product.image,
      illustration: product.illustration,
      variantId: activeVariant.id,
      variantLabel: activeVariant.label,
      unitPrice: activeVariant.price,
      quantity,
      inscription: cleanInscription || undefined,
      includeCandles: product.supportsInscription ? includeCandles : undefined,
      kitchenNote: cleanNote || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-stone-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างรายละเอียดสินค้า"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-stone-200 bg-white/95 text-stone-700 transition-colors hover:bg-stone-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-stone-50 p-6 lg:col-span-6 lg:p-8">
            <PatisserieVisual
              image={product.image}
              illustration={product.illustration}
              alt={product.name}
              className="aspect-[4/3] w-full rounded-lg border border-stone-200"
            />

            <div className="mt-6 space-y-4 border-t border-stone-200 pt-5 text-sm">
              <div>
                <h4 className="font-semibold text-stone-900">ส่วนผสมหลัก</h4>
                <p className="mt-1 leading-relaxed text-stone-600">
                  {product.ingredients.join(' · ')}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-stone-900">ข้อมูลผู้แพ้อาหาร</h4>
                <p className="mt-1 text-stone-600">{product.allergens}</p>
              </div>
              <p className="text-xs text-stone-500">{product.leadTimeNote}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:p-8">
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.englishName}</span>
                </div>
                <h3
                  id="modal-product-title"
                  className="font-display mt-2 text-2xl font-semibold text-stone-900"
                >
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {product.description}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-stone-900">
                  เลือกขนาด / รูปแบบ
                </label>
                <div className="mt-2.5 space-y-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors duration-150 ${
                          isSelected
                            ? 'border-rose-900 bg-rose-50/40 text-stone-900'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-medium">{variant.label}</div>
                          <div className="text-xs text-stone-500">เหมาะสำหรับ {variant.servings}</div>
                        </div>
                        <span className="tabular-nums text-sm font-semibold text-stone-900">
                          ฿{variant.price.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {product.supportsInscription && (
                <div className="space-y-3 border-t border-stone-200 pt-5">
                  <div>
                    <label
                      htmlFor="cake-inscription"
                      className="block text-sm font-semibold text-stone-900"
                    >
                      ข้อความเขียนหน้าเค้ก (บริการฟรี)
                    </label>
                    <input
                      id="cake-inscription"
                      type="text"
                      maxLength={45}
                      value={inscription}
                      onChange={(e) => setInscription(e.target.value)}
                      placeholder="เช่น Happy Birthday น้องฟ้า"
                      className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-900 focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone-700">
                    <input
                      type="checkbox"
                      checked={includeCandles}
                      onChange={(e) => setIncludeCandles(e.target.checked)}
                      className="h-4 w-4 rounded border-stone-300 accent-rose-900"
                    />
                    <span>รับเทียนวันเกิดและมีดตัดเค้ก (ฟรี)</span>
                  </label>
                </div>
              )}

              <div>
                <label
                  htmlFor="kitchen-note"
                  className="block text-sm font-semibold text-stone-900"
                >
                  หมายเหตุถึงเชฟ (ถ้ามี)
                </label>
                <input
                  id="kitchen-note"
                  type="text"
                  maxLength={80}
                  value={kitchenNote}
                  onChange={(e) => setKitchenNote(e.target.value)}
                  placeholder="เช่น ขอซอสแยกถ้วย / ไม่รับถั่ว"
                  className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-rose-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-stone-200 pt-5">
              <div className="inline-flex h-11 items-center rounded-lg border border-stone-300 bg-white">
                <button
                  type="button"
                  aria-label="ลดจำนวน"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-full w-10 cursor-pointer items-center justify-center text-stone-700 hover:bg-stone-100"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums min-w-8 text-center text-sm font-semibold text-stone-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="เพิ่มจำนวน"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="inline-flex h-full w-10 cursor-pointer items-center justify-center text-stone-700 hover:bg-stone-100"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-rose-900 px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-rose-950"
              >
                <span>เพิ่มลงตะกร้า</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">฿{lineTotal.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
