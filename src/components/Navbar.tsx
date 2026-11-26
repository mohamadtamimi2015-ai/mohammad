import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenMembership: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'عن الجمعية' },
  { href: '#research', label: 'الأبحاث' },
  { href: '#events', label: 'الملتقيات' },
  { href: '#council', label: 'المجلس الاستشاري' },
  { href: '#membership', label: 'العضوية' },
];

export function Navbar({ onOpenMembership }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E2E5EA]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-[22px] font-bold tracking-normal text-[#111827] whitespace-nowrap shrink-0 hover:text-[#12335B] transition-colors duration-150"
        >
          الجمعية العربية لخبراء الإدارة
        </a>

        {/* Zone 2: 5 Single-line Nav Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#12335B] hover:text-[#111827] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMembership}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            انضم للجمعية
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#111827] border border-[#E2E5EA] rounded-[4px] hover:bg-[#F2F3F5] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E5EA] bg-[#FAF9F6] px-5 py-5">
          <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-[#111827] border-b border-[#ECEEF1] last:border-b-0 hover:text-[#12335B]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenMembership();
              }}
              className="mt-4 w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#12335B] hover:bg-[#0D2544] rounded-[4px] transition-colors duration-150 cursor-pointer"
            >
              انضم للجمعية
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
