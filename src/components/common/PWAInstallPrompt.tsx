import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="btn-gold inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs shrink-0"
      >
        <Download className="h-4 w-4" />
        تثبيت التطبيق
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#530a77]/20 bg-white/80 px-4 py-2 text-xs font-bold text-[#530a77] shrink-0"
        >
          <Smartphone className="h-4 w-4" />
          تثبيت على iOS
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B063E]/35 p-4 backdrop-blur-sm">
            <div className="glass-panel w-full max-w-sm rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#2B063E]">تثبيت 『 𝐆𝐎𝐋𝐃𝐄𝐍 𝐁𝐄𝐓 』 على iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="rounded-lg p-1 text-[#6D577A] hover:text-[#2B063E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#5A4269]">
                <li>1. اضغط على زر المشاركة (Share) في شريط متصفح Safari.</li>
                <li>2. اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="btn-gold mt-5 w-full rounded-xl py-2.5 text-xs"
              >
                حسناً
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl border border-[#530a77]/25 bg-white/95 px-4 py-2 text-xs font-bold text-[#2B063E] shadow-[0_8px_24px_rgba(83,10,119,0.14)] backdrop-blur-md">
      <WifiOff className="h-4 w-4 text-[#530a77]" />
      <span>وضع عدم الاتصال — يتم تشغيل البيانات المخزنة محلياً</span>
    </div>
  );
};
