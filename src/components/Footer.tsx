import React from 'react';
import { ChurchSettings, PageId } from '../types/church';

interface FooterProps {
  settings: ChurchSettings;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate }) => {
  const handleGo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F2ECE1] border-t border-[#E2DACB] text-[#1F2421]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E2DACB]">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/_________f54ba640.jpg"
                alt="Manna Church 로고"
                referrerPolicy="no-referrer"
                className="w-7 h-7 object-contain mix-blend-multiply"
              />
              <span className="font-editorial text-xl font-semibold text-[#1F2421]">
                Manna Church
              </span>
            </div>
            <p className="text-sm text-[#575B56] leading-relaxed max-w-sm">
              예배로, 말씀으로 세워지는 공동체 <span className="font-bold">만나 교회</span>입니다.
            </p>
            <div className="text-sm text-[#575B56] space-y-1.5 pt-2">
              <p>주일예배: {settings.worshipTime} · {settings.worshipPlace}</p>
              <p>주소: {settings.address}</p>
              <p>
                이메일 :{' '}
                {settings.email && settings.email !== '[이메일]'
                  ? settings.email
                  : 'office@mannanz.com'}
              </p>
            </div>
          </div>

          {/* Site Map */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#6D4C3D]">사이트 안내</h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#575B56]">
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('home')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  HOME
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('about')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  ABOUT US
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('worship')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  WORSHIP
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('ministries')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  MINISTRIES
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('news')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  NEWS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGo('contact')}
                  className="hover:text-[#1D4B38] transition-colors"
                >
                  CONTACT
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Actions & Channels */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#6D4C3D]">온라인 채널 · 방문 안내</h3>
            <div className="flex flex-col items-start gap-2.5 text-sm text-[#575B56]">
              <button
                type="button"
                onClick={() => handleGo('worship')}
                className="hover:text-[#1D4B38] underline underline-offset-4 decoration-[#E2DACB] hover:decoration-[#1D4B38] transition-colors"
              >
                온라인 예배 자료 보기
              </button>
              <button
                type="button"
                onClick={() => handleGo('contact')}
                className="hover:text-[#1D4B38] underline underline-offset-4 decoration-[#E2DACB] hover:decoration-[#1D4B38] transition-colors"
              >
                새가족 방문 및 문의하기
              </button>
              <button
                type="button"
                onClick={() => handleGo('news')}
                className="hover:text-[#1D4B38] underline underline-offset-4 decoration-[#E2DACB] hover:decoration-[#1D4B38] transition-colors"
              >
                이번 주 주보 확인하기
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#575B56]">
          <p>© {new Date().getFullYear()} Manna Church. All rights reserved.</p>
          <p>예배로, 말씀으로 세워지는 공동체</p>
        </div>
      </div>
    </footer>
  );
};
