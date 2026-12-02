import React, { useState } from 'react';
import { ArrowRight, BookOpen, Check, Clock, Copy, Mail, MapPin, PlayCircle } from 'lucide-react';
import { ASSETS, MINISTRIES } from '../../data/defaultContent';
import { ChurchSettings, MinistryKey, NewsItem, PageId, SermonResource } from '../../types/church';
import { SafeImage } from '../SafeImage';

interface HomePageProps {
  settings: ChurchSettings;
  newsItems: NewsItem[];
  sermons: SermonResource[];
  onNavigate: (page: PageId) => void;
  onSelectMinistry: (key: MinistryKey) => void;
  onOpenNewsItem: (item: NewsItem) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  newsItems,
  sermons,
  onNavigate,
  onSelectMinistry,
  onOpenNewsItem,
}) => {
  const [copiedAccount, setCopiedAccount] = useState(false);
  const latestNews = newsItems.slice(0, 3);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText('06-0273-0880015-00');
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      setCopiedAccount(false);
    }
  };

  const handleGo = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. 메인 비주얼 (Hero) */}
      <section className="relative overflow-hidden bg-[#1F2421]">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
          <div className="absolute inset-0">
            <SafeImage
              src={ASSETS.heroSanctuary}
              alt="따스한 햇살이 비치는 Manna Church 예배당 전경"
              className="w-full h-full object-cover object-center"
              fallbackTitle="Manna Church 예배당"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#16211B]/88 via-[#16211B]/65 to-[#16211B]/30"
            />
          </div>

          <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-20 lg:py-28">
            <div className="max-w-5xl space-y-6 text-[#FAF8F4]">
              <p className="text-[20px] font-medium tracking-wide text-[#E5DFD2]">
                예배로, 말씀으로 세워지는 공동체
              </p>
              <h1 className="font-editorial text-[clamp(1.125rem,3.2vw,3rem)] font-semibold leading-[1.2] tracking-tight whitespace-nowrap">
                {settings.welcomeMessage ||
                  'Manna Church에 오신 것을 환영합니다.'}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 주일예배 안내 Strip (4-column bar directly below Hero) */}
      <section aria-label="주일예배 안내" className="bg-[#F2ECE1] border-b border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#1D4B38] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">주일예배 시간</p>
                <p className="text-base font-semibold text-[#1F2421] tabular-nums">
                  {settings.worshipTime}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1D4B38] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">예배 장소</p>
                <p className="text-base font-semibold text-[#1F2421]">{settings.worshipPlace}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#1D4B38] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">처음 오셨나요?</p>
                <button
                  type="button"
                  onClick={() => handleGo('worship')}
                  className="text-sm font-semibold text-[#1D4B38] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  예배·방문 안내 보기
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <PlayCircle className="w-5 h-5 text-[#1D4B38] mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">온라인 예배 자료</p>
                <button
                  type="button"
                  onClick={() => handleGo('worship')}
                  className="text-sm font-semibold text-[#1D4B38] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  설교 말씀·나눔지 바로가기
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 교회 소개와 비전 */}
      <section className="py-20 lg:py-24 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
                ABOUT MANNA CHURCH
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F2421] leading-snug">
                광야의 매일 아침에 내린 만나처럼,
                <br />
                오늘을 살아갈 영적 양식을 나누는 교회
              </h2>
            </div>
            <div className="space-y-4 text-[#575B56] text-[15px] leading-relaxed">
              <p>
                Manna Church는
                <br />
                바쁜 일상 속에서도 하나님의 말씀을 통해 진정한 쉼과 회복을 경험하고,
                <br />
                서로의 삶을 따뜻하게 품어주는 건강한 신앙 공동체를 꿈꾸며 시작되었습니다.
              </p>
              <p>
                화려한 형식보다 진실한 예배를, 큰 규모보다 한 사람 한 사람의 영혼을 소중히 여기고 처음 교회를
                <br />
                찾으신 분들도 어색하거나 부담스럽지 않도록, 문턱은 낮추고 마음은 넓게 열어두고 있습니다.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E2DACB]">
              {[
                {
                  number: '01',
                  title: '진실한 예배\n(Authentic Worship)',
                  description:
                    '예배를 통해 하나님을 깊이 만나고\n삶의 방향을 새롭게 정돈합니다.',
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
              ].map((val) => (
                <div key={val.number} className="pt-4">
                  <p className="text-xs font-semibold text-[#1D4B38] tabular-nums mb-1">
                    {val.number}.
                  </p>
                  <h3 className="text-sm font-semibold text-[#1F2421] mb-1.5 whitespace-pre-line">
                    {val.title}
                  </h3>
                  <p className="text-xs text-[#575B56] leading-relaxed whitespace-pre-line">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleGo('about')}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#1D4B38] text-[#1D4B38] hover:bg-[#1D4B38] hover:text-[#FAF8F4] text-sm font-medium rounded-lg transition-colors"
              >
                교회 소개 · 목회자 인사말 보기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 사역 안내 (4개 사역 카드) */}
      <section className="py-20 bg-[#F2ECE1] border-y border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
                MINISTRIES
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1F2421]">
                사역안내
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleGo('ministries')}
              className="text-sm font-semibold text-[#1D4B38] hover:underline underline-offset-4 inline-flex items-center gap-1 self-start sm:self-auto"
            >
              전체 사역 자세히 보기
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MINISTRIES.map((ministry) => (
              <button
                key={ministry.key}
                type="button"
                onClick={() => {
                  onSelectMinistry(ministry.key);
                  handleGo('ministries');
                }}
                className="group text-left bg-white border border-[#E2DACB] rounded-2xl overflow-hidden hover:border-[#1D4B38]/50 transition-colors flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6D4C3D] font-medium mb-1.5">
                      <span className="tabular-nums">{ministry.number}.</span>
                      <span>사역 안내</span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#1F2421] mb-2 group-hover:text-[#1D4B38] transition-colors">
                      {ministry.title}
                    </h3>
                    <p className="text-sm text-[#575B56] leading-relaxed">{ministry.subtitle}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E2DACB] flex items-center justify-between text-xs font-semibold text-[#1D4B38]">
                    <span>대상 및 참여 방법 보기</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 교회 소식과 일정 */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-1.5">
                  NEWS & BULLETIN
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
                  교회 소식과 주보
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleGo('news')}
                className="text-sm font-semibold text-[#1D4B38] hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                소식 전체보기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-[#E2DACB] border-y border-[#E2DACB]">
              {latestNews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenNewsItem(item)}
                  className="w-full text-left py-5 hover:bg-[#F2ECE1]/60 px-2 -mx-2 rounded-lg transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#6D4C3D] font-medium">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums text-[#575B56]">{item.date}</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#1F2421]">{item.title}</h3>
                    <p className="text-sm text-[#575B56] line-clamp-1">{item.summary}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#1D4B38] whitespace-nowrap shrink-0 inline-flex items-center gap-1">
                    자세히 보기
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 찾아오는 길과 빠른 문의 */}
      <section className="py-16 bg-white border-t border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-[#FAF8F4] border border-[#E2DACB] rounded-2xl p-8 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">VISIT & CONTACT</p>
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1F2421] mb-2">
                      오시는 길
                    </h3>
                    <p className="text-xs font-semibold text-[#6D4C3D] mb-0.5">교회 주소</p>
                    <p className="text-[#1F2421] font-medium leading-relaxed">
                      {settings.address}
                      <br />
                      {settings.parkingInfo?.startsWith('주차')
                        ? settings.parkingInfo
                        : `주차: ${settings.parkingInfo || "Coban's Hill Car Park"}`}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1F2421] mb-2">
                      온라인 문의
                    </h3>
                    <p className="text-xs font-semibold text-[#6D4C3D] mb-0.5">이메일</p>
                    <p className="text-[#1F2421] font-medium">
                      {settings.email && settings.email !== '[이메일]'
                        ? settings.email
                        : 'office@mannanz.com'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href="mailto:office@mannanz.com"
                  className="w-full lg:w-auto px-6 py-3.5 bg-[#1D4B38] hover:bg-[#163A2B] text-[#FAF8F4] text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  온라인 문의하기
                </a>
                <button
                  type="button"
                  onClick={() => handleGo('contact')}
                  className="w-full lg:w-auto px-6 py-3 border border-[#E2DACB] bg-white hover:bg-[#F2ECE1] text-[#1F2421] text-sm font-medium rounded-lg transition-colors text-center"
                >
                  오시는 길 · 대중교통/주차 안내
                </button>
              </div>
            </div>

            <div className="pt-7 border-t border-[#E2DACB] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#1D4B38]">온라인 헌금 계좌</h3>
                <div className="space-y-1 text-sm text-[#1F2421]">
                  <p className="font-semibold tabular-nums text-base">06-0273-0880015-00</p>
                  <p className="font-medium">Manna Church of Auckland Trust</p>
                  <p className="text-[#575B56] tabular-nums">
                    01 주일 02 선교 03 십일조 04 특별(목적) 05건축 06 목장 07 감사
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAccount}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[#E2DACB] bg-white hover:bg-[#F2ECE1] text-xs font-semibold text-[#1F2421] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-end"
              >
                {copiedAccount ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1D4B38]" />
                    계좌번호 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#1D4B38]" />
                    계좌번호 복사
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
