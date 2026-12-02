import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types/church';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  user: User | null;
  isAdmin: boolean;
  onSignIn: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'ABOUT US' },
  { id: 'worship', label: 'WORSHIP' },
  { id: 'ministries', label: 'MINISTRIES' },
  { id: 'news', label: 'NEWS' },
  { id: 'contact', label: 'CONTACT' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  user,
  isAdmin,
  onSignIn,
  onOpenAccount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E2DACB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center text-left shrink-0 focus-visible:outline-2 focus-visible:outline-[#1D4B38] rounded-md py-1"
        >
          <img
            src="/assets/aistudio/______3cec12d2.jpg"
            alt="만나교회 Manna Church of Auckland"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-11 w-auto object-contain shrink-0 mix-blend-multiply"
          />
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575B56]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1D4B38] rounded-sm ${
                  isActive
                    ? 'text-[#1D4B38] font-semibold'
                    : 'text-[#575B56] hover:text-[#1F2421]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#1D4B38]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FAF8F4] bg-[#1D4B38] rounded-lg hover:bg-[#163A2B] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span className="truncate max-w-[130px]">
                {isAdmin ? '교회 관리' : user.displayName || '내 문의'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-medium text-[#FAF8F4] bg-[#1D4B38] rounded-lg hover:bg-[#163A2B] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Google 로그인
            </button>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1F2421] hover:bg-[#F2ECE1] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2DACB] bg-[#FAF8F4] px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
              currentPage === 'home'
                ? 'bg-[#F2ECE1] text-[#1D4B38] font-semibold'
                : 'text-[#1F2421] hover:bg-[#F2ECE1]/60'
            }`}
          >
            HOME
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
                currentPage === item.id
                  ? 'bg-[#F2ECE1] text-[#1D4B38] font-semibold'
                  : 'text-[#1F2421] hover:bg-[#F2ECE1]/60'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-[#E2DACB]">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-[#FAF8F4] bg-[#1D4B38] rounded-lg min-h-[44px]"
              >
                {isAdmin ? '교회 행정 관리 · 내 문의' : `${user.displayName || '성도'} · 내 문의`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSignIn();
                }}
                className="w-full py-2.5 px-4 text-sm font-medium text-[#FAF8F4] bg-[#1D4B38] rounded-lg min-h-[44px]"
              >
                Google 계정으로 로그인
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
