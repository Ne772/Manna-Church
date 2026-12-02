export type PageId = 'home' | 'about' | 'worship' | 'ministries' | 'news' | 'contact';

export type MinistryKey = 'worship' | 'education' | 'mission' | 'community';

export type NewsCategory = '소식' | '행사' | '주보';

export type InquiryCategory = '새가족 방문' | '예배·사역 문의' | '기도제목' | '기타 문의';

export type InquiryStatus = 'pending' | 'responded';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VALIDATION_CONSTRAINTS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  DATE_PATTERN: /^\d{4}-\d{2}-\d{2}$/,
  MAX_ID_LEN: 128,
  USER_PROFILE: {
    DISPLAY_NAME_MIN: 1,
    DISPLAY_NAME_MAX: 100,
    EMAIL_MAX: 200,
    PHONE_MAX: 30,
  },
  SETTINGS: {
    WORSHIP_TIME_MAX: 120,
    WORSHIP_PLACE_MAX: 200,
    ADDRESS_MAX: 250,
    PHONE_MAX: 50,
    EMAIL_MAX: 120,
    TRANSIT_MAX: 500,
    PARKING_MAX: 500,
    WELCOME_MAX: 300,
  },
  NEWS: {
    TITLE_MAX: 150,
    SUMMARY_MAX: 400,
    CONTENT_MAX: 4000,
    DATE_MAX: 20,
    LOCATION_MAX: 150,
    SCRIPTURE_MAX: 120,
    PREACHER_MAX: 80,
  },
  SERMON: {
    TITLE_MAX: 150,
    SCRIPTURE_MAX: 120,
    PREACHER_MAX: 80,
    DATE_MAX: 20,
    SUMMARY_MAX: 1000,
    VIDEO_URL_MAX: 300,
    GUIDE_MAX: 1500,
  },
  INQUIRY: {
    NAME_MAX: 80,
    CONTACT_MIN: 2,
    CONTACT_MAX: 120,
    MESSAGE_MIN: 2,
    MESSAGE_MAX: 2000,
    ADMIN_NOTE_MAX: 500,
  },
} as const;

export interface ChurchSettings {
  worshipTime: string;
  worshipPlace: string;
  address: string;
  phone: string;
  email: string;
  transitInfo?: string;
  parkingInfo?: string;
  welcomeMessage?: string;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface NewsItem {
  id: string;
  category: NewsCategory;
  title: string;
  summary: string;
  content: string;
  date: string;
  location?: string;
  scripture?: string;
  preacher?: string;
  authorId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isSample?: boolean;
}

export interface SermonResource {
  id: string;
  title: string;
  scripture: string;
  preacher: string;
  date: string;
  summary: string;
  videoUrl?: string;
  discussionGuide?: string;
  authorId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  isSample?: boolean;
}

export interface ContactInquiry {
  id: string;
  userId: string;
  name: string;
  contact: string;
  category: InquiryCategory;
  message: string;
  status: InquiryStatus;
  adminNote?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserPrivateProfile {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
