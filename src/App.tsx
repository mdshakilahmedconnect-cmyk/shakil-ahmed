import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  Clapperboard,
  GraduationCap,
  Mail,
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

export default function App() {
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeSubbar, setActiveSubbar] = useState<string>('');
  const [playingKeys, setPlayingKeys] = useState<Record<string, boolean>>({});
  const [contactMenuOpen, setContactMenuOpen] = useState<boolean>(false);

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

    const cardKey = `${project.category}-${project.title}-${index}`;
    const isPlaying = Boolean(playingKeys[cardKey]);

    return (
      <article
        key={cardKey}
        className="flex h-full flex-col overflow-hidden rounded-[12px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.09] via-[#0c2631]/70 to-[#06141b]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
      >
        {project.video ? (
          <video
            src={project.video}
            poster={project.image}
            controls
            preload="metadata"
            playsInline
            className="block aspect-video w-full bg-[#091c24] object-contain"
          />
        ) : (videoId || driveVideoId) && project.image && !isPlaying ? (
          <button
            type="button"
            onClick={() =>
              setPlayingKeys((prev) => ({ ...prev, [cardKey]: true }))
            }
            aria-label={`Play ${project.title}`}
            className="group relative block aspect-video w-full cursor-pointer overflow-hidden border-0 bg-[#051218] p-0"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {driveVideoId ? (
              <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/25">
                <span className="absolute top-[32.8%] left-1/2 flex h-[18.5%] w-[15.2%] -translate-x-1/2 items-center justify-center rounded-[10px] border-[1.5px] border-cyan-200/80 bg-[#061820]/95 text-gold shadow-[0_0_24px_rgba(45,212,191,0.45)] transition-transform group-hover:scale-105">
                  <Play className="ml-[2px] h-[55%] w-[55%] fill-current" aria-hidden="true" />
                </span>
              </span>
            ) : (
              <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/35">
                <span className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-cyan-200/70 bg-[#061820]/80 text-gold shadow-[0_0_24px_rgba(45,212,191,0.45)] backdrop-blur-sm transition-transform group-hover:scale-110">
                  <Play className="ml-[3px] h-[24px] w-[24px] fill-current" aria-hidden="true" />
                </span>
              </span>
            )}
          </button>
        ) : videoId ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}${isPlaying ? '?autoplay=1' : ''}`}
            title={project.title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="block aspect-video w-full border-0 bg-[#051218]"
          />
        ) : driveVideoId ? (
          <iframe
            src={`https://drive.google.com/file/d/${driveVideoId}/preview`}
            title={project.title}
            loading="lazy"
            allow="autoplay; fullscreen"
            allowFullScreen
            className="block aspect-video w-full border-0 bg-[#051218]"
          />
        ) : facebookEmbedUrl ? (
          <iframe
            src={facebookEmbedUrl}
            title={project.title}
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="block aspect-video w-full border-0 bg-[#051218]"
          />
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
        <div className="flex flex-1 flex-col p-[16px]">
          <h3 className="mb-[8px] font-display text-[1.12em] font-bold leading-[1.2] text-white">
            {project.title}
          </h3>
          {project.description && (
            <p className="mb-[8px] text-[#c7dde4]">{project.description}</p>
          )}
          <p className="mt-auto border-t border-cyan-100/15 pt-[10px] text-[14px] text-[#d6edf3]">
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
    <div className="min-h-screen text-ink">
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-[2] border-b border-cyan-200/15 bg-[#051218]/80 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-[22px] px-[20px] py-[12px]">
          <img
            src={PROFILE.avatar}
            alt=""
            className="h-[52px] w-[52px] shrink-0 rounded-full border border-cyan-200/40 object-cover shadow-[0_0_16px_rgba(94,234,212,0.2)]"
          />
          <div className="mr-auto leading-[1.3]">
            <b className="block text-[18px] text-white">{PROFILE.name}</b>
            <span className="text-[13px] text-gold">{PROFILE.roleLine}</span>
          </div>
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
          <a
            href={PROFILE.whatsappUrl}
            className="inline-block rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[22px] py-[11px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-opacity hover:opacity-90"
          >
            WhatsApp me
          </a>
        </div>

        {/* Category Sub-bar */}
        <div className="border-t border-cyan-100/10 bg-white/[0.02]">
          <div className="mx-auto flex max-w-[1100px] flex-nowrap items-center gap-[22px] overflow-x-auto whitespace-nowrap px-[20px] py-[12px] text-[14px] font-semibold">
            <a
              href="#work"
              onClick={() => {
                setActiveCategory('All');
                setActiveSubbar('');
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
                onClick={() => handleSubbarSelect(category)}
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
      <header className="relative overflow-hidden border-b border-cyan-100/10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(45,212,191,0.18),transparent_55%),radial-gradient(ellipse_at_15%_20%,rgba(255,255,255,0.09),transparent_50%)] py-[56px]">
        <div className="mx-auto flex max-w-[1100px] flex-wrap-reverse items-center justify-between gap-[40px] px-[20px]">
          <div className="flex-[1_1_440px] rounded-[18px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0e2d39]/55 to-[#06171f]/75 p-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] backdrop-blur-lg">
            <h1 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] font-extrabold leading-[1.1] text-white uppercase">
              {PROFILE.firstLineName}
              <br />
              {PROFILE.secondLineName}
            </h1>
            <div className="mt-[4px] bg-gradient-to-r from-[#5eead4] via-[#67e8f9] to-white bg-clip-text font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-[1.2] text-transparent">
              {PROFILE.heroAccent}
            </div>
            <h3 className="mt-[18px] mb-[10px] font-display text-[1.17em] font-bold leading-[1.15] text-[#e6f6fa]">
              {PROFILE.roleLine}
            </h3>
            <p className="mb-[26px] flex items-center gap-[8px] text-[14px] font-medium leading-[1.45] text-[#b8dce5]">
              <Award className="h-[16px] w-[16px] shrink-0 text-gold" aria-hidden="true" />
              <span>{PROFILE.heroTrainingLine}</span>
            </p>
            <a
              href="#work"
              className="mr-[8px] mb-[8px] inline-block rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[22px] py-[11px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.3)] transition-opacity hover:opacity-90"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="mr-[8px] mb-[8px] inline-block rounded-[6px] border border-cyan-200/35 bg-white/[0.06] px-[22px] py-[11px] font-semibold text-white no-underline backdrop-blur-sm transition-colors hover:bg-white/[0.14]"
            >
              Contact me
            </a>
          </div>

          <div className="relative m-auto aspect-square w-[min(390px,100%)] rounded-full shadow-[0_0_60px_rgba(45,212,191,0.22)] before:absolute before:inset-0 before:rounded-full before:border-2 before:border-cyan-200/50 before:bg-gradient-to-br before:from-white/15 before:to-transparent before:content-['']">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="absolute inset-[18px] h-[calc(100%-36px)] w-[calc(100%-36px)] rounded-full border-[10px] border-[#0a2631]/90 object-cover object-top shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="scroll-mt-[130px] py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <h2 className="mb-[24px] font-display text-[2rem] font-bold leading-[1.15] text-white">
            Services
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[28px]">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="flex flex-col overflow-hidden rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0d2a36]/65 to-[#06151c]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
              >
                <h3 className="border-b border-cyan-100/15 bg-gradient-to-r from-[#145361]/80 via-[#0e3946]/70 to-white/[0.08] px-[24px] py-[16px] font-display text-[1.17em] font-bold leading-[1.15] text-white">
                  {service.title}
                </h3>
                <div className="flex flex-1 flex-col p-[24px]">
                  <p className="text-[#c7dde4]">{service.description}</p>
                  <a
                    href="#contact"
                    className="mt-auto border-t border-cyan-100/15 pt-[12px] text-[14px] font-semibold text-gold no-underline hover:text-white"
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
      <section id="work" className="scroll-mt-[130px] py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <h2 className="mb-[24px] font-display text-[2rem] font-bold leading-[1.15] text-white">
            Selected work
          </h2>
          <div className="mb-[24px] flex gap-[8px] overflow-x-auto pb-[4px]">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-[30px] border px-[18px] py-[8px] font-body text-[15px] font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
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
            <div className="space-y-[44px]">
              {groupedAllProjects.map(({ category, visible, total }) => {
                const hasMore = visible.length < total;
                return (
                  <div key={category}>
                    <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[12px] border-b border-cyan-100/15 pb-[10px]">
                      <h3 className="font-display text-[1.25rem] font-bold leading-[1.2] text-white">
                        {category}
                        <span className="ml-[8px] text-[14px] font-medium text-[#8eb6c2]">
                          ({total})
                        </span>
                      </h3>
                      {hasMore && (
                        <button
                          type="button"
                          onClick={() => handleCategorySelect(category, true)}
                          className="inline-flex cursor-pointer items-center gap-[4px] bg-transparent p-0 text-[14px] font-semibold text-gold transition-colors hover:text-white"
                        >
                          <span>View all {total}</span>
                          <ChevronRight className="h-[16px] w-[16px]" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                      {visible.map((project, index) => renderProjectCard(project, index))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project, index) => renderProjectCard(project, index))
              ) : (
                <p className="text-mute">Work in this category is coming soon.</p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Experience & Education Section */}
      <section
        id="about"
        className="scroll-mt-[130px] border-y border-cyan-100/15 bg-gradient-to-br from-white/[0.05] via-[#0a232d]/70 to-[#06141b]/85 py-[64px] backdrop-blur-sm"
      >
        <div className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[40px] px-[20px]">
          <div className="flex flex-col rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.08] via-[#0c2732]/60 to-[#06141b]/75 p-[28px] shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/45">
            <h2 className="mb-[20px] flex items-center gap-[12px] font-display text-[2rem] font-bold leading-[1.15] text-white">
              <span className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] border border-cyan-200/35 bg-gradient-to-br from-[#2dd4bf]/25 to-white/10 text-gold shadow-[0_0_20px_rgba(45,212,191,0.2)]">
                <Briefcase className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              Experience
            </h2>
            {EXPERIENCE.map((item) => (
              <div key={item.title}>
                <h3 className="mt-[18px] mb-[4px] font-display text-[1.17em] font-bold leading-[1.15] text-white">
                  {item.title}
                </h3>
                <small className="text-[14px] font-semibold text-gold">{item.period}</small>
                <p className="mt-[6px] text-[#c7dde4]">{item.description}</p>
              </div>
            ))}

            <div className="mt-[28px] rounded-[12px] border border-cyan-200/25 bg-gradient-to-br from-white/[0.08] via-[#0f313e]/70 to-[#071921]/85 p-[22px] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/55 hover:shadow-[0_14px_34px_rgba(45,212,191,0.16)]">
              <span className="block text-[13px] font-bold tracking-[0.02em] text-gold">
                {TRAINING.label}
              </span>
              <h3 className="mt-[8px] font-display text-[1.45em] font-extrabold leading-[1.2] text-white">
                {TRAINING.title}
              </h3>
              <p className="mt-[8px] text-[15px] font-medium text-[#d8edf3]">
                {TRAINING.organization}
              </p>
              <p className="mt-[4px] text-[14px] text-[#9fc3ce]">{TRAINING.duration}</p>
            </div>
          </div>

          <div className="rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.08] via-[#0c2732]/60 to-[#06141b]/75 p-[28px] shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-200/45">
            <h2 className="mb-[20px] flex items-center gap-[12px] font-display text-[2rem] font-bold leading-[1.15] text-white">
              <span className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] border border-cyan-200/35 bg-gradient-to-br from-[#2dd4bf]/25 to-white/10 text-gold shadow-[0_0_20px_rgba(45,212,191,0.2)]">
                <GraduationCap className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              Education
            </h2>
            {EDUCATION.map((item) => (
              <div key={item.heading}>
                <h3 className="mt-[18px] mb-[4px] font-display text-[1.17em] font-bold leading-[1.15] text-white">
                  {item.heading}
                </h3>
                <p className="text-[#c7dde4]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-[130px] py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <h2 className="mb-[24px] font-display text-[2rem] font-bold leading-[1.15] text-white">
            Skills
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[28px]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="overflow-hidden rounded-[14px] border border-cyan-100/20 bg-gradient-to-br from-white/[0.10] via-[#0d2a36]/65 to-[#06151c]/85 shadow-chip backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-200/55 hover:shadow-[0_18px_42px_rgba(45,212,191,0.18)]"
              >
                <h3 className="border-b border-cyan-100/15 bg-gradient-to-r from-[#145361]/80 via-[#0e3946]/70 to-white/[0.08] px-[24px] py-[16px] font-display text-[1.17em] font-bold leading-[1.15] text-white">
                  {group.title}
                </h3>
                <ul className="grid list-none grid-cols-1 gap-[12px] p-[24px] text-[#d6edf3] sm:grid-cols-2">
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
      <section id="contact" className="scroll-mt-[130px] py-[64px]">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <div className="rounded-[22px] border border-cyan-200/25 bg-gradient-to-br from-[#134252]/80 via-[#0a2631]/80 to-white/[0.08] px-[20px] py-[52px] text-center text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-lg">
            <h2 className="mb-[24px] font-display text-[2rem] font-bold leading-[1.15] text-white">
              Have a story to bring to screen?
            </h2>
            <p className="mb-[24px] text-cta-copy">
              Let&apos;s talk about your video, documentary or motion graphics.
            </p>
            <a
              href={PROFILE.emailHref}
              className="mr-[8px] mb-[8px] inline-block rounded-[6px] bg-gradient-to-r from-[#2dd4bf] to-[#67e8f9] px-[22px] py-[11px] font-semibold text-[#04161e] no-underline shadow-[0_0_24px_rgba(45,212,191,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
            >
              Send an email
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-[8px] mb-[8px] inline-block rounded-[6px] border border-cyan-200/40 bg-white/[0.08] px-[22px] py-[11px] font-semibold text-white no-underline backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.16]"
            >
              WhatsApp me
            </a>
          </div>
        </div>
      </section>

      {/* Organizations I've Worked With Section */}
      <section className="pb-[64px]">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <h2 className="mb-[28px] text-center font-display text-[1.9rem] font-bold leading-[1.2] text-white">
            Organizations I&apos;ve Worked With
          </h2>
          <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-3">
            {ORGANIZATIONS.map((org) => (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center no-underline"
              >
                <div
                  className={`flex h-[126px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-cyan-100/25 px-[24px] py-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-cyan-200/70 group-hover:shadow-[0_18px_40px_rgba(45,212,191,0.22)] ${
                    org.darkBg ? 'bg-[#091c01]' : 'bg-white'
                  }`}
                >
                  <img
                    src={org.logo}
                    alt={org.name}
                    loading="lazy"
                    className="max-h-[92px] max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-[12px] text-center text-[15px] font-medium text-[#cde4ea] transition-colors group-hover:text-gold">
                  {org.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="break-words border-t border-cyan-100/15 bg-[#040c10]/90 py-[56px] text-white backdrop-blur-md">
        <div className="mx-auto max-w-[1100px] px-[20px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[32px]">
            <div>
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
      <div className="fixed right-[20px] bottom-[20px] z-[50] flex flex-col items-center gap-[12px]">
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
    </div>
  );
}
