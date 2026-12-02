import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, MapPin, Search } from 'lucide-react';
import { NewsCategory, NewsItem } from '../../types/church';

interface NewsPageProps {
  newsItems: NewsItem[];
  onOpenNewsItem: (item: NewsItem) => void;
}

type FilterOption = '전체' | NewsCategory;

export const NewsPage: React.FC<NewsPageProps> = ({ newsItems, onOpenNewsItem }) => {
  const [filter, setFilter] = useState<FilterOption>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...newsItems]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((item) => {
        if (filter !== '전체' && item.category !== filter) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.content.toLowerCase().includes(q) ||
          item.date.includes(q)
        );
      });
  }, [newsItems, filter, searchQuery]);

  // Group by YYYY-MM so older posts are easy to browse by date
  const groupedByMonth = useMemo(() => {
    const groups: { monthKey: string; label: string; items: NewsItem[] }[] = [];
    const map = new Map<string, NewsItem[]>();

    for (const item of filteredItems) {
      const monthKey = item.date.slice(0, 7);
      const list = map.get(monthKey) || [];
      list.push(item);
      map.set(monthKey, list);
    }

    for (const [monthKey, items] of map.entries()) {
      const [year, month] = monthKey.split('-');
      groups.push({
        monthKey,
        label: `${year}년 ${Number(month)}월`,
        items,
      });
    }

    return groups;
  }, [filteredItems]);

  const latestBulletin = useMemo(
    () =>
      [...newsItems]
        .filter((i) => i.category === '주보')
        .sort((a, b) => b.date.localeCompare(a.date))[0],
    [newsItems]
  );

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F2ECE1] border-b border-[#E2DACB] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">NEWS</p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F2421]">
              교회 소식 · 행사 일정 · 주보
            </h1>
            <p className="text-base text-[#575B56] max-w-2xl leading-relaxed">
              Manna Church의 새로운 소식과 다가오는 행사 일정, 그리고 온라인 주보를 날짜별로 살펴보실 수 있습니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-[#E2DACB]">
              {(['전체', '소식', '행사', '주보'] as FilterOption[]).map((tab) => {
                const isActive = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1D4B38] text-[#FAF8F4]'
                        : 'text-[#575B56] hover:text-[#1F2421] hover:bg-[#FAF8F4]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#575B56] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="제목, 내용, 날짜(YYYY-MM) 검색"
                aria-label="소식 검색"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2DACB] rounded-xl text-sm text-[#1F2421] placeholder:text-[#8B867D] focus:outline-none focus:border-[#1D4B38]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          {/* Spotlight Latest Weekly Bulletin */}
          {latestBulletin && filter === '전체' && !searchQuery && (
            <div className="bg-[#1D4B38] text-[#FAF8F4] rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-[#D6E4DC] font-medium">
                  <BookOpen className="w-4 h-4" />
                  <span>온라인 주보 보기</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{latestBulletin.date}</span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  {latestBulletin.title}
                </h2>
                <p className="text-sm text-[#E5E0D5] leading-relaxed">{latestBulletin.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenNewsItem(latestBulletin)}
                className="px-5 py-3 bg-[#FAF8F4] text-[#1D4B38] hover:bg-[#F2ECE1] text-sm font-semibold rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                이번 주 주보 열기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Date-Grouped Archive */}
          {groupedByMonth.length === 0 ? (
            <div className="bg-white border border-[#E2DACB] rounded-2xl p-12 text-center space-y-2">
              <p className="text-base font-semibold text-[#1F2421]">
                검색 조건에 맞는 소식이 없습니다
              </p>
              <p className="text-sm text-[#575B56]">
                다른 분류를 선택하거나 검색어를 지워 전체 소식을 확인해 보세요.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {groupedByMonth.map((group) => (
                <div key={group.monthKey} className="space-y-4">
                  <h2 className="text-sm font-semibold text-[#6D4C3D] pb-2 border-b border-[#E2DACB] tabular-nums">
                    {group.label} ({group.items.length})
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenNewsItem(item)}
                        className="text-left bg-white border border-[#E2DACB] rounded-2xl p-6 hover:border-[#1D4B38]/50 transition-colors flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs text-[#6D4C3D] font-medium">
                            <span>{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-[#575B56]">{item.date}</span>
                            {item.isSample && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#8B867D]">안내 예시</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-lg font-semibold text-[#1F2421] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#575B56] leading-relaxed line-clamp-2">
                            {item.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#E2DACB] flex items-center justify-between text-xs text-[#575B56]">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            {item.location ? (
                              <>
                                <MapPin className="w-3.5 h-3.5 text-[#1D4B38] shrink-0" />
                                <span className="truncate">{item.location}</span>
                              </>
                            ) : (
                              <>
                                <Calendar className="w-3.5 h-3.5 text-[#1D4B38] shrink-0" />
                                <span className="tabular-nums">{item.date}</span>
                              </>
                            )}
                          </span>
                          <span className="font-semibold text-[#1D4B38] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                            자세히 보기
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
