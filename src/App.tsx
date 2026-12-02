import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import { AccountDrawer } from './components/AccountDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NewsDetailModal } from './components/NewsDetailModal';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { HomePage } from './components/pages/HomePage';
import { MinistriesPage } from './components/pages/MinistriesPage';
import { NewsPage } from './components/pages/NewsPage';
import { WorshipPage } from './components/pages/WorshipPage';
import {
  DEFAULT_CHURCH_SETTINGS,
  DEFAULT_NEWS,
  DEFAULT_SERMONS,
} from './data/defaultContent';
import {
  ADMIN_EMAIL,
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from './firebase';
import {
  ChurchSettings,
  ContactInquiry,
  InquiryCategory,
  MinistryKey,
  NewsItem,
  PageId,
  SermonResource,
  UserPrivateProfile,
} from './types/church';

function MannaChurchApp() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedMinistry, setSelectedMinistry] = useState<MinistryKey>('worship');
  const [contactInitialCategory, setContactInitialCategory] =
    useState<InquiryCategory>('새가족 방문');
  const [activeNewsModal, setActiveNewsModal] = useState<NewsItem | null>(null);
  const [accountDrawerOpen, setAccountDrawerOpen] = useState(false);

  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  // Firestore data state
  const [churchSettings, setChurchSettings] = useState<ChurchSettings>(DEFAULT_CHURCH_SETTINGS);
  const [firestoreNews, setFirestoreNews] = useState<NewsItem[]>([]);
  const [firestoreSermons, setFirestoreSermons] = useState<SermonResource[]>([]);
  const [privateProfile, setPrivateProfile] = useState<UserPrivateProfile | null>(null);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  // Sync URL hash for clean back/forward navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (['home', 'about', 'worship', 'ministries', 'news', 'contact'].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
  };

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setPrivateProfile(null);
        setInquiries([]);
      }
    });
    return () => unsub();
  }, []);

  // Public Firestore listeners: settings, news, sermons
  useEffect(() => {
    const unsubSettings = onSnapshot(
      doc(db, 'settings', 'church'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as ChurchSettings;
          setChurchSettings({ ...DEFAULT_CHURCH_SETTINGS, ...data });
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, 'settings/church')
    );

    const unsubNews = onSnapshot(
      collection(db, 'news'),
      (snap) => {
        const items: NewsItem[] = [];
        snap.forEach((docSnap) => {
          items.push(docSnap.data() as NewsItem);
        });
        setFirestoreNews(items);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'news')
    );

    const unsubSermons = onSnapshot(
      collection(db, 'sermons'),
      (snap) => {
        const items: SermonResource[] = [];
        snap.forEach((docSnap) => {
          items.push(docSnap.data() as SermonResource);
        });
        setFirestoreSermons(items);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'sermons')
    );

    return () => {
      unsubSettings();
      unsubNews();
      unsubSermons();
    };
  }, []);

  // Protected Firestore listeners (only attach when authReady && user)
  useEffect(() => {
    if (!authReady || !user) return;

    const profilePath = `users/${user.uid}/private/profile`;
    const unsubProfile = onSnapshot(
      doc(db, 'users', user.uid, 'private', 'profile'),
      (snap) => {
        if (snap.exists()) {
          setPrivateProfile(snap.data() as UserPrivateProfile);
        } else {
          setPrivateProfile(null);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, profilePath)
    );

    const inquiriesQuery = isAdmin
      ? collection(db, 'inquiries')
      : query(collection(db, 'inquiries'), where('userId', '==', user.uid));

    const unsubInquiries = onSnapshot(
      inquiriesQuery,
      (snap) => {
        const list: ContactInquiry[] = [];
        snap.forEach((docSnap) => {
          list.push(docSnap.data() as ContactInquiry);
        });
        list.sort((a, b) => b.id.localeCompare(a.id));
        setInquiries(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'inquiries')
    );

    return () => {
      unsubProfile();
      unsubInquiries();
    };
  }, [authReady, user, isAdmin]);

  const handleSignIn = async (): Promise<User | null> => {
    setAuthNotice(null);
    try {
      const cred = await signInWithGoogle();
      return cred.user;
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (!msg.includes('popup-closed-by-user')) {
        setAuthNotice('Google 로그인 중 문제가 발생했습니다. 팝업 허용 여부를 확인해 주세요.');
      }
      return null;
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setAccountDrawerOpen(false);
  };

  const combinedNews = useMemo(() => {
    return firestoreNews.length > 0 ? firestoreNews : DEFAULT_NEWS;
  }, [firestoreNews]);

  const combinedSermons = useMemo(() => {
    return firestoreSermons.length > 0 ? firestoreSermons : DEFAULT_SERMONS;
  }, [firestoreSermons]);

  const myInquiries = useMemo(() => {
    if (!user) return [];
    return inquiries.filter((i) => i.userId === user.uid);
  }, [inquiries, user]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1F2421]">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        user={user}
        isAdmin={isAdmin}
        onSignIn={handleSignIn}
        onOpenAccount={() => setAccountDrawerOpen(true)}
      />

      {authNotice && (
        <div className="bg-[#FDF2F0] border-b border-[#B84A39]/30 px-4 py-2.5 text-center text-xs text-[#8F3527]">
          {authNotice}
        </div>
      )}

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            settings={churchSettings}
            newsItems={combinedNews}
            sermons={combinedSermons}
            onNavigate={navigateTo}
            onSelectMinistry={(key) => setSelectedMinistry(key)}
            onOpenNewsItem={(item) => setActiveNewsModal(item)}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'worship' && (
          <WorshipPage
            settings={churchSettings}
            sermons={combinedSermons}
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'ministries' && (
          <MinistriesPage
            selectedMinistry={selectedMinistry}
            onSelectMinistry={setSelectedMinistry}
            onNavigateWithInquiry={(page, category) => {
              if (category) setContactInitialCategory(category);
              navigateTo(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'news' && (
          <NewsPage
            newsItems={combinedNews}
            onOpenNewsItem={(item) => setActiveNewsModal(item)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            settings={churchSettings}
            user={user}
            initialCategory={contactInitialCategory}
            myInquiries={myInquiries}
            onSignIn={handleSignIn}
          />
        )}
      </main>

      <Footer settings={churchSettings} onNavigate={navigateTo} />

      <NewsDetailModal item={activeNewsModal} onClose={() => setActiveNewsModal(null)} />

      {user && (
        <AccountDrawer
          open={accountDrawerOpen}
          onClose={() => setAccountDrawerOpen(false)}
          user={user}
          isAdmin={isAdmin}
          profile={privateProfile}
          settings={churchSettings}
          myInquiries={myInquiries}
          allInquiries={inquiries}
          firestoreNews={firestoreNews}
          firestoreSermons={firestoreSermons}
          onSignOut={handleSignOut}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MannaChurchApp />
    </ErrorBoundary>
  );
}
