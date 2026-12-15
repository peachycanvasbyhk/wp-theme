import React, { useState } from 'react';
import { X, Check, ShieldCheck, Truck, CreditCard, Banknote, Building2, MessageCircle, ArrowRight } from 'lucide-react';
import { CartItem, Currency } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  currency: Currency;
  onOrderSuccess: (orderId: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  currency,
  onOrderSuccess,
}) => {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank' | 'card'>('cod');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    total: number;
  } | null>(null);

  const subtotal = items.reduce((sum, item) => {
    const unitPrice = currency === 'PKR' ? item.unitPricePKR : item.unitPriceUSD;
    return sum + unitPrice * item.quantity;
  }, 0);

  const shipping = subtotal >= (currency === 'PKR' ? 20000 : 100) ? 0 : (currency === 'PKR' ? 1200 : 15);
  const grandTotal = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !city) return;

    const generatedId = `PC-${Math.floor(1000 + Math.random() * 9000)}`;
    setCompletedOrder({
      orderId: generatedId,
      total: grandTotal,
    });
    onOrderSuccess(generatedId);
  };

  const handleSendWhatsAppConfirmation = () => {
    if (!completedOrder) return;
    const itemList = items
      .map((i) => `• ${i.title} (${i.sizeLabel}, ${i.frameName}) x${i.quantity}`)
      .join('\n');

    const msg = encodeURIComponent(
      `Hello Peachy Canvas by HK! I have just confirmed Order #${completedOrder.orderId}:\n\n${itemList}\n\n• Total: ${
        currency === 'PKR' ? `₨ ${completedOrder.total.toLocaleString()}` : `$${completedOrder.total} USD`
      }\n• Payment: ${paymentMethod.toUpperCase()}\n• Customer: ${name}\n• Phone: ${phone}\n• City: ${city}\n• Address: ${address}\n\nPlease confirm order queue!`
    );
    window.open(`https://wa.me/923000000000?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-3xl max-h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/50">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#E8A08A] font-bold">
              Checkout & Insured Transit
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              {completedOrder ? 'Order Confirmed' : 'Complete Your Order'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#3D2B22] hover:text-[#2B1A12] rounded-full hover:bg-[#F5E6D8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto">
          {completedOrder ? (
            <div className="text-center py-6 space-y-5 max-w-lg mx-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-xs">
                <Check className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#E8A08A] font-bold">
                  Order #{completedOrder.orderId} Confirmed
                </span>
                <h3 className="font-serif text-3xl font-normal text-[#2B1A12] mt-1">
                  Thank You, {name}!
                </h3>
                <p className="text-xs sm:text-sm text-[#3D2B22]/85 mt-2 leading-relaxed">
                  Your bespoke canvas has been scheduled in HK's studio queue. You will receive progress photos as your piece is hand-sculpted and gilded with 24K gold leaf.
                </p>
              </div>

              {/* Order Receipt Box */}
              <div className="bg-white p-5 rounded-2xl border border-[#D9B8A0] text-left space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-[#F5E6D8] pb-2">
                  <span className="text-[#A88874]">Order ID:</span>
                  <span className="font-mono font-bold text-[#2B1A12]">{completedOrder.orderId}</span>
                </div>
                <div className="flex justify-between border-b border-[#F5E6D8] pb-2">
                  <span className="text-[#A88874]">Delivery Address:</span>
                  <span className="font-medium text-[#2B1A12] text-right">{address}, {city}</span>
                </div>
                <div className="flex justify-between border-b border-[#F5E6D8] pb-2">
                  <span className="text-[#A88874]">Payment Selected:</span>
                  <span className="font-bold text-[#2B1A12] uppercase">{paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-semibold text-[#2B1A12]">
                  <span>Total Payable:</span>
                  <span className="font-serif font-bold tabular-nums">
                    {currency === 'PKR' ? `₨ ${completedOrder.total.toLocaleString()}` : `$${completedOrder.total} USD`}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={handleSendWhatsAppConfirmation}
                  className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Receipt to HK</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-3.5 bg-[#2B1A12] hover:bg-[#E8A08A] text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Return to Home
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* Customer Contact */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  1. Contact & Delivery Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +92 300 1234567"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                      Email Address (For receipt)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore / Karachi / Islamabad"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2B1A12] mb-1">
                    Complete Street Address (Home / Office / Penthouse) *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. House 42-B, Street 14, Phase 5 DHA"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-xl text-xs text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3 pt-2 border-t border-[#D9B8A0]/60">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2B1A12]">
                  2. Payment Method
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                        : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Banknote className="w-5 h-5 text-[#2B1A12]" />
                      {paymentMethod === 'cod' && <Check className="w-4 h-4 text-[#2B1A12]" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#2B1A12]">Cash on Delivery</div>
                      <div className="text-[11px] text-[#A88874] mt-0.5">Pay upon safe crated delivery</div>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('bank')}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                      paymentMethod === 'bank'
                        ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                        : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Building2 className="w-5 h-5 text-[#2B1A12]" />
                      {paymentMethod === 'bank' && <Check className="w-4 h-4 text-[#2B1A12]" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#2B1A12]">Bank Transfer</div>
                      <div className="text-[11px] text-[#A88874] mt-0.5">Meezan Bank / HBL Direct</div>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#2B1A12] bg-white ring-1 ring-[#2B1A12] shadow-xs'
                        : 'border-[#D9B8A0] bg-white/70 hover:border-[#2B1A12]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <CreditCard className="w-5 h-5 text-[#2B1A12]" />
                      {paymentMethod === 'card' && <Check className="w-4 h-4 text-[#2B1A12]" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#2B1A12]">Debit / Credit Card</div>
                      <div className="text-[11px] text-[#A88874] mt-0.5">Visa, Mastercard & UnionPay</div>
                    </div>
                  </div>
                </div>

                {paymentMethod === 'bank' && (
                  <div className="p-3 bg-white rounded-xl text-xs text-[#3D2B22] space-y-1 border border-[#C9A86A]">
                    <div className="font-bold text-[#2B1A12]">Official Atelier Account:</div>
                    <div>Bank: Meezan Bank Ltd (Islamic Banking)</div>
                    <div>Account Title: Peachy Canvas by HK</div>
                    <div>IBAN: PK64MEZN0099887766554433</div>
                    <div className="text-[11px] text-[#A88874]">Please share payment screenshot on WhatsApp after order submission.</div>
                  </div>
                )}
              </div>

              {/* Order Summary & Submit */}
              <div className="pt-4 border-t border-[#D9B8A0]/60 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#3D2B22]">
                  <span>Items Total ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="font-bold text-[#2B1A12] tabular-nums">
                    {currency === 'PKR' ? `₨ ${subtotal.toLocaleString()}` : `$${subtotal} USD`}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#3D2B22]">
                  <span>Insured Crated Delivery</span>
                  <span className="text-emerald-800 font-semibold">
                    {shipping === 0 ? 'Complimentary' : (currency === 'PKR' ? `₨ ${shipping.toLocaleString()}` : `$${shipping} USD`)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm font-semibold text-[#2B1A12] pt-2 border-t border-[#F5E6D8]">
                  <span>Total Payable:</span>
                  <span className="font-serif text-xl font-bold tabular-nums">
                    {currency === 'PKR' ? `₨ ${grandTotal.toLocaleString()}` : `$${grandTotal} USD`}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm Order · {currency === 'PKR' ? `₨ ${grandTotal.toLocaleString()}` : `$${grandTotal} USD`}</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
