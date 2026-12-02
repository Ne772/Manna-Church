import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, Clock, ExternalLink, MapPin, PlayCircle, Users } from 'lucide-react';
import { FIRST_TIME_GUIDE } from '../../data/defaultContent';
import { ChurchSettings, PageId, SermonResource } from '../../types/church';

interface WorshipPageProps {
  settings: ChurchSettings;
  sermons: SermonResource[];
  onNavigate: (page: PageId) => void;
}

export const WorshipPage: React.FC<WorshipPageProps> = ({ settings, sermons, onNavigate }) => {
  const [expandedSermonId, setExpandedSermonId] = useState<string | null>(
    sermons[0]?.id || null
  );

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F2ECE1] border-b border-[#E2DACB] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">WORSHIP</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F2421]">
            예배 안내 및 예배 자료
          </h1>
          <p className="text-base text-[#575B56] max-w-2xl leading-relaxed">
            예배 시간과 장소, 처음 오시는 분들을 위한 안내, 그리고 말씀 자료를 확인하실 수 있습니다.
          </p>
        </div>
      </section>

      {/* 1. 주일예배 시간과 장소 */}
      <section className="py-16 border-b border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
              01. 주일예배 시간과 장소
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
              예배 안내
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2DACB] pb-4">
                <h3 className="text-xl font-semibold text-[#1F2421]">주일 온세대 예배</h3>
                <span className="text-xs font-medium text-[#1D4B38]">매주 일요일</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">예배 시간</dt>
                    <dd className="text-[#1F2421] font-semibold tabular-nums mt-0.5">
                      {settings.worshipTime}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">예배 장소</dt>
                    <dd className="text-[#1F2421] font-semibold mt-0.5">{settings.worshipPlace}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">참여 대상</dt>
                    <dd className="text-[#575B56] font-bold mt-0.5">
                      청년·장년·가족 및 처음 교회를 방문하는 모든 분
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2DACB] pb-4">
                <h3 className="text-xl font-semibold text-[#1F2421]">친교 및 다음세대 나눔</h3>
                <span className="text-xs font-medium text-[#6D4C3D]">예배 직후</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">모임 시간</dt>
                    <dd className="text-[#1F2421] font-semibold mt-0.5">
                      주일예배 마친 후 약 90분간 (다과 및 소그룹 나눔)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">장소</dt>
                    <dd className="text-[#1F2421] font-semibold mt-0.5">
                      {settings.worshipPlace} 친교 공간
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#1D4B38] mt-0.5 shrink-0" />
                  <div>
                    <dt className="text-xs text-[#6D4C3D] font-medium">안내</dt>
                    <dd className="text-[#575B56] font-bold mt-0.5">
                      새가족 오리엔테이션과 편안한 다과 교제가 함께 진행됩니다.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 처음 오셨나요? 예배 안내 */}
      <section className="py-16 bg-white border-b border-[#E2DACB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
                02. 처음 참석하는 분들을 위한 안내
              </p>
              <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
                부담 없이, 편한 마음으로 오세요
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D4B38] text-[#FAF8F4] text-sm font-semibold rounded-lg hover:bg-[#163A2B] transition-colors self-start md:self-auto"
            >
              미리 방문 신청 남기기
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FIRST_TIME_GUIDE.map((item) => (
              <div
                key={item.step}
                className="bg-[#FAF8F4] border border-[#E2DACB] rounded-2xl p-6 space-y-3"
              >
                <span className="text-xs font-semibold text-[#1D4B38] tabular-nums">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#1F2421]">{item.title}</h3>
                <p className="text-sm text-[#575B56] leading-relaxed whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 온라인 예배 자료 */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D] mb-2">
              03. 온라인 예배 자료
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
              설교 말씀 및 소그룹 나눔지
            </h2>
            <p className="text-sm text-[#575B56] mt-2">
              지난 주일 말씀 요약과 한 주간 묵상할 수 있는 목장 나눔 질문을 확인하실 수 있습니다.
            </p>
          </div>

          <div className="space-y-4">
            {sermons.map((sermon) => {
              const isExpanded = expandedSermonId === sermon.id;
              return (
                <div
                  key={sermon.id}
                  className="bg-white border border-[#E2DACB] rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedSermonId(isExpanded ? null : sermon.id)}
                    className="w-full text-left p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D4C3D] font-medium">
                        <span className="tabular-nums">{sermon.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sermon.scripture}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sermon.preacher}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#1F2421] flex items-center gap-2">
                        <PlayCircle className="w-4 h-4 text-[#1D4B38] shrink-0" />
                        {sermon.title}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4B38] shrink-0">
                      {isExpanded ? '자료 접기' : '말씀·나눔지 보기'}
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-4 border-t border-[#E2DACB] bg-[#FAF8F4]/60 space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-[#6D4C3D] mb-1">말씀 요약</p>
                        <p className="text-sm text-[#1F2421] leading-relaxed">{sermon.summary}</p>
                      </div>

                      {sermon.discussionGuide && (
                        <div>
                          <p className="text-xs font-semibold text-[#6D4C3D] mb-1 inline-flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            함께 나누는 묵상 질문
                          </p>
                          <p className="text-sm text-[#575B56] leading-relaxed whitespace-pre-line">
                            {sermon.discussionGuide}
                          </p>
                        </div>
                      )}

                      {sermon.videoUrl && (
                        <div className="pt-2">
                          <a
                            href={sermon.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg hover:bg-[#163A2B] transition-colors"
                          >
                            온라인 영상 바로보기
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
