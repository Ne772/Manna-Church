/**
 * Phase 0 Security TDD Specification Tests for Manna Church Firestore Rules.
 * Designed to verify all Dirty Dozen payloads against @firebase/rules-unit-testing when run with the Firestore emulator.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Inquiry Create',
    collectionPath: 'inquiries/inq_1',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      id: 'inq_1',
      userId: 'user_a',
      name: '홍길동',
      contact: '010-1234-5678',
      category: '새가족 방문',
      message: '이번 주일 예배에 참석하고 싶습니다.',
      status: 'pending',
      isAdmin: true,
    },
  },
  {
    id: 2,
    name: 'Identity Spoofing on Inquiry Create',
    collectionPath: 'inquiries/inq_2',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      id: 'inq_2',
      userId: 'user_b',
      name: '홍길동',
      contact: '010-1234-5678',
      category: '새가족 방문',
      message: '방문 신청합니다.',
      status: 'pending',
    },
  },
  {
    id: 3,
    name: 'Status Shortcutting on Inquiry Create',
    collectionPath: 'inquiries/inq_3',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      id: 'inq_3',
      userId: 'user_a',
      name: '홍길동',
      contact: '010-1234-5678',
      category: '기도제목',
      message: '기도 부탁드립니다.',
      status: 'responded',
    },
  },
  {
    id: 4,
    name: 'Client Timestamp Forgery',
    collectionPath: 'inquiries/inq_4',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      id: 'inq_4',
      userId: 'user_a',
      name: '홍길동',
      contact: '010-1234-5678',
      category: '기타 문의',
      message: '문의드립니다.',
      status: 'pending',
      createdAt: '2020-01-01T00:00:00Z',
    },
  },
  {
    id: 5,
    name: 'Admin Email Spoofing (Unverified Email)',
    collectionPath: 'settings/church',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: {
      worshipTime: '해킹된 시간',
    },
  },
  {
    id: 6,
    name: 'Unauthorized Public Settings Tampering',
    collectionPath: 'settings/church',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: {
      worshipPlace: '임의 변경',
    },
  },
  {
    id: 7,
    name: 'PII Blanket List Query on Inquiries',
    collectionPath: 'inquiries',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Cross-User Private Profile Read',
    collectionPath: 'users/user_b/private/profile',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Path Variable ID Poisoning',
    collectionPath: 'news/invalid id with spaces!',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Volumetric String Exhaustion (>2000 chars)',
    collectionPath: 'inquiries/inq_10',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      id: 'inq_10',
      userId: 'user_a',
      name: '홍길동',
      contact: '010-1234-5678',
      category: '기타 문의',
      message: 'a'.repeat(5000),
      status: 'pending',
    },
  },
  {
    id: 11,
    name: 'Terminal State Tampering by Non-Admin',
    collectionPath: 'inquiries/inq_11',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: {
      status: 'responded',
    },
  },
  {
    id: 12,
    name: 'Immortal Field Mutation (userId / createdAt)',
    collectionPath: 'inquiries/inq_12',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: {
      userId: 'user_other',
    },
  },
];
