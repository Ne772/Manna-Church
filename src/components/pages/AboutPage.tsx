import React from 'react';
import { ABOUT_CONTENT, ASSETS } from '../../data/defaultContent';
import { PageId } from '../../types/church';
import { SafeImage } from '../SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = () => {
  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F2ECE1] border-b border-[#E2DACB] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">ABOUT US</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F2421]">
            교회 소개 · 비전과 사명
          </h1>
          <p className="text-base text-[#575B56] max-w-2xl leading-relaxed">
            Manna Church가 어떻게 시작되었고, 무엇을 소중히 여기며 걸어가는지 소개합니다.
          </p>
        </div>
      </section>

      {/* 1. 교회 소개 */}
      <section className="py-16 sm:py-20 border-b border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">01. 교회 소개</p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F2421] leading-snug">
              광야의 매일 아침에 내린 만나처럼,
              <br />
              오늘을 살아갈 영적 양식을 나누는 교회
            </h2>
            <div className="space-y-4 text-[15px] text-[#575B56] leading-relaxed">
              {ABOUT_CONTENT.introParagraphs.map((p, i) => (
                <p key={i} className="whitespace-pre-line">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2DACB]">
              <SafeImage
                src={ASSETS.heroSanctuary}
                alt="Manna Church 예배 공동체"
                className="w-full h-full object-cover"
                fallbackTitle="Manna Church 공동체"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. 비전과 사명 */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">02. 비전과 사명</p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
              우리가 함께 품고 살아가는 세 가지 가치
            </h2>
            <p className="text-sm text-[#575B56] leading-relaxed">
              “함께 예배하고, 함께 자라가요.”라는 고백은 Manna Church가 지향하는 세 가지 핵심 걸음으로 이어집니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: '01',
                title: '진실한 예배\n(Authentic Worship)',
                description:
                  '주일예배를 통해 하나님을 깊이 만나고\n삶의 방향을 새롭게 정돈합니다.',
              },
              {
                number: '02',
                title: '삶으로 자라는 말씀\n(Rooted in Scripture)',
                description:
                  '성경의 가르침을 머리에만 머물게 하지 않고,\n가정과 일터의 구체적인 순종으로 이어갑니다.',
              },
              {
                number: '03',
                title: '환대하는 공동체\n(Welcoming Community)',
                description:
                  '처음 온 새신자도 금세 가족이 되는 따뜻한 환대와\n진솔한 교제를 최우선으로 여깁니다.',
              },
            ].map((value) => (
              <div
                key={value.number}
                className="bg-[#FAF8F4] border border-[#E2DACB] rounded-2xl p-7 space-y-3"
              >
                <span className="text-xs font-semibold text-[#1D4B38] tabular-nums">
                  {value.number}.
                </span>
                <h3 className="text-lg font-semibold text-[#1F2421] whitespace-pre-line">
                  {value.title}
                </h3>
                <p className="text-sm text-[#575B56] leading-relaxed whitespace-pre-line">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 목회자 인사말 */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
                03. 목회자 인사말
              </p>
              <h2
                className="font-editorial text-3xl font-semibold text-[#1F2421] leading-snug"
                style={{ textWrap: 'balance' }}
              >
                {ABOUT_CONTENT.pastor.greetingTitle}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] text-[#575B56] leading-relaxed">
              {ABOUT_CONTENT.pastor.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-[#E2DACB]">
              <p className="text-base font-semibold text-[#1F2421]">
                {ABOUT_CONTENT.pastor.name}
              </p>
              <p className="text-xs text-[#6D4C3D] mt-0.5">{ABOUT_CONTENT.pastor.role}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
