import React from 'react';
import { ArrowRight, Calendar, CheckCircle2, Users } from 'lucide-react';
import { MINISTRIES } from '../../data/defaultContent';
import { InquiryCategory, MinistryKey, PageId } from '../../types/church';

interface MinistriesPageProps {
  selectedMinistry: MinistryKey;
  onSelectMinistry: (key: MinistryKey) => void;
  onNavigateWithInquiry: (page: PageId, category?: InquiryCategory) => void;
}

export const MinistriesPage: React.FC<MinistriesPageProps> = ({
  selectedMinistry,
  onSelectMinistry,
  onNavigateWithInquiry,
}) => {
  const active = MINISTRIES.find((m) => m.key === selectedMinistry) || MINISTRIES[0];

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F2ECE1] border-b border-[#E2DACB] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">MINISTRIES</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F2421]">
              사역 안내
            </h1>
            <p className="text-base text-[#575B56] max-w-2xl leading-relaxed">
              예배와 찬양, 교육과 양육, 선교와 봉사, 공동체와 교제의 네 걸음으로 함께 자라갑니다.
            </p>
          </div>

          {/* Interactive Ministry Segmented Tabs */}
          <div
            role="tablist"
            aria-label="사역 분류"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {MINISTRIES.map((m) => {
              const isSelected = m.key === active.key;
              return (
                <button
                  key={m.key}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => onSelectMinistry(m.key)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    isSelected
                      ? 'bg-[#1D4B38] text-[#FAF8F4]'
                      : 'bg-white border border-[#E2DACB] text-[#575B56] hover:text-[#1F2421] hover:bg-[#FAF8F4]'
                  }`}
                >
                  {m.number}. {m.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Ministry Detail */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="bg-white border border-[#E2DACB] rounded-2xl overflow-hidden">
            <div className="p-7 sm:p-10 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">
                  {active.number}. 사역 소개
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#1F2421] mb-2">
                  {active.title}
                </h2>
                <p className="text-sm text-[#575B56] leading-relaxed">{active.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E2DACB]">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#6D4C3D] inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#1D4B38]" />
                    참여 대상
                  </p>
                  <p className="text-sm text-[#1F2421] leading-relaxed">{active.target}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#6D4C3D] inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#1D4B38]" />
                    모임 일정
                  </p>
                  <p className="text-sm text-[#1F2421] leading-relaxed">{active.schedule}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2DACB] space-y-2.5">
                <p className="text-xs font-semibold text-[#6D4C3D]">주요 활동 내용</p>
                <ul className="space-y-2">
                  {active.activities.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#1F2421]">
                      <CheckCircle2 className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#6D4C3D] mb-0.5">참여 및 문의 방법</p>
                  <p className="text-sm text-[#575B56]">{active.howToJoin}</p>
                  <p className="text-xs text-[#6D4C3D] mt-1">담당: {active.contactPerson}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateWithInquiry('contact', '예배·사역 문의')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1D4B38] text-[#FAF8F4] text-sm font-semibold rounded-lg hover:bg-[#163A2B] transition-colors whitespace-nowrap shrink-0"
                >
                  사역 참여 문의하기
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* All 4 Ministries Overview Directory */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#1F2421]">전체 사역 한눈에 보기</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MINISTRIES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => onSelectMinistry(m.key)}
                  className={`text-left p-5 rounded-xl border transition-colors ${
                    m.key === active.key
                      ? 'bg-[#F2ECE1] border-[#1D4B38]'
                      : 'bg-white border-[#E2DACB] hover:border-[#1D4B38]/40'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#6D4C3D] tabular-nums mb-1">
                    {m.number}.
                  </p>
                  <p className="text-base font-semibold text-[#1F2421] mb-1.5">{m.title}</p>
                  <p
                    className={
                      m.key === 'worship' || m.key === 'education' || m.key === 'mission'
                        ? 'text-xs text-[#575B56] leading-relaxed whitespace-pre-line'
                        : 'text-xs text-[#575B56] line-clamp-2'
                    }
                  >
                    {m.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
