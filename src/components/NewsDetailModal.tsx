import React, { useEffect } from 'react';
import { X, Calendar, MapPin, BookOpen } from 'lucide-react';
import { NewsItem } from '../types/church';

interface NewsDetailModalProps {
  item: NewsItem | null;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] border border-[#E2DACB] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DACB]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D4C3D] font-medium mb-2">
              <span>{item.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{item.date}</span>
              {item.preacher && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.preacher}</span>
                </>
              )}
            </div>
            <h2 id="news-modal-title" className="text-2xl font-semibold text-[#1F2421]">
              {item.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#575B56] hover:bg-[#F2ECE1] hover:text-[#1F2421] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {(item.location || item.scripture) && (
          <div className="py-4 border-b border-[#E2DACB] flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#575B56]">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Calendar className="w-4 h-4 text-[#1D4B38]" />
              {item.date}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#1D4B38]" />
                {item.location}
              </span>
            )}
            {item.scripture && (
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#1D4B38]" />
                본문: {item.scripture}
              </span>
            )}
          </div>
        )}

        <div className="py-6 text-[15px] leading-relaxed text-[#1F2421] whitespace-pre-line">
          {item.content}
        </div>

        <div className="pt-4 border-t border-[#E2DACB] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1D4B38] text-[#FAF8F4] text-sm font-medium rounded-lg hover:bg-[#163A2B] transition-colors"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
