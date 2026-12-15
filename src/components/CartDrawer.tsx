import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, ShieldCheck, MessageCircle } from 'lucide-react';
import { CartItem, Currency } from '../types';
import { resolveAssetUrl } from '../utils/assets';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const freeDeliveryThreshold = currency === 'PKR' ? 20000 : 100;
  const subtotal = items.reduce((sum, item) => {
    const unitPrice = currency === 'PKR' ? item.unitPricePKR : item.unitPriceUSD;
    return sum + unitPrice * item.quantity;
  }, 0);

  const amountNeeded = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  const handleWhatsAppQuickCart = () => {
    const list = items
      .map(
        (i) =>
          `• ${i.title} (${i.sizeLabel}, ${i.frameName}) x${i.quantity} = ${
            currency === 'PKR' ? `₨ ${(i.unitPricePKR * i.quantity).toLocaleString()}` : `$${i.unitPriceUSD * i.quantity}`
          }`
      )
      .join('\n');

    const msg = encodeURIComponent(
      `Hello Peachy Canvas by HK! I would like to place an order for my shopping bag:\n\n${list}\n\n• Subtotal: ${
        currency === 'PKR' ? `₨ ${subtotal.toLocaleString()}` : `$${subtotal} USD`
      }\n\nPlease share delivery confirmation & bank/COD options.`
    );
    window.open(`https://wa.me/923000000000?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/70 backdrop-blur-xs transition-opacity cursor-pointer"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F2EDE7] shadow-2xl flex flex-col border-l border-[#D9B8A0]">
          
          {/* Header */}
          <div className="p-5 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#2B1A12]" />
              <h2 className="font-serif text-xl font-normal text-[#2B1A12]">
                Your Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress */}
          <div className="bg-[#F5E6D8] px-5 py-3 border-b border-[#D9B8A0] text-xs">
            {amountNeeded > 0 ? (
              <p className="text-[#3D2B22]">
                Add <span className="font-bold text-[#2B1A12]">
                  {currency === 'PKR' ? `₨ ${amountNeeded.toLocaleString()}` : `$${amountNeeded} USD`}
                </span> more to unlock <span className="font-bold text-[#E8A08A]">Free Insured Courier</span>!
              </p>
            ) : (
              <p className="text-emerald-800 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>You've unlocked Complimentary Insured Delivery!</span>
              </p>
            )}
            <div className="w-full bg-[#D9B8A0]/50 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-[#E8A08A] h-full rounded-full transition-all duration-300"
                style={{ width: `${deliveryProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#D9B8A0] mx-auto" />
                <h3 className="font-serif text-lg text-[#2B1A12]">Your bag is empty</h3>
                <p className="text-xs text-[#3D2B22]/70 max-w-xs mx-auto">
                  Discover our textured canvas collections and bespoke Islamic calligraphy to enrich your sanctuary.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-5 py-2.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-sm"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              items.map((item) => {
                const unitPrice = currency === 'PKR' ? item.unitPricePKR : item.unitPriceUSD;
                const itemTotal = unitPrice * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 bg-white rounded-xl border border-[#D9B8A0] shadow-2xs"
                  >
                    <img
                      src={resolveAssetUrl(item.image)}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-lg shrink-0 border border-[#D9B8A0]"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-sm font-bold text-[#2B1A12] leading-tight">
                            {item.title}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-[#A88874] hover:text-rose-600 cursor-pointer p-0.5"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-[11px] text-[#A88874] space-y-0.5">
                          <div>Size: <span className="font-medium text-[#2B1A12]">{item.sizeLabel} ({item.dimensions})</span></div>
                          <div>Frame: <span className="font-medium text-[#2B1A12]">{item.frameName}</span></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity Stepper */}
                        <div className="flex items-center border border-[#D9B8A0] rounded-md bg-[#FAF8F5]">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="px-2 py-0.5 text-xs text-[#2B1A12] hover:bg-[#F5E6D8] cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2 text-xs font-bold tabular-nums text-[#2B1A12]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="px-2 py-0.5 text-xs text-[#2B1A12] hover:bg-[#F5E6D8] cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        {/* Price */}
                        <div className="font-serif font-bold text-sm text-[#2B1A12] tabular-nums">
                          {currency === 'PKR' ? `₨ ${itemTotal.toLocaleString()}` : `$${itemTotal} USD`}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#D9B8A0] bg-white space-y-3 shrink-0">
              <div className="space-y-1.5 text-xs text-[#3D2B22]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#2B1A12] tabular-nums font-serif text-sm">
                    {currency === 'PKR' ? `₨ ${subtotal.toLocaleString()}` : `$${subtotal} USD`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Crate Packing</span>
                  <span className="text-emerald-800 font-semibold">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="text-[#2B1A12] font-semibold">
                    {subtotal >= freeDeliveryThreshold ? 'Free Worldwide/Nationwide' : (currency === 'PKR' ? '₨ 1,200' : '$15 USD')}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#F5E6D8] flex items-center justify-between">
                <span className="text-sm font-bold text-[#2B1A12]">Total</span>
                <span className="font-serif text-xl font-bold text-[#2B1A12] tabular-nums">
                  {currency === 'PKR' ? `₨ ${subtotal.toLocaleString()}` : `$${subtotal} USD`}
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppQuickCart}
                className="w-full py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/40 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Fast Order via WhatsApp</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
