import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, Truck, Package, Sparkles } from 'lucide-react';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderId?: string;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  initialOrderId = 'PC-8942',
}) => {
  if (!isOpen) return null;

  const [orderQuery, setOrderQuery] = useState(initialOrderId);
  const [searchedId, setSearchedId] = useState(initialOrderId);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderQuery.trim()) {
      setSearchedId(orderQuery.trim().toUpperCase());
    }
  };

  const stages = [
    {
      title: 'Canvas Preparation & Carpentry',
      desc: '380 GSM Belgian linen hand-stretched onto kiln-dried pine bars.',
      status: 'completed',
      date: 'Day 1',
    },
    {
      title: 'Master 3D Impasto Sculpting',
      desc: 'Heavy body plaster and palette knife strokes applied by HK.',
      status: 'completed',
      date: 'Day 2–3',
    },
    {
      title: '24K Gold Leaf Gilding',
      desc: 'Authentic gold foil flakes delicately gilded and burnished.',
      status: 'completed',
      date: 'Day 4',
    },
    {
      title: 'Archival Sealing & Studio Inspection',
      desc: 'Double-coated with UV-resistant museum varnish and dried.',
      status: 'active',
      date: 'Today',
    },
    {
      title: 'Reinforced Crated Courier Dispatch',
      desc: 'Packed in custom wood crate with courier tracking number.',
      status: 'pending',
      date: 'Est. Tomorrow',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#F2EDE7] w-full max-w-xl max-h-[94vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-[#C9A86A]/40">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#D9B8A0] flex items-center justify-between bg-white shrink-0">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-[#E8A08A] font-semibold">
              Atelier Real-Time Status
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#2B1A12]">
              Track Your Artwork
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
        <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-6">
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              placeholder="Enter Order ID (e.g. PC-8942)"
              className="flex-1 px-3.5 py-2.5 bg-white border border-[#D9B8A0] rounded-lg text-xs font-mono text-[#2B1A12] focus:outline-none focus:ring-1 focus:ring-[#2B1A12]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#E8A08A] hover:bg-[#F2B59A] text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
            >
              Search
            </button>
          </form>

          {/* Quick Demo Pill Chips */}
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span>Sample Orders:</span>
            <button
              onClick={() => {
                setOrderQuery('PC-8942');
                setSearchedId('PC-8942');
              }}
              className="underline hover:text-stone-900 cursor-pointer"
            >
              PC-8942
            </button>
            <span>·</span>
            <button
              onClick={() => {
                setOrderQuery('PC-3109');
                setSearchedId('PC-3109');
              }}
              className="underline hover:text-stone-900 cursor-pointer"
            >
              PC-3109
            </button>
          </div>

          {/* Active Order Summary */}
          <div className="bg-white p-4 rounded-xl border border-[#D9B8A0] space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-[#2B1A12]">
                Order #{searchedId}
              </span>
              <span className="text-[11px] bg-[#F5E6D8] text-[#2B1A12] border border-[#C9A86A] px-2.5 py-0.5 rounded font-semibold">
                In Final Studio Varnish
              </span>
            </div>
            <p className="text-xs text-[#3D2B22]/75">
              Handcrafted in HK Atelier Karachi · Insured Crated Courier
            </p>
          </div>

          {/* Milestone Pipeline */}
          <div className="space-y-4 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#D9B8A0]">
            {stages.map((stage, idx) => {
              const isCompleted = stage.status === 'completed';
              const isActive = stage.status === 'active';

              return (
                <div key={idx} className="relative">
                  {/* Indicator Dot */}
                  <div
                    className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isActive
                        ? 'bg-[#E8A08A] text-white animate-pulse'
                        : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className={`text-xs font-bold ${isActive ? 'text-stone-900' : isCompleted ? 'text-stone-800' : 'text-stone-400'}`}>
                        {stage.title}
                      </h4>
                      <span className="text-[10px] text-stone-400 tabular-nums">{stage.date}</span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};
