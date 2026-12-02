import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { CheckCircle2, LogOut, Plus, Save, Trash2, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ChurchSettings,
  ContactInquiry,
  NewsCategory,
  NewsItem,
  SermonResource,
  UserPrivateProfile,
  VALIDATION_CONSTRAINTS,
} from '../types/church';

interface AccountDrawerProps {
  open: boolean;
  onClose: () => void;
  user: User;
  isAdmin: boolean;
  profile: UserPrivateProfile | null;
  settings: ChurchSettings;
  myInquiries: ContactInquiry[];
  allInquiries: ContactInquiry[];
  firestoreNews: NewsItem[];
  firestoreSermons: SermonResource[];
  onSignOut: () => void;
}

type DrawerTab = 'my' | 'admin_settings' | 'admin_content' | 'admin_inquiries';

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  open,
  onClose,
  user,
  isAdmin,
  profile,
  settings,
  myInquiries,
  allInquiries,
  firestoreNews,
  firestoreSermons,
  onSignOut,
}) => {
  const [activeTab, setActiveTab] = useState<DrawerTab>('my');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Private profile state
  const [displayName, setDisplayName] = useState(profile?.displayName || user.displayName || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Admin settings state
  const [settingsForm, setSettingsForm] = useState<ChurchSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Admin new News state
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('소식');
  const [newsTitle, setNewsTitle] = useState('');
  const [newsDate, setNewsDate] = useState(new Date().toISOString().slice(0, 10));
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsLocation, setNewsLocation] = useState('');
  const [savingNews, setSavingNews] = useState(false);

  // Admin new Sermon state
  const [sermonTitle, setSermonTitle] = useState('');
  const [sermonScripture, setSermonScripture] = useState('');
  const [sermonPreacher, setSermonPreacher] = useState('담임목사');
  const [sermonDate, setSermonDate] = useState(new Date().toISOString().slice(0, 10));
  const [sermonSummary, setSermonSummary] = useState('');
  const [sermonVideoUrl, setSermonVideoUrl] = useState('');
  const [sermonGuide, setSermonGuide] = useState('');
  const [savingSermon, setSavingSermon] = useState(false);

  // Admin inquiry response map
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setDisplayName(profile?.displayName || user.displayName || '');
    setPhone(profile?.phone || '');
  }, [profile, user]);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const notify = (msg: string) => {
    setErrorMsg(null);
    setStatusMsg(msg);
  };

  const fail = (msg: string) => {
    setStatusMsg(null);
    setErrorMsg(msg);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = displayName.trim();
    const trimmedPhone = phone.trim();
    if (
      trimmedName.length < VALIDATION_CONSTRAINTS.USER_PROFILE.DISPLAY_NAME_MIN ||
      trimmedName.length > VALIDATION_CONSTRAINTS.USER_PROFILE.DISPLAY_NAME_MAX
    ) {
      fail('이름을 1자 이상 100자 이하로 입력해 주세요.');
      return;
    }
    if (trimmedPhone.length > VALIDATION_CONSTRAINTS.USER_PROFILE.PHONE_MAX) {
      fail('연락처는 30자 이하로 입력해 주세요.');
      return;
    }

    setSavingProfile(true);
    const path = `users/${user.uid}/private/profile`;
    try {
      const ref = doc(db, 'users', user.uid, 'private', 'profile');
      if (profile) {
        await updateDoc(ref, {
          displayName: trimmedName,
          email: user.email || '',
          phone: trimmedPhone,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid: user.uid,
          displayName: trimmedName,
          email: user.email || '',
          phone: trimmedPhone,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      notify('개인 연락처 정보가 저장되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleDeletePendingInquiry = async (inquiryId: string) => {
    const path = `inquiries/${inquiryId}`;
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId));
      notify('대기 중인 문의가 취소되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setSavingSettings(true);
    const path = 'settings/church';
    try {
      await setDoc(doc(db, 'settings', 'church'), {
        worshipTime: settingsForm.worshipTime.trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.WORSHIP_TIME_MAX) || '[예배 시간]',
        worshipPlace: settingsForm.worshipPlace.trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.WORSHIP_PLACE_MAX) || '[예배 장소]',
        address: settingsForm.address.trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.ADDRESS_MAX) || '[교회 주소]',
        phone: settingsForm.phone.trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.PHONE_MAX) || '[연락처]',
        email: settingsForm.email.trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.EMAIL_MAX) || '[이메일]',
        transitInfo: (settingsForm.transitInfo || '').trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.TRANSIT_MAX),
        parkingInfo: (settingsForm.parkingInfo || '').trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.PARKING_MAX),
        welcomeMessage: (settingsForm.welcomeMessage || '').trim().slice(0, VALIDATION_CONSTRAINTS.SETTINGS.WELCOME_MAX),
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });
      notify('교회 예배 시간 및 기본 안내 정보가 업데이트되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setSavingSettings(false);
    }
  };

  const handlePublishNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!VALIDATION_CONSTRAINTS.DATE_PATTERN.test(newsDate)) {
      fail('날짜를 YYYY-MM-DD 형식으로 입력해 주세요.');
      return;
    }
    const trimmedTitle = newsTitle.trim();
    const trimmedSummary = newsSummary.trim();
    const trimmedContent = newsContent.trim();
    if (!trimmedTitle || !trimmedSummary || !trimmedContent) {
      fail('제목, 요약, 본문을 모두 입력해 주세요.');
      return;
    }

    setSavingNews(true);
    const newsId = `news_${Date.now()}`;
    const path = `news/${newsId}`;
    try {
      const payload: Record<string, unknown> = {
        id: newsId,
        category: newsCategory,
        title: trimmedTitle.slice(0, VALIDATION_CONSTRAINTS.NEWS.TITLE_MAX),
        summary: trimmedSummary.slice(0, VALIDATION_CONSTRAINTS.NEWS.SUMMARY_MAX),
        content: trimmedContent.slice(0, VALIDATION_CONSTRAINTS.NEWS.CONTENT_MAX),
        date: newsDate,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (newsLocation.trim()) {
        payload.location = newsLocation.trim().slice(0, VALIDATION_CONSTRAINTS.NEWS.LOCATION_MAX);
      }
      await setDoc(doc(db, 'news', newsId), payload);
      setNewsTitle('');
      setNewsSummary('');
      setNewsContent('');
      setNewsLocation('');
      notify('새 소식/주보가 게시되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSavingNews(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    const path = `news/${id}`;
    try {
      await deleteDoc(doc(db, 'news', id));
      notify('게시물이 삭제되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handlePublishSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (!VALIDATION_CONSTRAINTS.DATE_PATTERN.test(sermonDate)) {
      fail('설교 날짜를 YYYY-MM-DD 형식으로 입력해 주세요.');
      return;
    }
    if (!sermonTitle.trim() || !sermonScripture.trim() || !sermonSummary.trim()) {
      fail('설교 제목, 본문, 요약을 입력해 주세요.');
      return;
    }

    setSavingSermon(true);
    const sermonId = `sermon_${Date.now()}`;
    const path = `sermons/${sermonId}`;
    try {
      const payload: Record<string, unknown> = {
        id: sermonId,
        title: sermonTitle.trim().slice(0, VALIDATION_CONSTRAINTS.SERMON.TITLE_MAX),
        scripture: sermonScripture.trim().slice(0, VALIDATION_CONSTRAINTS.SERMON.SCRIPTURE_MAX),
        preacher: (sermonPreacher.trim() || '담임목사').slice(0, VALIDATION_CONSTRAINTS.SERMON.PREACHER_MAX),
        date: sermonDate,
        summary: sermonSummary.trim().slice(0, VALIDATION_CONSTRAINTS.SERMON.SUMMARY_MAX),
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (sermonVideoUrl.trim()) {
        payload.videoUrl = sermonVideoUrl.trim().slice(0, VALIDATION_CONSTRAINTS.SERMON.VIDEO_URL_MAX);
      }
      if (sermonGuide.trim()) {
        payload.discussionGuide = sermonGuide.trim().slice(0, VALIDATION_CONSTRAINTS.SERMON.GUIDE_MAX);
      }
      await setDoc(doc(db, 'sermons', sermonId), payload);
      setSermonTitle('');
      setSermonScripture('');
      setSermonSummary('');
      setSermonVideoUrl('');
      setSermonGuide('');
      notify('온라인 예배 자료가 등록되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    } finally {
      setSavingSermon(false);
    }
  };

  const handleDeleteSermon = async (id: string) => {
    const path = `sermons/${id}`;
    try {
      await deleteDoc(doc(db, 'sermons', id));
      notify('예배 자료가 삭제되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const handleRespondInquiry = async (inq: ContactInquiry) => {
    if (!isAdmin) return;
    const note = (replyDrafts[inq.id] ?? inq.adminNote ?? '확인 후 연락드렸습니다.').trim();
    const path = `inquiries/${inq.id}`;
    try {
      await updateDoc(doc(db, 'inquiries', inq.id), {
        status: 'responded',
        adminNote: note.slice(0, VALIDATION_CONSTRAINTS.INQUIRY.ADMIN_NOTE_MAX),
        updatedAt: serverTimestamp(),
      });
      notify('문의가 답변 완료로 처리되었습니다.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="내 정보 및 교회 관리"
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F4] w-full max-w-2xl h-full overflow-y-auto border-l border-[#E2DACB] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="p-6 bg-white border-b border-[#E2DACB] flex items-center justify-between gap-4 sticky top-0 z-10">
          <div>
            <p className="text-xs font-medium text-[#6D4C3D]">
              {isAdmin ? 'Manna Church 관리자 계정' : 'Google 인증 성도·방문자 계정'}
            </p>
            <h2 className="text-lg font-semibold text-[#1F2421]">
              {user.displayName || user.email}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#575B56] hover:text-[#1F2421] border border-[#E2DACB] rounded-lg"
            >
              <LogOut className="w-3.5 h-3.5" />
              로그아웃
            </button>
            <button
              type="button"
              aria-label="닫기"
              onClick={onClose}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#575B56] hover:bg-[#F2ECE1]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-3 bg-[#F2ECE1] border-b border-[#E2DACB] flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('my')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'my' ? 'bg-[#1D4B38] text-[#FAF8F4]' : 'bg-white text-[#575B56]'
            }`}
          >
            내 프로필 · 문의 ({myInquiries.length})
          </button>
          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => setActiveTab('admin_settings')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === 'admin_settings'
                    ? 'bg-[#1D4B38] text-[#FAF8F4]'
                    : 'bg-white text-[#575B56]'
                }`}
              >
                예배·장소 설정
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin_content')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === 'admin_content'
                    ? 'bg-[#1D4B38] text-[#FAF8F4]'
                    : 'bg-white text-[#575B56]'
                }`}
              >
                소식·주보·설교 등록
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin_inquiries')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === 'admin_inquiries'
                    ? 'bg-[#1D4B38] text-[#FAF8F4]'
                    : 'bg-white text-[#575B56]'
                }`}
              >
                전체 방문·문의 관리 ({allInquiries.length})
              </button>
            </>
          )}
        </div>

        <div className="p-6 space-y-6 flex-1">
          {statusMsg && (
            <div className="bg-[#EEF5F0] border border-[#1D4B38]/30 rounded-xl p-3.5 text-xs font-medium text-[#1D4B38] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMsg}</span>
            </div>
          )}
          {errorMsg && (
            <div className="bg-[#FDF2F0] border border-[#B84A39]/30 rounded-xl p-3.5 text-xs font-medium text-[#8F3527]">
              {errorMsg}
            </div>
          )}

          {/* TAB 1: My Profile & Inquiries */}
          {activeTab === 'my' && (
            <div className="space-y-8">
              <form
                onSubmit={handleSaveProfile}
                className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-base font-semibold text-[#1F2421]">내 연락처 정보</h3>
                <p className="text-xs text-[#575B56]">
                  이 정보는 본인 계정({user.email})에만 비공개로 저장되며 외부에 공개되지 않습니다.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">이름</label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.USER_PROFILE.DISPLAY_NAME_MAX}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                      전화번호 (선택)
                    </label>
                    <input
                      type="text"
                      maxLength={VALIDATION_CONSTRAINTS.USER_PROFILE.PHONE_MAX}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg"
                >
                  <Save className="w-3.5 h-3.5" />
                  {savingProfile ? '저장 중...' : '연락처 저장'}
                </button>
              </form>

              <div className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-semibold text-[#1F2421]">
                  내가 접수한 방문·문의 내역
                </h3>
                {myInquiries.length === 0 ? (
                  <p className="text-sm text-[#575B56]">접수된 문의가 없습니다.</p>
                ) : (
                  <div className="divide-y divide-[#E2DACB]">
                    {myInquiries.map((inq) => (
                      <div key={inq.id} className="py-4 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#6D4C3D]">{inq.category}</span>
                          <span
                            className={`font-semibold ${
                              inq.status === 'responded' ? 'text-[#1D4B38]' : 'text-[#6D4C3D]'
                            }`}
                          >
                            {inq.status === 'responded' ? '답변 완료' : '확인 중'}
                          </span>
                        </div>
                        <p className="text-sm text-[#1F2421] whitespace-pre-line">{inq.message}</p>
                        {inq.adminNote && (
                          <div className="bg-[#FAF8F4] border border-[#E2DACB] rounded-lg p-3 text-xs text-[#1F2421]">
                            <span className="font-semibold text-[#1D4B38]">교회 답변: </span>
                            {inq.adminNote}
                          </div>
                        )}
                        {inq.status === 'pending' && (
                          <button
                            type="button"
                            onClick={() => handleDeletePendingInquiry(inq.id)}
                            className="inline-flex items-center gap-1 text-xs text-[#8F3527] hover:underline"
                          >
                            <Trash2 className="w-3 h-3" />
                            문의 취소하기
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Admin Settings */}
          {isAdmin && activeTab === 'admin_settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4"
            >
              <h3 className="text-base font-semibold text-[#1F2421]">
                주일예배 및 교회 기본 정보 관리
              </h3>
              <p className="text-xs text-[#575B56]">
                예배 시간, 장소, 주소가 확정되면 이곳에서 수정해 홈페이지 전체에 즉시 반영할 수 있습니다.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">환영 문구</label>
                  <input
                    type="text"
                    maxLength={VALIDATION_CONSTRAINTS.SETTINGS.WELCOME_MAX}
                    value={settingsForm.welcomeMessage || ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, welcomeMessage: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">주일예배 시간</label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.SETTINGS.WORSHIP_TIME_MAX}
                      value={settingsForm.worshipTime}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, worshipTime: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">예배 장소</label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.SETTINGS.WORSHIP_PLACE_MAX}
                      value={settingsForm.worshipPlace}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, worshipPlace: e.target.value })
                      }
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">교회 주소</label>
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_CONSTRAINTS.SETTINGS.ADDRESS_MAX}
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">연락처</label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.SETTINGS.PHONE_MAX}
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">이메일</label>
                    <input
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.SETTINGS.EMAIL_MAX}
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">대중교통 안내</label>
                  <textarea
                    rows={2}
                    maxLength={VALIDATION_CONSTRAINTS.SETTINGS.TRANSIT_MAX}
                    value={settingsForm.transitInfo || ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, transitInfo: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">주차 안내</label>
                  <textarea
                    rows={2}
                    maxLength={VALIDATION_CONSTRAINTS.SETTINGS.PARKING_MAX}
                    value={settingsForm.parkingInfo || ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, parkingInfo: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingSettings}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg"
              >
                <Save className="w-3.5 h-3.5" />
                {savingSettings ? '저장 중...' : '교회 설정 저장'}
              </button>
            </form>
          )}

          {/* TAB 3: Admin News & Sermons */}
          {isAdmin && activeTab === 'admin_content' && (
            <div className="space-y-6">
              <form
                onSubmit={handlePublishNews}
                className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-base font-semibold text-[#1F2421]">
                  새 소식 · 행사 · 주보 등록
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">분류</label>
                    <select
                      value={newsCategory}
                      onChange={(e) => setNewsCategory(e.target.value as NewsCategory)}
                      className="w-full px-3 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    >
                      <option value="소식">소식</option>
                      <option value="행사">행사</option>
                      <option value="주보">주보</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">날짜 (YYYY-MM-DD)</label>
                    <input
                      type="date"
                      required
                      value={newsDate}
                      onChange={(e) => setNewsDate(e.target.value)}
                      className="w-full px-3 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                    />
                  </div>
                </div>
                <input
                  type="text"
                  required
                  maxLength={VALIDATION_CONSTRAINTS.NEWS.TITLE_MAX}
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="제목"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <input
                  type="text"
                  maxLength={VALIDATION_CONSTRAINTS.NEWS.LOCATION_MAX}
                  value={newsLocation}
                  onChange={(e) => setNewsLocation(e.target.value)}
                  placeholder="장소 (선택)"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <input
                  type="text"
                  required
                  maxLength={VALIDATION_CONSTRAINTS.NEWS.SUMMARY_MAX}
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  placeholder="한 줄 요약"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <textarea
                  required
                  rows={4}
                  maxLength={VALIDATION_CONSTRAINTS.NEWS.CONTENT_MAX}
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  placeholder="본문 또는 주보 순서"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <button
                  type="submit"
                  disabled={savingNews}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {savingNews ? '등록 중...' : '소식·주보 게시하기'}
                </button>

                {firestoreNews.length > 0 && (
                  <div className="pt-4 border-t border-[#E2DACB] space-y-2">
                    <p className="text-xs font-semibold text-[#6D4C3D]">등록된 게시물 관리</p>
                    {firestoreNews.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-xs py-1.5"
                      >
                        <span className="truncate">
                          [{item.category}] {item.title} ({item.date})
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteNews(item.id)}
                          className="text-[#8F3527] hover:underline shrink-0"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>

              <form
                onSubmit={handlePublishSermon}
                className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-base font-semibold text-[#1F2421]">온라인 예배 자료 등록</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_CONSTRAINTS.SERMON.TITLE_MAX}
                    value={sermonTitle}
                    onChange={(e) => setSermonTitle(e.target.value)}
                    placeholder="설교 제목"
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_CONSTRAINTS.SERMON.SCRIPTURE_MAX}
                    value={sermonScripture}
                    onChange={(e) => setSermonScripture(e.target.value)}
                    placeholder="성경 본문 (예: 출애굽기 16:14-18)"
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                  <input
                    type="text"
                    required
                    maxLength={VALIDATION_CONSTRAINTS.SERMON.PREACHER_MAX}
                    value={sermonPreacher}
                    onChange={(e) => setSermonPreacher(e.target.value)}
                    placeholder="설교자"
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                  <input
                    type="date"
                    required
                    value={sermonDate}
                    onChange={(e) => setSermonDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                  />
                </div>
                <input
                  type="url"
                  maxLength={VALIDATION_CONSTRAINTS.SERMON.VIDEO_URL_MAX}
                  value={sermonVideoUrl}
                  onChange={(e) => setSermonVideoUrl(e.target.value)}
                  placeholder="온라인 영상 URL (선택)"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <textarea
                  required
                  rows={3}
                  maxLength={VALIDATION_CONSTRAINTS.SERMON.SUMMARY_MAX}
                  value={sermonSummary}
                  onChange={(e) => setSermonSummary(e.target.value)}
                  placeholder="말씀 요약"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <textarea
                  rows={3}
                  maxLength={VALIDATION_CONSTRAINTS.SERMON.GUIDE_MAX}
                  value={sermonGuide}
                  onChange={(e) => setSermonGuide(e.target.value)}
                  placeholder="소그룹 나눔 질문 (선택)"
                  className="w-full px-3.5 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm"
                />
                <button
                  type="submit"
                  disabled={savingSermon}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {savingSermon ? '등록 중...' : '예배 자료 등록'}
                </button>

                {firestoreSermons.length > 0 && (
                  <div className="pt-4 border-t border-[#E2DACB] space-y-2">
                    <p className="text-xs font-semibold text-[#6D4C3D]">등록된 온라인 설교</p>
                    {firestoreSermons.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-2 text-xs py-1.5"
                      >
                        <span className="truncate">
                          {s.title} ({s.date})
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteSermon(s.id)}
                          className="text-[#8F3527] hover:underline shrink-0"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </form>
            </div>
          )}

          {/* TAB 4: Admin Inquiries */}
          {isAdmin && activeTab === 'admin_inquiries' && (
            <div className="bg-white border border-[#E2DACB] rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-semibold text-[#1F2421]">
                접수된 방문 신청 · 문의 관리
              </h3>
              {allInquiries.length === 0 ? (
                <p className="text-sm text-[#575B56]">아직 접수된 문의가 없습니다.</p>
              ) : (
                <div className="divide-y divide-[#E2DACB]">
                  {allInquiries.map((inq) => (
                    <div key={inq.id} className="py-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#6D4C3D]">
                          {inq.category} · {inq.name} ({inq.contact})
                        </span>
                        <span
                          className={`font-semibold ${
                            inq.status === 'responded' ? 'text-[#1D4B38]' : 'text-[#6D4C3D]'
                          }`}
                        >
                          {inq.status === 'responded' ? '답변 완료' : '답변 대기'}
                        </span>
                      </div>
                      <p className="text-sm text-[#1F2421] whitespace-pre-line">{inq.message}</p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          maxLength={VALIDATION_CONSTRAINTS.INQUIRY.ADMIN_NOTE_MAX}
                          value={replyDrafts[inq.id] ?? inq.adminNote ?? ''}
                          onChange={(e) =>
                            setReplyDrafts({ ...replyDrafts, [inq.id]: e.target.value })
                          }
                          placeholder="성도에게 보여줄 답변 메모를 입력하세요"
                          className="flex-1 px-3 py-2 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleRespondInquiry(inq)}
                          className="px-4 py-2 bg-[#1D4B38] text-[#FAF8F4] text-xs font-semibold rounded-lg whitespace-nowrap"
                        >
                          답변 저장
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
