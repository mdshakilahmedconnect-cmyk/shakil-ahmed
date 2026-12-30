import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  Clapperboard,
  GraduationCap,
  Loader2,
  Mail,
  Menu,
  Phone,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { ChatDotsGlyph, MessengerGlyph, SkillIcon, WhatsAppGlyph } from './components/SkillIcon';
import {
  ALL_WORK_CATEGORY_ORDER,
  ALL_WORK_PREVIEW_LIMITS,
  EDUCATION,
  EXPERIENCE,
  FOOTER_EXPLORE,
  FOOTER_WORK,
  INITIAL_PROJECTS,
  NAV_LINKS,
  ORGANIZATIONS,
  PROFILE,
  SERVICES,
  SHEET_URL,
  SKILL_GROUPS,
  SUBBAR_CATEGORIES,
  TRAINING,
  getFacebookVideoEmbedUrl,
  getGoogleDriveId,
  getYouTubeId,
  isSafeHttpsUrl,
  parseCsv,
  type ProjectItem,
} from './data/portfolio';

interface ActiveVideoState {
  project: ProjectItem;
  videoId: string | null;
  driveVideoId: string | null;
  facebookEmbedUrl: string | null;
  thumbSrc: string | null;
}

export default function App() {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeSubbar, setActiveSubbar] = useState<string>('');
  const [activeVideo, setActiveVideo] = useState<ActiveVideoState | null>(null);
  const [modalMediaReady, setModalMediaReady] = useState<boolean>(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [contactMenuOpen, setContactMenuOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeVideo]);

  useEffect(() => {
    if (!SHEET_URL) return;

    let cancelled = false;
    fetch(SHEET_URL)
      .then((res) => res.text())
      .then((text) => {
        if (cancelled) return;
        const parsed = parseCsv(text)
          .slice(1)
          .filter((row) => row[0])
          .map(
            ([title = '', category = '', role = '', link = '', description = '']): ProjectItem => ({
              title,
              category,
              role,
              link,
              description,
            })
          );
        if (parsed.length > 0) {
          setProjects(parsed);
          setActiveCategory('All');
        }
      })
      .catch(() => {
        // Keep fallback project list silently if sheet fetch fails
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set([...SUBBAR_CATEGORIES, ...projects.map((item) => item.category)])
    );
    return ['All', ...unique];
  }, [projects]);

  const groupedAllProjects = useMemo(() => {
    const groups = new Map<string, ProjectItem[]>();
    for (const item of projects) {
      const list = groups.get(item.category);
      if (list) {
        list.push(item);
      } else {
        groups.set(item.category, [item]);
      }
    }

    const rank = (category: string) => {
      const idx = ALL_WORK_CATEGORY_ORDER.indexOf(category);
      return idx === -1 ? ALL_WORK_CATEGORY_ORDER.length : idx;
    };

    return Array.from(groups.entries())
      .sort(([catA], [catB]) => rank(catA) - rank(catB))
      .map(([category, items]) => {
        const limit = ALL_WORK_PREVIEW_LIMITS[category];
        const visible = typeof limit === 'number' ? items.slice(0, limit) : items;
        return { category, visible, total: items.length };
      });
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return groupedAllProjects.flatMap((group) => group.visible);
    }
    return projects.filter((item) => item.category === activeCategory);
  }, [activeCategory, groupedAllProjects, projects]);

  const handleCategorySelect = (category: string, scrollToWork = false) => {
    setActiveCategory(category);
    setActiveSubbar(category === 'All' ? '' : category);
    if (scrollToWork) {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubbarSelect = (category: string) => {
    handleCategorySelect(category);
  };

  const renderProjectCard = (project: ProjectItem, index: number) => {
    const videoId = getYouTubeId(project.link);
    const driveVideoId =
      !project.video &&
      (!project.image || project.category === 'Motion and Head Talking')
        ? getGoogleDriveId(project.link)
        : null;
    const facebookEmbedUrl =
      !project.video && !project.image && !videoId && !driveVideoId
        ? getFacebookVideoEmbedUrl(project.link)
        : null;
    const showExternalLink =
      !project.video &&
      !videoId &&
      !driveVideoId &&
      !facebookEmbedUrl &&
      isSafeHttpsUrl(project.link);

    const isVideoCard = Boolean(project.video || videoId || driveVideoId || facebookEmbedUrl);
    const isCustomDriveCover = Boolean(driveVideoId && project.image);
    const cardKey = `${project.category}-${project.title}-${index}`;

    const autoThumbUrl = project.image
      ? project.image
      : videoId
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : driveVideoId
          ? `https://drive.google.com/thumbnail?id=${driveVideoId}&sz=w800`
          : null;
    const thumbSrc = autoThumbUrl && !failedThumbs[cardKey] ? autoThumbUrl : null;

    const handleOpenVideo = () => {
      setModalMediaReady(false);
      setActiveVideo({ project, videoId, driveVideoId, facebookEmbedUrl, thumbSrc });
    };

    return (
      <article
        key={cardKey}
        className="flex h-full flex-col overflow-hidden rounded-[12px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.09] via-[#0c2631]/70 to-[#06141b]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
      >
        {isVideoCard ? (
          <button
            type="button"
            onClick={handleOpenVideo}
            aria-label={`Play ${project.title}`}
            className="group relative block aspect-video w-full cursor-pointer overflow-hidden border-0 bg-[#051218] p-0 text-left"
          >
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt={project.title}
                loading="lazy"
                onError={() =>
                  setFailedThumbs((prev) => ({ ...prev, [cardKey]: true }))
                }
                className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.18),rgba(5,18,24,1)_72%)] px-[8px] text-center sm:px-[16px]">
                <span className="mt-[46px] text-[10px] font-semibold tracking-[0.05em] text-[#9ec6d1] uppercase sm:mt-[64px] sm:text-[12px] sm:tracking-[0.06em]">
                  {facebookEmbedUrl ? 'Facebook Reel' : project.category}
                </span>
              </div>
            )}
            {isCustomDriveCover ? (
              <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25">
                <span className="absolute top-[32.8%] left-1/2 flex h-[18.5%] w-[15.2%] -translate-x-1/2 items-center justify-center rounded-[8px] border-[1.5px] border-cyan-200/80 bg-[#061820]/95 text-gold shadow-[0_0_24px_rgba(45,212,191,0.45)] transition-transform group-hover:scale-105 sm:rounded-[10px]">
                  <Play className="ml-[2px] h-[55%] w-[55%] fill-current" aria-hidden="true" />
                </span>
              </span>
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-cyan-200/70 bg-[#061820]/80 text-gold shadow-[0_0_20px_rgba(45,212,191,0.45)] backdrop-blur-sm transition-transform group-hover:scale-110 sm:h-[56px] sm:w-[56px] sm:shadow-[0_0_24px_rgba(45,212,191,0.45)]">
                  <Play className="ml-[2px] h-[16px] w-[16px] fill-current sm:ml-[3px] sm:h-[24px] sm:w-[24px]" aria-hidden="true" />
                </span>
              </span>
            )}
          </button>
        ) : project.image ? (
          <a
            href={isSafeHttpsUrl(project.link) ? project.link : project.image}
            target="_blank"
            rel="noopener noreferrer"
            className="block aspect-video w-full overflow-hidden bg-[#0a2029]/90"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="block h-full w-full object-contain"
            />
          </a>
        ) : (
          <div className="grid aspect-video w-full place-items-center bg-[#09212b] text-gold">
            {project.category}
          </div>
        )}
        <div className="flex flex-1 flex-col p-[10px] sm:p-[16px]">
          <h3 className="mb-[5px] break-words font-display text-[0.83rem] font-bold leading-[1.25] text-white sm:mb-[8px] sm:text-[1.12em] sm:leading-[1.2]">
            {project.title}
          </h3>
          {project.description && (
            <p className="mb-[6px] text-[12px] leading-[1.35] text-[#c7dde4] sm:mb-[8px] sm:text-[15px]">{project.description}</p>
          )}
          <p className="mt-auto border-t border-cyan-100/15 pt-[6px] text-[11px] leading-[1.3] text-[#d6edf3] sm:pt-[10px] sm:text-[14px]">
            <b className="text-gold">My role: </b>
            {project.role}
          </p>
          {showExternalLink && !project.image && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[12px] mr-[8px] mb-[8px] inline-block self-start rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[22px] py-[11px] font-semibold text-[#04161e] no-underline"
            >
              View work
            </a>
          )}
        </div>
      </article>
    );
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip text-ink">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-[20] border-b border-cyan-200/15 bg-[#051218]/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1100px] items-center gap-[10px] px-[16px] py-[10px] md:gap-[22px] md:px-[20px] md:py-[12px]">
          <img
            src={PROFILE.avatar}
            alt=""
            className="h-[42px] w-[42px] shrink-0 rounded-full border border-cyan-200/40 object-cover shadow-[0_0_16px_rgba(94,234,212,0.2)] md:h-[52px] md:w-[52px]"
          />
          <div className="mr-auto min-w-0 leading-[1.25]">
            <b className="block truncate text-[15px] text-white md:text-[18px]">{PROFILE.name}</b>
            <span className="block truncate text-[11px] text-gold md:text-[13px]">{PROFILE.roleLine}</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-[22px] md:flex">
            {NAV_LINKS.map((link) => {
              const Icon =
                link.href === '#services'
                  ? Clapperboard
                  : link.href === '#about'
                    ? Briefcase
                    : link.href === '#skills'
                      ? Sparkles
                      : Mail;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-[6px] text-[#d9edf2] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:text-gold"
                >
                  <Icon className="h-[15px] w-[15px] text-gold" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.whatsappUrl}
            className="hidden shrink-0 rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[22px] py-[11px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-opacity hover:opacity-90 md:inline-block"
          >
            WhatsApp me
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-cyan-200/30 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.14] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-[20px] w-[20px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[20px] w-[20px]" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav className="border-t border-cyan-100/15 bg-[#061820]/98 px-[16px] py-[12px] md:hidden">
            <div className="grid grid-cols-2 gap-[8px]">
              {NAV_LINKS.map((link) => {
                const Icon =
                  link.href === '#services'
                    ? Clapperboard
                    : link.href === '#about'
                      ? Briefcase
                      : link.href === '#skills'
                        ? Sparkles
                        : Mail;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-[8px] rounded-[8px] border border-cyan-100/15 bg-white/[0.04] px-[12px] py-[10px] text-[14px] font-medium text-[#e6f5f9] no-underline hover:border-cyan-200/40 hover:bg-white/[0.10]"
                  >
                    <Icon className="h-[15px] w-[15px] shrink-0 text-gold" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
            <a
              href={PROFILE.whatsappUrl}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-[10px] block w-full rounded-[8px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[16px] py-[10px] text-center text-[14px] font-semibold text-[#04161e] no-underline"
            >
              WhatsApp me
            </a>
          </nav>
        )}

        {/* Category Sub-bar */}
        <div className="border-t border-cyan-100/10 bg-white/[0.02]">
          <div className="mx-auto flex max-w-[1100px] flex-nowrap items-center gap-[16px] overflow-x-auto whitespace-nowrap px-[16px] py-[9px] text-[13px] font-semibold md:gap-[22px] md:px-[20px] md:py-[12px] md:text-[14px]">
            <a
              href="#work"
              onClick={() => {
                setActiveCategory('All');
                setActiveSubbar('');
                setMobileMenuOpen(false);
              }}
              className={`inline-block no-underline transition-all duration-200 hover:-translate-y-0.5 hover:text-gold ${
                activeSubbar === '' ? 'text-white' : 'text-[#c2dce3]'
              }`}
            >
              Selected work
            </a>
            {SUBBAR_CATEGORIES.map((category) => (
              <a
                key={category}
                href="#work"
                onClick={() => {
                  handleSubbarSelect(category);
                  setMobileMenuOpen(false);
                }}
                className={`inline-block no-underline transition-all duration-200 hover:-translate-y-0.5 hover:text-gold ${
                  activeSubbar === category ? 'text-gold' : 'text-[#c2dce3]'
                }`}
              >
                {category}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-cyan-100/10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(45,212,191,0.18),transparent_55%),radial-gradient(ellipse_at_15%_20%,rgba(255,255,255,0.09),transparent_50%)] py-[28px] md:py-[56px]">
        <div className="mx-auto flex max-w-[1100px] flex-col-reverse items-center gap-[22px] px-[16px] md:flex-row md:justify-between md:gap-[40px] md:px-[20px]">
          <div className="w-full flex-[1_1_auto] rounded-[16px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0e2d39]/55 to-[#06171f]/75 p-[22px] text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-lg md:max-w-[580px] md:flex-[1_1_440px] md:rounded-[18px] md:p-[32px] md:text-left">
            <h1 className="font-display text-[clamp(2rem,8vw,4.4rem)] font-extrabold leading-[1.08] text-white uppercase">
              {PROFILE.firstLineName}
              <br />
              {PROFILE.secondLineName}
            </h1>
            <div className="mt-[4px] bg-gradient-to-r from-[#5eead4] via-[#67e8f9] to-white bg-clip-text font-display text-[clamp(1.35rem,5vw,2.8rem)] font-extrabold leading-[1.2] text-transparent">
              {PROFILE.heroAccent}
            </div>
            <h3 className="mt-[12px] mb-[8px] font-display text-[1rem] font-bold leading-[1.3] text-[#e6f6fa] md:mt-[18px] md:mb-[10px] md:text-[1.17em] md:leading-[1.15]">
              {PROFILE.roleLine}
            </h3>
            <p className="mb-[20px] flex items-center justify-center gap-[8px] text-[12.5px] font-medium leading-[1.45] text-[#b8dce5] md:mb-[26px] md:justify-start md:text-[14px]">
              <Award className="h-[16px] w-[16px] shrink-0 text-gold" aria-hidden="true" />
              <span>{PROFILE.heroTrainingLine}</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[10px] md:justify-start">
              <a
                href="#work"
                className="inline-block rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[20px] py-[10px] text-[14px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.3)] transition-opacity hover:opacity-90 md:px-[22px] md:py-[11px] md:text-[15px]"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="inline-block rounded-[6px] border border-cyan-200/35 bg-white/[0.06] px-[20px] py-[10px] text-[14px] font-semibold text-white no-underline backdrop-blur-sm transition-colors hover:bg-white/[0.14] md:px-[22px] md:py-[11px] md:text-[15px]"
              >
                Contact me
              </a>
            </div>
          </div>

          <div className="relative aspect-square w-[190px] shrink-0 rounded-full shadow-[0_0_50px_rgba(45,212,191,0.24)] before:absolute before:inset-0 before:rounded-full before:border-2 before:border-cyan-200/50 before:bg-gradient-to-br before:from-white/15 before:to-transparent before:content-[''] sm:w-[240px] md:m-auto md:w-[330px] lg:w-[390px]">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="absolute inset-[10px] h-[calc(100%-20px)] w-[calc(100%-20px)] rounded-full border-[6px] border-[#0a2631]/90 object-cover object-top shadow-[0_14px_40px_rgba(0,0,0,0.5)] md:inset-[18px] md:h-[calc(100%-36px)] md:w-[calc(100%-36px)] md:border-[10px]"
            />
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="scroll-mt-[105px] py-[40px] md:scroll-mt-[130px] md:py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <h2 className="mb-[18px] font-display text-[1.6rem] font-bold leading-[1.15] text-white md:mb-[24px] md:text-[2rem]">
            Services
          </h2>
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 md:gap-[28px] lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex flex-col overflow-hidden rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0d2a36]/65 to-[#06151c]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
              >
                <h3 className="border-b border-cyan-100/15 bg-gradient-to-r from-[#145361]/80 via-[#0e3946]/70 to-white/[0.08] px-[18px] py-[13px] font-display text-[1.08em] font-bold leading-[1.15] text-white md:px-[24px] md:py-[16px] md:text-[1.17em]">
                  {service.title}
                </h3>
                <div className="flex flex-1 flex-col p-[18px] md:p-[24px]">
                  <p className="text-[14px] text-[#c7dde4] md:text-[15px]">{service.description}</p>
                  <a
                    href="#contact"
                    className="mt-auto border-t border-cyan-100/15 pt-[12px] text-[13.5px] font-semibold text-gold no-underline hover:text-white md:text-[14px]"
                  >
                    Get in touch →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section id="work" className="scroll-mt-[105px] py-[40px] md:scroll-mt-[130px] md:py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <h2 className="mb-[18px] font-display text-[1.6rem] font-bold leading-[1.15] text-white md:mb-[24px] md:text-[2rem]">
            Selected work
          </h2>
          <div className="mb-[20px] flex gap-[8px] overflow-x-auto pb-[4px] md:mb-[24px]">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-[30px] border px-[14px] py-[6px] font-body text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5 md:px-[18px] md:py-[8px] md:text-[15px] ${
                    isActive
                      ? 'border-cyan-200/70 bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] text-[#04161e] shadow-[0_0_20px_rgba(45,212,191,0.3)]'
                      : 'border-cyan-100/25 bg-white/[0.06] text-[#d6edf3] backdrop-blur-sm hover:border-cyan-200/45 hover:bg-white/[0.12]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {activeCategory === 'All' ? (
            <div className="space-y-[32px] md:space-y-[44px]">
              {groupedAllProjects.map(({ category, visible, total }) => {
                const hasMore = visible.length < total;
                return (
                  <div key={category}>
                    <div className="mb-[12px] flex flex-wrap items-center justify-between gap-[10px] border-b border-cyan-100/15 pb-[8px] md:mb-[16px] md:pb-[10px]">
                      <h3 className="font-display text-[1.1rem] font-bold leading-[1.2] text-white md:text-[1.25rem]">
                        {category}
                        <span className="ml-[8px] text-[13px] font-medium text-[#8eb6c2] md:text-[14px]">
                          ({total})
                        </span>
                      </h3>
                      {hasMore && (
                        <button
                          type="button"
                          onClick={() => handleCategorySelect(category, true)}
                          className="inline-flex cursor-pointer items-center gap-[4px] bg-transparent p-0 text-[13px] font-semibold text-gold transition-colors hover:text-white md:text-[14px]"
                        >
                          <span>View all {total}</span>
                          <ChevronRight className="h-[15px] w-[15px] md:h-[16px] md:w-[16px]" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-[12px] sm:gap-[18px] md:gap-[22px] lg:grid-cols-3">
                      {visible.map((project, index) => renderProjectCard(project, index))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-[12px] sm:gap-[18px] md:gap-[22px] lg:grid-cols-3">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => renderProjectCard(project, index))
              ) : (
                <p className="col-span-2 text-mute lg:col-span-3">Work in this category is coming soon.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Experience & Education Section */}
      <section
        id="about"
        className="scroll-mt-[105px] border-y border-cyan-100/15 bg-gradient-to-br from-white/[0.05] via-[#0a232d]/70 to-[#06141b]/85 py-[40px] backdrop-blur-sm md:scroll-mt-[130px] md:py-[64px]"
      >
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-[20px] px-[16px] md:grid-cols-2 md:gap-[40px] md:px-[20px]">
          <div className="flex flex-col rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.08] via-[#0c2732]/60 to-[#06141b]/75 p-[20px] shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/45 md:p-[28px]">
            <h2 className="mb-[14px] flex items-center gap-[10px] font-display text-[1.55rem] font-bold leading-[1.15] text-white md:mb-[20px] md:gap-[12px] md:text-[2rem]">
              <span className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border border-cyan-200/35 bg-gradient-to-br from-[#2dd4bf]/25 to-white/10 text-gold shadow-[0_0_20px_rgba(45,212,191,0.2)] md:h-[42px] md:w-[42px]">
                <Briefcase className="h-[19px] w-[19px] md:h-[22px] md:w-[22px]" aria-hidden="true" />
              </span>
              Experience
            </h2>
            {EXPERIENCE.map((item) => (
              <div key={item.title}>
                <h3 className="mt-[12px] mb-[4px] font-display text-[1.08em] font-bold leading-[1.15] text-white md:mt-[18px] md:text-[1.17em]">
                  {item.title}
                </h3>
                <small className="text-[13px] font-semibold text-gold md:text-[14px]">{item.period}</small>
                <p className="mt-[6px] text-[14px] text-[#c7dde4] md:text-[15px]">{item.description}</p>
              </div>
            ))}

            <div className="mt-[20px] rounded-[12px] border border-cyan-200/25 bg-gradient-to-br from-white/[0.08] via-[#0f313e]/70 to-[#071921]/85 p-[18px] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/55 hover:shadow-[0_14px_34px_rgba(45,212,191,0.16)] md:mt-[28px] md:p-[22px]">
              <span className="block text-[12px] font-bold tracking-[0.02em] text-gold md:text-[13px]">
                {TRAINING.label}
              </span>
              <h3 className="mt-[6px] font-display text-[1.25em] font-extrabold leading-[1.2] text-white md:mt-[8px] md:text-[1.45em]">
                {TRAINING.title}
              </h3>
              <p className="mt-[6px] text-[14px] font-medium text-[#d8edf3] md:mt-[8px] md:text-[15px]">
                {TRAINING.organization}
              </p>
              <p className="mt-[4px] text-[13px] text-[#9fc3ce] md:text-[14px]">{TRAINING.duration}</p>
            </div>
          </div>

          <div className="rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.08] via-[#0c2732]/60 to-[#06141b]/75 p-[20px] shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/45 md:p-[28px]">
            <h2 className="mb-[14px] flex items-center gap-[10px] font-display text-[1.55rem] font-bold leading-[1.15] text-white md:mb-[20px] md:gap-[12px] md:text-[2rem]">
              <span className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border border-cyan-200/35 bg-gradient-to-br from-[#2dd4bf]/25 to-white/10 text-gold shadow-[0_0_20px_rgba(45,212,191,0.2)] md:h-[42px] md:w-[42px]">
                <GraduationCap className="h-[19px] w-[19px] md:h-[22px] md:w-[22px]" aria-hidden="true" />
              </span>
              Education
            </h2>
            {EDUCATION.map((item) => (
              <div key={item.heading}>
                <h3 className="mt-[12px] mb-[4px] font-display text-[1.08em] font-bold leading-[1.15] text-white md:mt-[18px] md:text-[1.17em]">
                  {item.heading}
                </h3>
                <p className="text-[14px] text-[#c7dde4] md:text-[15px]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-[105px] py-[40px] md:scroll-mt-[130px] md:py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <h2 className="mb-[18px] font-display text-[1.6rem] font-bold leading-[1.15] text-white md:mb-[24px] md:text-[2rem]">
            Skills
          </h2>
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 md:gap-[28px]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="overflow-hidden rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0d2a36]/65 to-[#06151c]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
              >
                <h3 className="border-b border-cyan-100/15 bg-gradient-to-r from-[#145361]/80 via-[#0e3946]/70 to-white/[0.08] px-[18px] py-[13px] font-display text-[1.08em] font-bold leading-[1.15] text-white md:px-[24px] md:py-[16px] md:text-[1.17em]">
                  {group.title}
                </h3>
                <ul className="grid list-none grid-cols-1 gap-[12px] p-[18px] text-[14px] text-[#d6edf3] sm:grid-cols-2 md:p-[24px] md:text-[15px]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-[10px] leading-[1.35]">
                      <SkillIcon item={item} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="scroll-mt-[105px] py-[40px] md:scroll-mt-[130px] md:py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <div className="rounded-[18px] border border-cyan-200/25 bg-gradient-to-br from-[#134252]/80 via-[#0a2631]/80 to-white/[0.08] px-[18px] py-[34px] text-center text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-lg md:rounded-[22px] md:px-[20px] md:py-[52px]">
            <h2 className="mb-[14px] font-display text-[1.55rem] font-bold leading-[1.2] text-white md:mb-[24px] md:text-[2rem]">
              Have a story to bring to screen?
            </h2>
            <p className="mb-[20px] text-[14px] text-cta-copy md:mb-[24px] md:text-[16px]">
              Let&apos;s talk about your video, documentary or motion graphics.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[10px]">
              <a
                href={PROFILE.emailHref}
                className="inline-block rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[20px] py-[10px] text-[14px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 md:px-[22px] md:py-[11px] md:text-[15px]"
              >
                Send an email
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[6px] border border-cyan-200/40 bg-white/[0.08] px-[20px] py-[10px] text-[14px] font-semibold text-white no-underline backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.16] md:px-[22px] md:py-[11px] md:text-[15px]"
              >
                WhatsApp me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Organizations I've Worked With Section */}
      <section className="pb-[44px] md:pb-[64px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <h2 className="mb-[20px] text-center font-display text-[1.45rem] font-bold leading-[1.2] text-white md:mb-[28px] md:text-[1.9rem]">
            Organizations I&apos;ve Worked With
          </h2>
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3 sm:gap-[22px]">
            {ORGANIZATIONS.map((org) => (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center no-underline"
              >
                <div
                  className={`flex h-[104px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-cyan-100/25 px-[20px] py-[14px] shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-cyan-200/70 group-hover:shadow-[0_18px_40px_rgba(45,212,191,0.22)] sm:h-[126px] sm:px-[24px] sm:py-[16px] ${
                    org.darkBg ? 'bg-[#091c01]' : 'bg-white'
                  }`}
                >
                  <img
                    src={org.logo}
                    alt={org.name}
                    loading="lazy"
                    className="max-h-[76px] max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[92px]"
                  />
                </div>
                <span className="mt-[8px] text-center text-[14px] font-medium text-[#cde4ea] transition-colors group-hover:text-gold sm:mt-[12px] sm:text-[15px]">
                  {org.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="break-words border-t border-cyan-100/15 bg-[#040c10]/90 py-[40px] text-white backdrop-blur-md md:py-[56px]">
        <div className="mx-auto max-w-[1100px] px-[16px] md:px-[20px]">
          <div className="grid grid-cols-2 gap-[24px] md:grid-cols-4 md:gap-[32px]">
            <div className="col-span-2 md:col-span-1">
              <img
                src={PROFILE.avatar}
                alt=""
                className="h-[58px] w-[58px] rounded-full border border-cyan-200/35 object-cover"
              />
              <h3 className="mt-[18px] mb-[4px] font-display text-[1.17em] font-bold leading-[1.15] text-white">
                {PROFILE.name}
              </h3>
              <p className="mb-[20px] text-gold">{PROFILE.roleLine}</p>
              <p className="mb-[20px] text-mute">{PROFILE.footerTagline}</p>
            </div>

            <div>
              <h4 className="mb-[14px] font-bold text-gold">Explore</h4>
              {FOOTER_EXPLORE.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mb-[10px] block text-[#cde4ea] no-underline transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div>
              <h4 className="mb-[14px] font-bold text-gold">Work</h4>
              {FOOTER_WORK.map((label) => (
                <a
                  key={label}
                  href="#work"
                  className="mb-[10px] block text-[#cde4ea] no-underline transition-colors hover:text-gold"
                >
                  {label}
                </a>
              ))}
            </div>

            <div>
              <h4 className="mb-[14px] font-bold text-gold">Contact</h4>
              <a
                href={PROFILE.whatsappUrl}
                className="mb-[10px] block text-[#cde4ea] no-underline transition-colors hover:text-gold"
              >
                WhatsApp
              </a>
              <a
                href={PROFILE.phoneHref}
                className="mb-[10px] block text-[#cde4ea] no-underline transition-colors hover:text-gold"
              >
                {PROFILE.phoneDisplay}
              </a>
              <a
                href={PROFILE.emailHref}
                className="mb-[10px] block text-[#cde4ea] no-underline transition-colors hover:text-gold"
              >
                {PROFILE.email}
              </a>
              <p className="mb-[20px] text-mute">{PROFILE.location}</p>
            </div>
          </div>

          <div className="mt-[36px] flex flex-wrap justify-between gap-[12px] border-t border-cyan-100/15 pt-[22px] text-[14px] text-mute">
            <span>{PROFILE.copyright}</span>
            <button
              type="button"
              onClick={handleScrollToTop}
              className="cursor-pointer bg-transparent p-0 text-[#cde4ea] underline hover:text-gold"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Contact Widget */}
      <div className="fixed right-[14px] bottom-[14px] z-[50] flex flex-col items-center gap-[10px] sm:right-[20px] sm:bottom-[20px] sm:gap-[12px]">
        {contactMenuOpen && (
          <>
            <a
              href={PROFILE.phoneHref}
              aria-label="Call Md. Shakil Ahmed"
              title="Call"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#06694c] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#08805d]"
            >
              <Phone className="h-[22px] w-[22px] fill-current" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook / Messenger"
              title="Facebook / Messenger"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#0084FF] text-white shadow-[0_8px_24px_rgba(0,132,255,0.4)] transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#1a92ff]"
            >
              <MessengerGlyph className="h-[26px] w-[26px]" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#2ee070]"
            >
              <WhatsAppGlyph className="h-[26px] w-[26px]" />
            </a>
          </>
        )}
        <button
          type="button"
          onClick={() => setContactMenuOpen((prev) => !prev)}
          aria-label={contactMenuOpen ? 'Close contact menu' : 'Open contact menu'}
          title={contactMenuOpen ? 'Close' : 'Contact'}
          className="flex h-[56px] w-[56px] cursor-pointer items-center justify-center rounded-full border border-cyan-200/35 bg-[#06694c] text-white shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-[#08805d]"
        >
          {contactMenuOpen ? (
            <X className="h-[24px] w-[24px]" aria-hidden="true" />
          ) : (
            <ChatDotsGlyph className="h-[27px] w-[27px]" />
          )}
        </button>
      </div>

      {/* Video Lightbox Modal — plays one video at a time */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.project.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020a0e]/88 p-[16px] backdrop-blur-md sm:p-[24px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-[960px] flex-col overflow-hidden rounded-[16px] border border-cyan-200/35 bg-gradient-to-br from-[#0c2631] to-[#041016] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-start justify-between gap-[16px] border-b border-cyan-100/15 px-[20px] py-[14px]">
              <div className="min-w-0">
                <h3 className="truncate font-display text-[1.15rem] font-bold leading-[1.25] text-white">
                  {activeVideo.project.title}
                </h3>
                <p className="mt-[2px] text-[13px] text-[#c7dde4]">
                  <b className="text-gold">My role: </b>
                  {activeVideo.project.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="flex h-[38px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-cyan-200/35 bg-white/[0.08] text-white transition-all hover:border-cyan-200/70 hover:bg-white/[0.18]"
              >
                <X className="h-[20px] w-[20px]" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.2),#061820_75%)]">
              {/* Instant cached thumbnail & subtle spinner so there is never a blank black screen */}
              {!modalMediaReady && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {activeVideo.thumbSrc && (
                    <img
                      src={activeVideo.thumbSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover brightness-75"
                    />
                  )}
                  <span className="absolute flex h-[56px] w-[56px] items-center justify-center rounded-full border border-cyan-200/60 bg-[#061820]/80 text-gold shadow-[0_0_24px_rgba(45,212,191,0.45)] backdrop-blur-sm">
                    <Loader2 className="h-[26px] w-[26px] animate-spin" aria-hidden="true" />
                  </span>
                </div>
              )}

              {activeVideo.project.video ? (
                <video
                  key={activeVideo.project.video}
                  src={activeVideo.project.video}
                  poster={activeVideo.project.image}
                  controls
                  autoPlay
                  preload="auto"
                  playsInline
                  onLoadedData={() => setModalMediaReady(true)}
                  onCanPlay={() => setModalMediaReady(true)}
                  className={`relative z-[1] block h-full w-full bg-[#061820] object-contain transition-opacity duration-200 ${
                    modalMediaReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : activeVideo.videoId ? (
                <iframe
                  key={activeVideo.videoId}
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                  title={activeVideo.project.title}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={() => setModalMediaReady(true)}
                  className={`relative z-[1] block h-full w-full border-0 transition-opacity duration-200 ${
                    modalMediaReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : activeVideo.driveVideoId ? (
                <iframe
                  key={activeVideo.driveVideoId}
                  src={`https://drive.google.com/file/d/${activeVideo.driveVideoId}/preview`}
                  title={activeVideo.project.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  onLoad={() => setModalMediaReady(true)}
                  className={`relative z-[1] block h-full w-full border-0 transition-opacity duration-200 ${
                    modalMediaReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : activeVideo.facebookEmbedUrl ? (
                <iframe
                  key={activeVideo.facebookEmbedUrl}
                  src={activeVideo.facebookEmbedUrl}
                  title={activeVideo.project.title}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  onLoad={() => setModalMediaReady(true)}
                  className={`relative z-[1] block h-full w-full border-0 transition-opacity duration-200 ${
                    modalMediaReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
