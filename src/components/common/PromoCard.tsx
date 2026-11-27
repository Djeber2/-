import React, { useState } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import { getAdminSettings } from '../../services/storageService';

export const PromoCard: React.FC = () => {
  const settings = getAdminSettings();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(settings.promoCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="glass-panel relative overflow-hidden rounded-2xl p-5 md:p-6">
      <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#530a77]/10 blur-2xl" />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="text-xs font-bold text-[#530a77]">
            معلومات ترويجية مرجعية
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-[#5A4269]">PROMO CODE:</span>
            <span className="font-mono-tabular rounded-xl border border-[#530a77]/20 bg-white/85 px-4 py-1.5 text-xl font-extrabold tracking-widest text-[#530a77]">
              {settings.promoCode}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/75 px-4 py-2 text-xs font-bold text-[#3D0A57] transition hover:border-[#530a77]/40 hover:bg-white"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#530a77]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'تم النسخ' : 'نسخ الكود'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-[#530a77]/12 pt-4 sm:grid-cols-2 lg:border-t-0 lg:pt-0">
          <div className="space-y-1">
            <div className="text-xs text-[#6D577A]">الحد الأدنى (مصر)</div>
            <div className="font-mono-tabular text-lg font-extrabold text-[#2B063E]">
              {settings.minRefEgp} جنيه (EGP)
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-xs text-[#6D577A]">الجزائر · تونس · المغرب</div>
            <div className="text-lg font-extrabold text-[#530a77]">
              ما يعادل <span className="font-mono-tabular">6 دولار (6 USD)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 border-t border-[#530a77]/12 pt-3 text-xs text-[#6D577A]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#530a77]" />
        <span>
          الحد الأدنى الموصى به هو 300 جنيه مصري أو ما يعادل 6 دولار أمريكي بالعملة المحلية في كل من الجزائر وتونس والمغرب.
        </span>
      </div>
    </section>
  );
};
