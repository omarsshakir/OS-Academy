import {
  ArrowLeftRight, AudioLines, BookOpen, Brain, ClipboardCheck, ClipboardList, Flame,
  GraduationCap, Hash, Headphones, Home, Languages, Layers, LayoutGrid, Library,
  MessagesSquare, Mic, Repeat, Settings as SettingsIcon, Star, TrendingUp, Type, Users,
  Waypoints,
} from 'lucide-react';
import { useSiteAuth } from '@/shared/auth/AuthProvider';
import { turkishPath } from '@/TurkishPath/router';
import { cx } from '@/TurkishPath/lib/utils';
import { useProgress } from '@/TurkishPath/state/ProgressContext';
import { useSettings } from '@/TurkishPath/state/SettingsContext';
import { useContent } from '@/TurkishPath/state/ContentContext';
import { LEVEL_CODE } from '@/TurkishPath/components/ui/Primitives';
import { NavGroup, NavItem, PlatformIdentity } from '@/shared/layout/SidebarNav';

/**
 * TurkishPath's navigation, drawn with the OS Academy sidebar.
 *
 * The structure is TurkishPath's own — Learn, Practice, the level journey,
 * Progress, and the teacher area — with every label in Turkish and its
 * translation in the student's support language (Arabic or Sorani Kurdish).
 */

interface Item {
  to: string;
  label: string;
  labelAr: string;
  labelKu: string;
  icon: typeof Home;
  end?: boolean;
}

interface Group {
  title: string;
  titleAr: string;
  titleKu: string;
  items: Item[];
}

const GROUPS: Group[] = [
  {
    title: 'Öğren',
    titleAr: 'تعلّم',
    titleKu: 'فێربە',
    items: [
      { to: '/', label: 'Panel', labelAr: 'لوحة التحكم', labelKu: 'داشبۆرد', icon: Home, end: true },
      { to: '/alphabet', label: 'Alfabe', labelAr: 'الأبجدية', labelKu: 'ئەلفوبێ', icon: Type },
      { to: '/syllables', label: 'Heceler', labelAr: 'المقاطع والنطق', labelKu: 'برگە و دەربڕین', icon: AudioLines },
      { to: '/numbers', label: 'Sayılar', labelAr: 'الأرقام', labelKu: 'ژمارەکان', icon: Hash },
      { to: '/vocabulary', label: 'Kelimeler', labelAr: 'المفردات', labelKu: 'وشەکان', icon: BookOpen },
      { to: '/themes', label: 'Konu Başlıkları', labelAr: 'الأبواب الموضوعية', labelKu: 'بابەتەکان', icon: LayoutGrid },
      { to: '/grammar', label: 'Dilbilgisi', labelAr: 'القواعد', labelKu: 'ڕێزمان', icon: Layers },
      { to: '/sentences', label: 'Cümleler', labelAr: 'الجمل', labelKu: 'ڕستەکان', icon: Waypoints },
      { to: '/conversations', label: 'Konuşmalar', labelAr: 'المحادثات', labelKu: 'گفتوگۆکان', icon: MessagesSquare },
      { to: '/connections', label: 'Arapça Bağlantılar', labelAr: 'الصلات مع العربية', labelKu: 'پەیوەندی عەرەبی', icon: ArrowLeftRight },
      { to: '/arabic-origin', label: 'Arapça Kökenliler', labelAr: 'الكلمات عربية الأصل', labelKu: 'وشە عەرەبی ڕەگەکان', icon: Languages },
    ],
  },
  {
    title: 'Alıştırma',
    titleAr: 'تدرّب',
    titleKu: 'ڕاهێنان',
    items: [
      { to: '/review', label: 'Bugünün Tekrarı', labelAr: 'مراجعة اليوم', labelKu: 'پێداچوونەوەی ئەمڕۆ', icon: Repeat },
      { to: '/practice/listening', label: 'Dinleme', labelAr: 'الاستماع', labelKu: 'گوێگرتن', icon: Headphones },
      { to: '/practice/speaking', label: 'Konuşma', labelAr: 'التحدّث', labelKu: 'قسەکردن', icon: Mic },
      { to: '/practice/connections', label: 'Bağlantı Alıştırması', labelAr: 'تدريب الصلات', labelKu: 'ڕاهێنانی پەیوەندی', icon: ArrowLeftRight },
      { to: '/practice/origin', label: 'Köken Alıştırması', labelAr: 'تدريب أصل الكلمات', labelKu: 'ڕاهێنانی ڕەچەڵەک', icon: Languages },
      { to: '/practice/numbers', label: 'Sayı Alıştırması', labelAr: 'تدريب الأرقام', labelKu: 'ڕاهێنانی ژمارە', icon: Hash },
      { to: '/practice/vocabulary', label: 'Kelime Alıştırması', labelAr: 'تدريب المفردات', labelKu: 'ڕاهێنانی وشە', icon: Brain },
      { to: '/practice/grammar', label: 'Dilbilgisi Alıştırması', labelAr: 'تدريب القواعد', labelKu: 'ڕاهێنانی ڕێزمان', icon: ClipboardList },
      { to: '/exams', label: 'Sınavlar', labelAr: 'الامتحانات', labelKu: 'تاقیکردنەوەکان', icon: ClipboardCheck },
    ],
  },
];

const resolve = (to: string) => turkishPath(to) as string;

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { lang, teacherMode } = useSettings();
  const progress = useProgress();
  const { levels, levelProgress } = useContent();
  const { isAdmin } = useSiteAuth('turkish');

  const translate = (item: Item) => (lang === 'ar' ? item.labelAr : item.labelKu);
  const translateGroup = (group: Group) => (lang === 'ar' ? group.titleAr : group.titleKu);
  const langCode = lang === 'ar' ? 'ar' : 'ckb';

  return (
    <>
      <PlatformIdentity
        platform="turkish"
        name="TurkishPath"
        subtitle="Türkçe Öğren · A1 → C1+"
        to="/turkish"
        onNavigate={onNavigate}
      />

      {GROUPS.map((group) => (
        <NavGroup key={group.title} title={group.title} aside={translateGroup(group)} asideLang={langCode}>
          {group.items.map((item) => (
            <NavItem
              key={item.to}
              to={resolve(item.to)}
              end={item.end}
              icon={<item.icon size={17} />}
              label={item.label}
              lang="tr"
              aside={translate(item)}
              asideLang={langCode}
              onNavigate={onNavigate}
            />
          ))}
        </NavGroup>
      ))}

      {/* The journey: six levels, each with its unlock state and progress. */}
      <NavGroup title="Seviyeler" aside={lang === 'ar' ? 'المستويات' : 'ئاستەکان'} asideLang={langCode}>
        {levels.map((level) => {
          const unlocked = progress.isLevelUnlocked(level.id, teacherMode);
          return (
            <NavItem
              key={level.id}
              to={resolve(`/levels/${level.id}`)}
              icon={(
                <span
                  className={cx(
                    'grid h-6 w-8 place-items-center rounded-md bg-gradient-to-br font-mono text-[10px] font-bold text-white ring-1 ring-inset ring-white/20',
                    level.gradient,
                    !unlocked && 'grayscale',
                  )}
                >
                  {LEVEL_CODE[level.id]}
                </span>
              )}
              label={level.name}
              lang="tr"
              meta={unlocked ? `${levelProgress(level.id)}%` : undefined}
              locked={!unlocked}
              onNavigate={onNavigate}
            />
          );
        })}
      </NavGroup>

      <NavGroup title="İlerleme" aside={lang === 'ar' ? 'التقدّم' : 'پێشکەوتن'} asideLang={langCode}>
        <NavItem
          to={resolve('/progress')}
          icon={<TrendingUp size={17} />}
          label="İlerlemem"
          lang="tr"
          aside={lang === 'ar' ? 'تقدّمي' : 'پێشکەوتنم'}
          asideLang={langCode}
          onNavigate={onNavigate}
        />
        <NavItem
          to={resolve('/favorites')}
          icon={<Star size={17} />}
          label="Favoriler"
          lang="tr"
          badge={progress.favoriteWords.length || undefined}
          aside={lang === 'ar' ? 'المفضّلة' : 'دڵخوازەکان'}
          asideLang={langCode}
          onNavigate={onNavigate}
        />
        <NavItem
          to={resolve('/settings')}
          icon={<SettingsIcon size={17} />}
          label="Ayarlar"
          lang="tr"
          aside={lang === 'ar' ? 'الإعدادات' : 'ڕێکخستنەکان'}
          asideLang={langCode}
          onNavigate={onNavigate}
        />
      </NavGroup>

      {teacherMode && (
        <NavGroup title="Öğretmen" aside={lang === 'ar' ? 'المعلّم' : 'مامۆستا'} asideLang={langCode}>
          <NavItem
            to={resolve('/admin')}
            icon={<GraduationCap size={17} />}
            label="Yönetim Paneli"
            lang="tr"
            aside={lang === 'ar' ? 'لوحة الإدارة' : 'پانێڵی بەڕێوەبردن'}
            asideLang={langCode}
            onNavigate={onNavigate}
          />
        </NavGroup>
      )}

      {isAdmin && (
        <NavGroup title="Hesaplar" aside={lang === 'ar' ? 'الحسابات' : 'هەژمارەکان'} asideLang={langCode}>
          <NavItem
            to="/turkish/accounts"
            icon={<Users size={17} />}
            label="Hesap Yönetimi"
            lang="tr"
            aside={lang === 'ar' ? 'إدارة الحسابات' : 'بەڕێوەبردنی هەژمارەکان'}
            asideLang={langCode}
            onNavigate={onNavigate}
          />
          <NavItem
            to="/turkish/exam-bank"
            icon={<Library size={17} />}
            label="Soru Bankası"
            lang="tr"
            aside={lang === 'ar' ? 'بنوك الأسئلة' : 'بانکی پرسیارەکان'}
            asideLang={langCode}
            onNavigate={onNavigate}
          />
        </NavGroup>
      )}

      <StreakPanel streak={progress.streak} lang={lang} />
    </>
  );
}

/**
 * The streak, framed as evidence rather than a game score: a number and one
 * line about why consistency matters — in the student's own language.
 */
function StreakPanel({ streak, lang }: { streak: number; lang: 'ar' | 'ku' }) {
  return (
    <div className="mt-auto pt-5">
      <div className="os-identity" style={{ display: 'block' }}>
        <div className="flex items-center justify-between gap-2">
          <span className="os-label">Günlük seri</span>
          <Flame size={15} style={{ color: 'var(--os-turkish-2)' }} aria-hidden />
        </div>
        <p className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-3xl font-extrabold tabular-nums" style={{ color: 'var(--os-text)' }}>{streak}</span>
          <span className="os-hint">gün</span>
        </p>
        <p
          className={cx('mt-1.5 text-[12px] leading-relaxed', lang === 'ar' ? 'ar-text' : 'ku-text')}
          style={{ color: 'var(--os-text-muted)' }}
          lang={lang === 'ar' ? 'ar' : 'ckb'}
          dir="rtl"
        >
          {lang === 'ar'
            ? 'ادرس كل يوم ولو قليلاً — الاستمرار أهم من الكم.'
            : 'هەموو ڕۆژێک بخوێنە با کەمیش بێت — بەردەوامی گرنگترە لە بڕ.'}
        </p>
      </div>
    </div>
  );
}
