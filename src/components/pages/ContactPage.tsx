import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Car, CheckCircle2, Mail, MapPin, Phone, Send, Train } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../firebase';
import {
  ChurchSettings,
  ContactInquiry,
  InquiryCategory,
  VALIDATION_CONSTRAINTS,
} from '../../types/church';

interface ContactPageProps {
  settings: ChurchSettings;
  user: User | null;
  initialCategory?: InquiryCategory;
  myInquiries: ContactInquiry[];
  onSignIn: () => Promise<User | null>;
}

const CATEGORIES: InquiryCategory[] = [
  '새가족 방문',
  '예배·사역 문의',
  '기도제목',
  '기타 문의',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  settings,
  user,
  initialCategory = '새가족 방문',
  myInquiries,
  onSignIn,
}) => {
  const [name, setName] = useState(user?.displayName || '');
  const [contact, setContact] = useState(user?.email || '');
  const [category, setCategory] = useState<InquiryCategory>(initialCategory);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (user) {
      if (!name) setName(user.displayName || '');
      if (!contact) setContact(user.email || '');
    }
  }, [user]);

  const validateForm = (trimmedName: string, trimmedContact: string, trimmedMsg: string) => {
    if (trimmedName.length < 1 || trimmedName.length > VALIDATION_CONSTRAINTS.INQUIRY.NAME_MAX) {
      return `이름을 1자 이상 ${VALIDATION_CONSTRAINTS.INQUIRY.NAME_MAX}자 이하로 입력해 주세요.`;
    }
    if (
      trimmedContact.length < VALIDATION_CONSTRAINTS.INQUIRY.CONTACT_MIN ||
      trimmedContact.length > VALIDATION_CONSTRAINTS.INQUIRY.CONTACT_MAX
    ) {
      return `이메일 또는 연락처를 ${VALIDATION_CONSTRAINTS.INQUIRY.CONTACT_MIN}자 이상 ${VALIDATION_CONSTRAINTS.INQUIRY.CONTACT_MAX}자 이하로 입력해 주세요.`;
    }
    if (
      trimmedMsg.length < VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MIN ||
      trimmedMsg.length > VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MAX
    ) {
      return `문의 내용을 ${VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MIN}자 이상 ${VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MAX}자 이하로 입력해 주세요.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setSubmittedId(null);

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    const err = validateForm(trimmedName, trimmedContact, trimmedMessage);
    if (err) {
      setValidationError(err);
      return;
    }

    setSubmitting(true);
    try {
      let activeUser = user;
      if (!activeUser) {
        activeUser = await onSignIn();
        if (!activeUser) {
          setValidationError('문의를 접수하려면 Google 계정 인증이 필요합니다.');
          setSubmitting(false);
          return;
        }
      }

      const inquiryId = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const inquiryPath = `inquiries/${inquiryId}`;

      try {
        await setDoc(doc(db, 'inquiries', inquiryId), {
          id: inquiryId,
          userId: activeUser.uid,
          name: trimmedName,
          contact: trimmedContact,
          category,
          message: trimmedMessage,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.CREATE, inquiryPath);
      }

      setSubmittedId(inquiryId);
      setMessage('');
    } catch (err) {
      setValidationError(
        err instanceof Error ? err.message : '문의 접수 중 오류가 발생했습니다. 다시 시도해 주세요.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF8F4]">
      {/* Page Header */}
      <section className="bg-[#F2ECE1] border-b border-[#E2DACB] py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#6D4C3D]">CONTACT</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1F2421]">
            오시는 길 · 방문 및 문의하기
          </h1>
          <p className="text-base text-[#575B56] max-w-2xl leading-relaxed">
            처음 방문하시는 분들의 질문, 새가족 방문 신청, 사역 참여, 기도제목까지 편하게 남겨주세요.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Address, Contact Info, Map & Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
                교회 주소 및 연락처
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1D4B38] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold text-[#6D4C3D]">주소</dt>
                    <dd className="text-[#1F2421] font-medium mt-0.5">{settings.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1D4B38] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold text-[#6D4C3D]">연락처</dt>
                    <dd className="text-[#1F2421] font-medium mt-0.5 tabular-nums">
                      {settings.phone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#1D4B38] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs font-semibold text-[#6D4C3D]">이메일</dt>
                    <dd className="text-[#1F2421] font-medium mt-0.5">{settings.email}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-[#1F2421]">
                오시는 길
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-[#1D4B38] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#6D4C3D]">대중교통 안내</p>
                    <p className="text-[#575B56] leading-relaxed mt-0.5 whitespace-pre-line">
                      {settings.transitInfo &&
                      settings.transitInfo !==
                        '가까운 대중교통 노선 및 도보 안내는 장소 확정 후 자세히 업데이트될 예정입니다.'
                        ? settings.transitInfo
                        : '가까운 대중교통 노선 및 도보 안내는\n확인 후 자세히 업데이트될 예정 입니다.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-[#1D4B38] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#6D4C3D]">주차 안내</p>
                    <p className="text-[#575B56] leading-relaxed mt-0.5">
                      {settings.parkingInfo}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Architectural Map Summary Box */}
              <div className="rounded-xl bg-[#F2ECE1] border border-[#E2DACB] p-5 space-y-2">
                <p className="text-xs font-semibold text-[#1D4B38]">예배 처소 위치 안내</p>
                <p className="text-sm font-medium text-[#1F2421]">{settings.worshipPlace}</p>
                <p className="text-xs text-[#575B56]">
                  예배 시간: {settings.worshipTime} · 주소: {settings.address}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Online Inquiry & Visit Registration Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#6D4C3D] mb-1">온라인 문의 · 방문 신청</p>
                <h2 className="font-editorial text-3xl font-semibold text-[#1F2421]">
                  따뜻하게 맞이하겠습니다
                </h2>
                <p className="text-sm text-[#575B56] mt-1.5 leading-relaxed">
                  이름과 연락처, 문의 내용을 남겨주시면 확인 후 정성껏 답변드리겠습니다.
                  <br />
                  Google 계정으로 로그인하시면 내 문의의 답변 상태를 계속 확인하실 수 있습니다.
                </p>
              </div>

              {submittedId && (
                <div
                  role="status"
                  className="bg-[#EEF5F0] border border-[#1D4B38]/30 rounded-xl p-4 flex items-start gap-3 text-sm text-[#1D4B38]"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">문의가 정상적으로 접수되었습니다.</p>
                    <p className="text-xs mt-1 text-[#2E5E49]">
                      확인 후 남겨주신 연락처로 안내드리며, 아래 ‘내가 남긴 문의 내역’에서도 진행 상태를 확인하실 수 있습니다.
                    </p>
                  </div>
                </div>
              )}

              {validationError && (
                <div
                  role="alert"
                  className="bg-[#FDF2F0] border border-[#B84A39]/30 rounded-xl p-4 text-sm text-[#8F3527]"
                >
                  {validationError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1F2421]"
                    >
                      이름 <span className="text-[#6D4C3D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.INQUIRY.NAME_MAX}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="성함을 입력해 주세요"
                      className="w-full px-4 py-2.5 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm text-[#1F2421] focus:outline-none focus:border-[#1D4B38]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-semibold text-[#1F2421]"
                    >
                      이메일 또는 연락처 <span className="text-[#6D4C3D]">*</span>
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      maxLength={VALIDATION_CONSTRAINTS.INQUIRY.CONTACT_MAX}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="020-000-000 또는 이메일"
                      className="w-full px-4 py-2.5 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm text-[#1F2421] focus:outline-none focus:border-[#1D4B38]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-[#1F2421]">문의 유형</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`px-3 py-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#1D4B38] text-[#FAF8F4] border-[#1D4B38]'
                              : 'bg-[#FAF8F4] text-[#575B56] border-[#E2DACB] hover:border-[#1D4B38]/50'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#1F2421]"
                    >
                      문의 내용 <span className="text-[#6D4C3D]">*</span>
                    </label>
                    <span className="text-xs text-[#8B867D] tabular-nums">
                      {message.length} / {VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MAX}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    maxLength={VALIDATION_CONSTRAINTS.INQUIRY.MESSAGE_MAX}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="예배 방문 예정일, 궁금한 점, 사역 문의 또는 기도제목을 자유롭게 적어주세요."
                    className="w-full px-4 py-3 bg-[#FAF8F4] border border-[#E2DACB] rounded-lg text-sm text-[#1F2421] leading-relaxed focus:outline-none focus:border-[#1D4B38]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#575B56]">
                    {user
                      ? `${user.displayName || user.email} 계정으로 안전하게 접수됩니다.`
                      : '제출 시 Google 계정 본인 확인 후 안전하게 저장됩니다.'}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1D4B38] hover:bg-[#163A2B] disabled:opacity-60 text-[#FAF8F4] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    {submitting
                      ? '접수 중...'
                      : user
                        ? '문의 접수하기'
                        : 'Google 로그인 후 문의 접수'}
                  </button>
                </div>
              </form>
            </div>

            {/* Signed-in user's submitted inquiries */}
            {user && (
              <div className="bg-white border border-[#E2DACB] rounded-2xl p-7 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2DACB] pb-3">
                  <h3 className="text-base font-semibold text-[#1F2421]">
                    내가 남긴 문의 내역 ({myInquiries.length})
                  </h3>
                  <span className="text-xs text-[#575B56]">{user.email}</span>
                </div>

                {myInquiries.length === 0 ? (
                  <p className="text-sm text-[#575B56] py-3">
                    아직 접수된 문의 내역이 없습니다.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E2DACB]">
                    {myInquiries.map((inq) => (
                      <div key={inq.id} className="py-4 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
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
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
