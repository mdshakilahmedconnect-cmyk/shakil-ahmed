export interface HeroChip {
  title: string;
  subtitle: string;
  positionClass: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  role: string;
  link: string;
  description: string;
  image?: string;
  video?: string;
  aspect?: 'video' | 'square' | 'vertical';
}

export interface ExperienceItem {
  title: string;
  period: string;
  description: string;
}

export interface EducationItem {
  heading: string;
  detail: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface OrganizationItem {
  name: string;
  url: string;
  logo: string;
  darkBg?: boolean;
}

export interface TrainingItem {
  label: string;
  title: string;
  organization: string;
  duration: string;
}

export const PROFILE = {
  name: 'Md. Shakil Ahmed',
  firstLineName: 'Md. Shakil',
  secondLineName: 'Ahmed',
  roleLine: 'Cinematographer | Video Editor | Motion Graphics',
  heroTrainingLine: 'Trained in “The Art of Creation” — As-Sunnah Skill Development Institute',
  heroAccent: 'Script to editing.',
  footerTagline: 'From script to editing.',
  bio: 'Cinematographer with experience in camera operation, gimbal operation, camera movement, and documentary and interview shooting. Experienced in video production from filming to editing, with additional skills in color correction and motion graphics. Familiar with Sony cameras and DJI gimbals.',
  avatar: '/images/shakil-ahmed-dark.jpg?v=2',
  whatsappUrl: 'https://wa.me/8801776325474',
  facebookUrl: 'https://www.facebook.com/MDShakilAhmed42',
  phoneDisplay: '+880 1776-325474',
  phoneHref: 'tel:+8801776325474',
  email: 'mdshakilahmedconnect@gmail.com',
  emailHref: 'mailto:mdshakilahmedconnect@gmail.com',
  location: 'Badda, Dhaka-1212, Bangladesh',
  copyright: '© 2026 Md. Shakil Ahmed. All rights reserved.',
};

export const HERO_CHIPS: HeroChip[] = [
  {
    title: 'Art of Creation',
    subtitle: '3+ month training',
    positionClass: 'left-[-4px] top-[40px]',
  },
  {
    title: 'Intern',
    subtitle: '2 month +',
    positionClass: 'right-[-4px] top-[90px]',
  },
  {
    title: 'Adobe',
    subtitle: 'Premiere Pro, After Effects',
    positionClass: 'left-0 bottom-[50px]',
  },
  {
    title: 'Documentaries',
    subtitle: 'Filming and editing',
    positionClass: 'right-0 bottom-[20px]',
  },
];

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const SUBBAR_CATEGORIES = [
  'Documentary',
  'Success Story',
  'Motion and Head Talking',
  'Advertisement',
  'Short Film & Project',
  'Poster & Thumbnail',
  'Graphic Design',
  'Behind the Scenes',
];

export const ALL_WORK_CATEGORY_ORDER = [
  'Documentary',
  'Success Story',
  'Advertisement',
  'Poster & Thumbnail',
  'Motion and Head Talking',
  'Short Film & Project',
  'Graphic Design',
  'Behind the Scenes',
];

// Card limits for the default "All" view (3 cards per row on desktop).
// Documentary, Success Story, and Advertisement show all items.
export const ALL_WORK_PREVIEW_LIMITS: Record<string, number> = {
  'Poster & Thumbnail': 9, // 3 rows
  'Motion and Head Talking': 3, // 1 row
  'Short Film & Project': 3, // 1 row
  'Graphic Design': 6, // 2 rows
  'Behind the Scenes': 9, // 3 rows
};

export const SERVICES: ServiceItem[] = [
  {
    title: 'Cinematography',
    description: 'Camera operation, gimbal operation and cinematic camera movement.',
  },
  {
    title: 'Video editing',
    description: 'Footage selection, trimming, cutting and sequencing.',
  },
  {
    title: 'Color correction',
    description: 'Color correction and color grading, including S-Log3 footage.',
  },
  {
    title: 'Motion graphics',
    description: 'Motion graphics and text animation.',
  },
  {
    title: 'Documentary & interview',
    description: 'Documentary and interview shooting with cinematic B-roll.',
  },
  {
    title: 'Social media & promotional video',
    description: 'Social media and promotional video production.',
  },
];

// Google Sheet-এর published CSV লিংক এই দুই ' ' চিহ্নের মাঝে বসান
export const SHEET_URL = '';

// কলাম: Title, Category, Role, Link, Description
export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    title: 'Sotota Trailors Documentary — As-Sunnah Foundation',
    category: 'Documentary',
    role: 'All',
    link: 'https://youtu.be/ozt3V7PgeDE',
    description: '',
  },
  {
    title: 'Sylhet Gowainghat — As-Sunnah Foundation Documentary',
    category: 'Documentary',
    role: 'Cinematography & On-Set Support',
    link: 'https://www.facebook.com/reel/30362958276639585',
    description: '',
  },
  {
    title: 'Durgom Chorer Gontobbo — As-Sunnah Foundation Documentary',
    category: 'Documentary',
    role: 'Cinematography & On-Set Support',
    link: 'https://www.facebook.com/reel/1646742133219483',
    description: '',
  },
  {
    title: 'Documentary — Shakil Vai',
    category: 'Documentary',
    role: 'All',
    link: 'https://youtu.be/lhvf7M_WuXE',
    description: '',
  },
  {
    title: 'Islamic Book Fair Documentary',
    category: 'Documentary',
    role: 'All',
    link: 'https://youtu.be/AMZgkkY90p0',
    description: '',
  },
  {
    title: 'Islamic Book Fair 2026 — The Art of Creation',
    category: 'Documentary',
    role: 'Video editing',
    link: 'https://www.facebook.com/reel/2045927146053519',
    description: '',
  },
  {
    title: 'Telesales Contact Center Success Story',
    category: 'Success Story',
    role: 'Video editing',
    link: 'https://youtu.be/DRcIkhYukrs',
    description: '',
  },
  {
    title: 'Success Story — Md. Shahed',
    category: 'Success Story',
    role: 'Video editing',
    link: 'https://youtu.be/F5NxeDSCoOk',
    description: '',
  },
  {
    title: 'Rakib Hossain — Multibrand Car Executive (Success Story)',
    category: 'Success Story',
    role: 'Video editing',
    link: 'https://youtu.be/qyDpol2BPoE',
    description: '',
  },
  {
    title: 'Course Feedback and Multiple Clip Practice',
    category: 'Success Story',
    role: 'Video editing & Cinematography',
    link: 'https://youtu.be/AkLbUtAgneI',
    description: '',
  },
  {
    title: 'English Language Program (Success Story)',
    category: 'Success Story',
    role: 'Video editing',
    link: 'https://youtu.be/Bw-ywJN6zoo',
    description: '',
  },
  {
    title: 'Elegant & Minimalist Furniture Banners',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1zOpn-mb4E4uIJMjQ3H3cnLdg8gnyoT7v/view',
    description: '',
    image: '/images/graphics/elegant-furniture.jpg',
  },
  {
    title: 'Year Ending Offer — Corporate Flyer',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1tOEDewEYurGprD2tVI2vRxsVntPJ-0YT/view',
    description: '',
    image: '/images/graphics/card.png',
  },
  {
    title: 'Coffee Shop Vector Illustration',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1EphlFikDUabqpXNXb-4RyGi4NzzivRTK/view',
    description: '',
    image: '/images/graphics/coffee-shop-2.jpg',
  },
  {
    title: 'Business Card Design — Dark Teal & Red',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1fNh0I6RPZOFxiDiIOCR2Q78XGDkUwux_/view',
    description: '',
    image: '/images/graphics/micheal-card.jpg',
  },
  {
    title: 'Musafir Cafe — Business Card (Gold)',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/12d7lwSBTVbkw7QoubG1BMllOnqgcK-ug/view',
    description: '',
    image: '/images/graphics/cafe-card.png',
  },
  {
    title: 'Musafir Cafe — Business Card (Red)',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1z4Omy-N_-rwD1MhFPSm8nbgzi4qWoqWg/view',
    description: '',
    image: '/images/graphics/musafir-cafe.jpg',
  },
  {
    title: 'Furniture Offer Poster Design',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1-kTlqbJo3mbx_ANvHpOGm5l5tVedwDU3/view',
    description: '',
    image: '/images/graphics/poster-01.png',
  },
  {
    title: 'Baraka Perfume — Business Card',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1AF4RaZL54DwK6v9s964qv5uKufLooOQS/view',
    description: '',
    image: '/images/graphics/baraka-perfume.jpg',
  },
  {
    title: 'Environment Flyer Template',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/16y1mw86RnPyaxaDT963KQKvlT3MpSPK-/view',
    description: '',
    image: '/images/graphics/environment-template.jpg',
  },
  {
    title: 'Coffee Shop Flat Illustration',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1YQP7POznPV85ebLpyMsNumQdTgNsXQC3/view',
    description: '',
    image: '/images/graphics/coffee-s.jpg',
  },
  {
    title: 'Food Menu Banner Template',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Ubi_D0lHyG0eZZgIN15_kmiEVyEe5KS8/view',
    description: '',
    image: '/images/graphics/food-menu.jpg',
  },
  {
    title: 'Coffee Shop Storefront Illustration',
    category: 'Graphic Design',
    role: 'All',
    link: 'https://drive.google.com/file/d/1K0LXLaucvk0Bk9qdd8WRA0wiRl2Dnevw/view',
    description: '',
    image: '/images/graphics/coffee-shop.jpg',
  },
  {
    title: 'Durgom Chorer Gontobbo — Documentary Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1ngOgMeTFfylpUdw20EmnCpSuXymAraG0/view',
    description: '',
    image: '/images/posters/item-11.jpg',
  },
  {
    title: 'Dokkhota Take Nirash Koreni — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1dztZKjuwLgmR4SOOhOwdLKqD-4qVyCTn/view',
    description: '',
    image: '/images/posters/item-10.jpg',
  },
  {
    title: 'English Language Course — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1VtLRHKsPZqjifXjYpyeOSlkz9iVhqbl4/view',
    description: '',
    image: '/images/posters/item-26.jpg',
  },
  {
    title: 'Sajjad Contact Center — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1QuXjVp-ddNKNolYHbmcU3EQ7If44QNDD/view',
    description: '',
    image: '/images/posters/item-23.jpg',
  },
  {
    title: 'Apochoy — Short Film Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Te2cgOcXM-FRnUdWHWY3V86aSmLFG-gl/view',
    description: '',
    image: '/images/posters/item-08.jpg',
  },
  {
    title: 'Shikkhito Bekar — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/13HqCTykRmdeRHgjwfLkY31v2XLXPBCZm/view',
    description: '',
    image: '/images/posters/item-02.jpg',
  },
  {
    title: '4th Batch Farewell — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1cP_HneXwd-EqS74f--w9_Dct4bOzTt8s/view',
    description: '',
    image: '/images/posters/item-30.jpg',
  },
  {
    title: 'Ekti Spoter Golpo — Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1YOI5S9YM0c0ieUh8p2FsNR7TlHODfekh/view',
    description: '',
    image: '/images/posters/item-05.jpg',
  },
  {
    title: 'Game-E-Shabab — Event Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1_SBisjtFNXMg-goK9_uNtKwlqVc5lWEO/view',
    description: '',
    image: '/images/posters/item-13.jpg',
  },
  {
    title: 'Separation — Film Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1dV4OEisBPFS1VFE1oxv0rh3ahRPyXf5g/view',
    description: '',
    image: '/images/posters/item-24.jpg',
  },
  {
    title: 'Master Pipe — Ad Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1BzJtniC2deDTMwRA3tG5-ajPguQzcrcW/view',
    description: '',
    image: '/images/posters/item-28.jpg',
  },
  {
    title: 'Ghumer Age Dowa — Book Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1AlwaXQeTEAEn7c1pOh0V4-At_yEadLlK/view',
    description: '',
    image: '/images/posters/item-14.jpg',
  },
  {
    title: 'Shopno Theke Bastobota — Documentary Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1V8toPTA0QGb0MTBfAtMdKOuD3p8URe2h/view',
    description: '',
    image: '/images/posters/item-01.jpg',
  },
  {
    title: 'Midnight Thinker — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'Group Project',
    link: 'https://drive.google.com/file/d/1ocsSLkZXxR5S7GCh0r7ijHdbjNcJogDA/view',
    description: '',
    image: '/images/posters/item-20.jpg',
  },
  {
    title: '36 July — Poster Design',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1ijSMAhokdDoCWbDRw-ioB3JfgTdM9VIR/view',
    description: '',
    image: '/images/posters/item-17.jpg',
  },
  {
    title: 'Midnight Thinker — Studio Poster',
    category: 'Poster & Thumbnail',
    role: 'Group Project',
    link: 'https://drive.google.com/file/d/1rdrxqq7Dx0kPmC5EsDXq_WHXvg9N0qnU/view',
    description: '',
    image: '/images/posters/item-18.jpg',
  },
  {
    title: 'Midnight Thinker — Silhouette Poster',
    category: 'Poster & Thumbnail',
    role: 'Group Project',
    link: 'https://drive.google.com/file/d/18ysDxDMgG7pQkV4vBmHBGJPdAMrX30Y1/view',
    description: '',
    image: '/images/posters/item-12.jpg',
  },
  {
    title: 'Dokkhota Take Nirash Koreni — Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Pwp3Tid00yWrK0PqGmDPqnm1tSexbdU2/view',
    description: '',
    image: '/images/posters/item-27.jpg',
  },
  {
    title: 'Quran Bojhar Hate Khori — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1rQQyIU3bJr10cXFqvytow0iKZbB0AYTC/view',
    description: '',
    image: '/images/posters/item-22.jpg',
  },
  {
    title: 'Shikkhito Bekar — Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Wooy8DP92uekjy7WI01nMHLOrj3pGrDF/view',
    description: '',
    image: '/images/posters/item-25.jpg',
  },
  {
    title: 'Apochoy — Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1lpak9GkcDGlOZf385vQwo439RSbkCIkW/view',
    description: '',
    image: '/images/posters/item-06.jpg',
  },
  {
    title: 'Rater Shesh Amol — Book Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Rgl9lUh-v-NmDwXvqiAhISSilkCFgVSl/view',
    description: '',
    image: '/images/posters/item-15.jpg',
  },
  {
    title: 'Abu Toha Adnan — Thumbnail (Green)',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1LYGrpxM6SpfVmidZ9CtuU-Fed38_d4o-/view',
    description: '',
    image: '/images/posters/item-03.jpg',
  },
  {
    title: 'Abu Toha Adnan — Thumbnail (Blue)',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/141c5uWEQo0Jk_ViiPUJKJTMZuO8uLFTr/view',
    description: '',
    image: '/images/posters/item-04.jpg',
  },
  {
    title: 'Islamic Book Fair 2026 — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1oN6_tVhjfVIVS6ffsdtqNNPOf8ecoJA1/view',
    description: '',
    image: '/images/posters/item-16.jpg',
  },
  {
    title: 'Content Creator Story — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1R1v_BXJ4wA3KMH8xhMTLdeMyrGVb-3xI/view',
    description: '',
    image: '/images/posters/item-29.jpg',
  },
  {
    title: 'Plastic Waste News — Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1-zC_lHf5xgi_M1x26DvxbKFjssRCaC5h/view',
    description: '',
    image: '/images/posters/item-21.jpg',
  },
  {
    title: 'ARS School — Admission Poster',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1uVngLCHTQEBoRJFhO_eZxa14UCdaDs_W/view',
    description: '',
    image: '/images/posters/item-09.jpg',
  },
  {
    title: 'Grow Your Business — YouTube Thumbnail',
    category: 'Poster & Thumbnail',
    role: 'All',
    link: 'https://drive.google.com/file/d/1F1Zr8NiG0M3iKVJg8flTugkS5wfHuN1P/view',
    description: '',
    image: '/images/posters/item-32.jpg',
  },
  {
    title: 'Personal Head-Talking Video',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1aPYGch3a8QbF0Cmzv7XAWoOJANss0TOj/view',
    description: '',
    image: '/images/headtalk-poster.jpg',
    aspect: 'vertical',
  },
  {
    title: 'Student Review (Text Motion)',
    category: 'Motion and Head Talking',
    role: 'Video editing',
    link: 'https://youtube.com/shorts/83tOKyC4HBU',
    description: '',
  },
  {
    title: 'Shakil Ahmed — Portfolio Showreel',
    category: 'Motion and Head Talking',
    role: 'All',
    link: '',
    description: '',
    video: '/assets/aistudio/shakil_protflio_h__1_323503c8.mp4',
    image: '/images/showreel-poster.jpg',
    aspect: 'vertical',
  },
  {
    title: 'Liquid Death (Motion Edit)',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://youtube.com/shorts/uoNj5q2ls_Y',
    description: '',
  },
  {
    title: 'Fruit-Design Pacifier (Product Promotion)',
    category: 'Motion and Head Talking',
    role: 'Video editing',
    link: 'https://youtu.be/xQWt23VewlM',
    description: '',
  },
  {
    title: 'Product Videography (Water Bottle)',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://youtu.be/54dnEzFvd-k',
    description: '',
  },
  {
    title: 'Water Bottle Promotion (Motion Edit)',
    category: 'Motion and Head Talking',
    role: 'Claude',
    link: '',
    description: '',
    video: '/assets/aistudio/water_bottle_synced_v3_e80e096d.mp4',
    image: '/images/water-bottle-motion-poster.jpg',
  },
  {
    title: "3rd Reunion — Sheikh's Speech (As-Sunnah)",
    category: 'Motion and Head Talking',
    role: 'Video editing',
    link: 'https://www.facebook.com/reel/1057901800641284',
    description: '',
  },
  {
    title: 'As-Sunnah Course Ad',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1306OWmG0rqFSKG_I63CIuvKNIj6N-WMi/view',
    description: '',
    aspect: 'square',
  },
  {
    title: 'bKash Ad',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1JAW-L8jCKKwFwk1BvEfslyDQUO0CbrWz/view',
    description: '',
    aspect: 'square',
  },
  {
    title: 'Othoba Ad',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/17rsYn5wN_PjujeITzztO9yCkPtz25Fhi/view',
    description: '',
    aspect: 'square',
  },
  {
    title: 'Art of Creation Animation',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1u7FVvuHE-BSsVEUpWuVaSrsPL4zMVyNu/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'Hoodie Motion',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1wyWv1Mkc4Nl4Z4C-M0BwH8fmiG4SX7BT/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'MOJO Premium Ad',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1iDA_GP4d0eum8ppHEb1QyovkjHHTyRG4/view',
    description: '',
    aspect: 'vertical',
  },
  {
    title: 'Product Motion',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1mCdPy02rOeQpYZyoa6xSV1GqqezQdOcR/view',
    description: '',
    aspect: 'vertical',
  },
  {
    title: 'Radhuni Masala Ad',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/16NiMcBLnGiL--dO99UU9UE2P4HJ21JT_/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'Text Motion Edit',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1j2sqE6iBKyEKCfd5d-uVxprxraYmMDIP/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'Car Motion',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1C7kiPpHK3Kq5vVliagM70z6_iVDGLuEj/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'School Du Al-Falah',
    category: 'Motion and Head Talking',
    role: 'All',
    link: 'https://drive.google.com/file/d/1hMpj2ji7l6VN4aVkmDRm68NmcGcLfsZA/view',
    description: '',
    aspect: 'video',
  },
  {
    title: 'Master Pipe Advertisement',
    category: 'Advertisement',
    role: 'Group Project',
    link: 'https://youtu.be/7dxyCLK15rE',
    description: '',
  },
  {
    title: 'Ghumer Ager Doa Zikir O Amol — Book Ad',
    category: 'Advertisement',
    role: 'Group Project',
    link: 'https://youtu.be/lKTwlNIT750',
    description: '',
  },
  {
    title: 'Midnight Thinker — Short Film',
    category: 'Short Film & Project',
    role: 'Group Project',
    link: 'https://youtu.be/Ywj0BbKCmeE',
    description: '',
    image: '/assets/aistudio/Midnight_Thinker_Thumbnail_feb319e1.png',
  },
  {
    title: 'OPOCHOI — Short Film',
    category: 'Short Film & Project',
    role: 'Group Project',
    link: 'https://youtu.be/8hwGOyNGePk',
    description: '',
  },
  {
    title: 'Short Film',
    category: 'Short Film & Project',
    role: 'Group Project & Video editing',
    link: 'https://youtu.be/95u2XbR5PvM',
    description: '',
  },
  {
    title: 'Shikkhito Bekar — Short Film',
    category: 'Short Film & Project',
    role: 'All (Cinematography to Editing)',
    link: 'https://youtu.be/DQbHNfiuBhA',
    description: '',
    image: '/images/posters/item-02.jpg',
  },
  {
    title: 'Medicine News',
    category: 'Short Film & Project',
    role: 'Video editing',
    link: 'https://youtu.be/qDxrpUVZilM',
    description: '',
  },
  {
    title: 'The Art of Creation — Storytelling Project (As-Sunnah)',
    category: 'Short Film & Project',
    role: 'Video editing',
    link: 'https://www.facebook.com/reel/1408565223944597',
    description: '',
  },
  {
    title: 'Math Class 5',
    category: 'Short Film & Project',
    role: 'Cinematography & Editing',
    link: 'https://youtu.be/fMm995xz1oI',
    description: '',
  },
  {
    title: 'Class 3 Math',
    category: 'Short Film & Project',
    role: 'Cinematography & Editing',
    link: 'https://youtu.be/EgnMz-ezlAo',
    description: '',
  },
  {
    title: 'As-Sunnah Field Shoot — Gimbal BTS 1',
    category: 'Behind the Scenes',
    role: 'Cinematography (Gimbal Operation)',
    link: '',
    description: '',
    video: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_6.23.11_PM_8ffc5df4.mp4',
    image: '/images/bts/gimbal-bts-1.jpg',
  },
  {
    title: 'As-Sunnah Field Shoot — Gimbal BTS 2',
    category: 'Behind the Scenes',
    role: 'Cinematography (Gimbal Operation)',
    link: '',
    description: '',
    video: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_6.23.09_PM_81a251f8.mp4',
    image: '/images/bts/gimbal-bts-2.jpg',
  },
  {
    title: 'As-Sunnah Field Shoot — Gimbal BTS 3',
    category: 'Behind the Scenes',
    role: 'Cinematography (Gimbal Operation)',
    link: '',
    description: '',
    video: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_6.23.02_PM_06dd5697.mp4',
    image: '/images/bts/gimbal-bts-3.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — BTS Video 1',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1ZLFWmI40zq_hRnSJXFhx-F9MVX5gTFlW/view',
    description: '',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — BTS Video 2',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1nWXZ9wAAxDfYwdxzl9LxGgZlXxgBGQ44/view',
    description: '',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — BTS Video 3',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/18AoRHARcLrqdcRgX7P_2xJe-XDRK8uDh/view',
    description: '',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — BTS Video 4',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1KHmZHHz8pJQ-D--XCMcDOAg828AxYXT6/view',
    description: '',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 1',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1ebJOFbVFpoQIhKVGkBXnVMoE3wr31KLO/view',
    description: '',
    image: '/images/bts/bts-26.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 2',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/17XdbNpk3TTfNyUQKABBe-CD6NPOPB8j9/view',
    description: '',
    image: '/images/bts/bts-27.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 3',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1jvkfCAR7VxZK3B3CnaQEnPBxeLe8O65B/view',
    description: '',
    image: '/images/bts/bts-28.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 4',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1OuT5p6eGe7gmpJdBpEx8gmVMz0Xy01Vr/view',
    description: '',
    image: '/images/bts/bts-29.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 5',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1ZDMwI-zljI3UxFFtDpPjqhhw45xATI6N/view',
    description: '',
    image: '/images/bts/bts-30.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 6',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/12xgGSqvIcRrluRHL7EWIHXfBw0rDAx6a/view',
    description: '',
    image: '/images/bts/bts-31.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 7',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/10vJUuWRZbbu4I21lisd9lepwVOwlAGgr/view',
    description: '',
    image: '/images/bts/bts-32.jpg',
  },
  {
    title: 'Outdoor Documentary Project (Rangpur) — Photo 8',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1nkgOWDjjo-ntTEIFjeW4tgxt7OTsDjkq/view',
    description: '',
    image: '/images/bts/bts-33.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 1',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1qNbjfLhIJCBVPVUxgzOGFFw3aBx2F1Tk/view',
    description: '',
    image: '/images/bts/bts-34.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 2',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1bNUAxFUWI72BVH5jwYuVtm_cRTwtkvb1/view',
    description: '',
    image: '/images/bts/bts-35.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 3',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Lf6iti1eXAo3jGH4BFo_BJLcmmzA-Ose/view',
    description: '',
    image: '/images/bts/bts-36.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 4',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1R0Bprb5YcBGgPFCygEPFGDwyOA4fKAL0/view',
    description: '',
    image: '/images/bts/bts-37.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 5',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1P4hXY7bVGIXbLAHaIfSLNh5uaIhVPhZL/view',
    description: '',
    image: '/images/bts/bts-38.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 6',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1WhthvWwyKRYxoSej0Swj3G0tz629oDPX/view',
    description: '',
    image: '/images/bts/bts-39.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 7',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1KeC4L_lc3g85Y2Nb-5jd91Z-Q2omqXI3/view',
    description: '',
    image: '/images/bts/bts-40.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 8',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/19ELaNbDPAdGOAKi84AoZfHco4zey3wzu/view',
    description: '',
    image: '/images/bts/bts-41.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 9',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1hyGG-4WOUlk60BchqoN1Mj37VPP3vgi3/view',
    description: '',
    image: '/images/bts/bts-42.jpg',
  },
  {
    title: 'Sylhet Shitbostro Bitoron — Photo 10',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1hP6FVcdPPR5SuRi-Jn4zlqINDUY8t4mO/view',
    description: '',
    image: '/images/bts/bts-43.jpg',
  },
  {
    title: '4th Reunion — Photo 1',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1rYW2as5laFT67DVxj24dZXVhyMSMPTtc/view',
    description: '',
    image: '/images/bts/bts-01.jpg',
  },
  {
    title: '4th Reunion — Photo 2',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/170z8yCa6SXNLh5fgZk0DOdk3XiAJ7YZg/view',
    description: '',
    image: '/images/bts/bts-02.jpg',
  },
  {
    title: '4th Reunion — Photo 3',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1KhMclQ2iMD8fdp7XEt1jDetz354nRCCn/view',
    description: '',
    image: '/images/bts/bts-03.jpg',
  },
  {
    title: '4th Reunion — Photo 4',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1xWIqXpF7I0DYOThafIpmmC6SQaHd2AiA/view',
    description: '',
    image: '/images/bts/bts-04.jpg',
  },
  {
    title: '4th Reunion — Photo 5',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1bDxYPyIIe75RJRx1MWWQiehPcMfjMnAp/view',
    description: '',
    image: '/images/bts/bts-05.jpg',
  },
  {
    title: '4th Reunion — Photo 6',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/14ibxK4IXsegZAxlpG9FKakX04amoYAAj/view',
    description: '',
    image: '/images/bts/bts-06.jpg',
  },
  {
    title: '4th Reunion — Photo 7',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1uQsqF5PyZTlrJXkPi2oaOk3ZCqGu5bve/view',
    description: '',
    image: '/images/bts/bts-07.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 1',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1BzqXphRF0jlcK0GZz1YSgc1QsoHJSZ4U/view',
    description: '',
    image: '/images/bts/bts-08.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 2',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1SV_bum1aNYIJxlbfhYthxqh5-dpTYF3U/view',
    description: '',
    image: '/images/bts/bts-09.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 3',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1VxeJc00uDn84Qc4I8TTAI5gnQ3rZoNx5/view',
    description: '',
    image: '/images/bts/bts-10.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 4',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1N3y1Q9Nn4dRoLsG0A2PSHUQQjQSijfjG/view',
    description: '',
    image: '/images/bts/bts-11.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 5',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/15VwWzYPocbNQtdlMLVqsZC5wYHdR-ZcZ/view',
    description: '',
    image: '/images/bts/bts-12.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 6',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1-XISHjaR8P3qDVUW6_JAEy_fZ1IYa-XF/view',
    description: '',
    image: '/images/bts/bts-13.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 7',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/19itEkxIsRMlmgoJMRBaTKhSZT5q3pn2U/view',
    description: '',
    image: '/images/bts/bts-14.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 8',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/18vQHp4V7LPBo0UdSEEax4G7paEz4oC7Z/view',
    description: '',
    image: '/images/bts/bts-15.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 9',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1UQL4bT1ul7b7mAj23sRPNnvkf_NyxKWp/view',
    description: '',
    image: '/images/bts/bts-16.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 10',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1Td9yxsWd1vwowBWOH9-Nc2YJNZh2USbR/view',
    description: '',
    image: '/images/bts/bts-17.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 11',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1GSBsbxN5au2Sc5XHLDS0ei_LQ4Re09he/view',
    description: '',
    image: '/images/bts/bts-18.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 12',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1vG7oY400plKOgPEn-LEHdTT9Mci_FASS/view',
    description: '',
    image: '/images/bts/bts-19.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 13',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1RwYlSWRSJx0ioz3BUDjSAORMf03nuLsp/view',
    description: '',
    image: '/images/bts/bts-20.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 14',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1GgOyjtirsjXK74XfVmO40Z9bG0RRYf2-/view',
    description: '',
    image: '/images/bts/bts-21.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 15',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1t4Zx1GM5DbZUmtWNDbX5ms6MASXkz9Z4/view',
    description: '',
    image: '/images/bts/bts-22.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 16',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1c2k-NbxjgI6Terx32uNMG4oWTxdgCz9p/view',
    description: '',
    image: '/images/bts/bts-23.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 17',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1H6DBFPhdX4QuqliheNW5FY6mBykWxfXk/view',
    description: '',
    image: '/images/bts/bts-24.jpg',
  },
  {
    title: 'Behind the Scenes — Photo 18',
    category: 'Behind the Scenes',
    role: 'All',
    link: 'https://drive.google.com/file/d/1h9rmZ33qOrYgajYyR1Gpvw_jSOObPZEQ/view',
    description: '',
    image: '/images/bts/bts-25.jpg',
  },
];

export const TRAINING: TrainingItem = {
  label: 'Training',
  title: '“The Art of Creation”',
  organization: 'As-Sunnah Skill Development Institute',
  duration: '3-month residential',
};

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    name: 'The Art of Creation',
    url: 'https://www.facebook.com/artofcreation25',
    logo: '/images/orgs/art-of-creation.jpg',
    darkBg: true,
  },
  {
    name: 'As-Sunnah Foundation',
    url: 'https://www.facebook.com/assunnahfoundationbd',
    logo: '/images/orgs/as-sunnah-foundation.png',
    darkBg: false,
  },
  {
    name: 'As-Sunnah Skill Development Institute',
    url: 'https://www.facebook.com/assunnahskill',
    logo: '/images/orgs/as-sunnah-skill.png',
    darkBg: false,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    title: 'Intern, As-Sunnah Skill Development Institute',
    period: 'July 2026 to present',
    description:
      'Hands-on practice in cinematography, video editing and motion graphics, including outdoor shoots.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    heading: 'Department of Bangla, 1st year',
    detail: 'Carmichael College Rangpur',
  },
  {
    heading: 'HSC, 2025',
    detail: 'Pirgachha Residential Model College',
  },
  {
    heading: 'SSC, 2023',
    detail: 'Tambulpur Dwimukhi High School',
  },
  {
    heading: 'Training',
    detail: 'The Art of Creation course 3 months and Intern 2 months+',
  },
  {
    heading: 'Languages',
    detail: 'Bangla (native), English',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Core skills',
    items: [
      'Cinematography',
      'Video editing',
      'Motion graphics',
      'Script writing',
      'Graphic design',
    ],
  },
  {
    title: 'Software',
    items: [
      'Premiere Pro: video editing',
      'After Effects: motion graphics',
      'Photoshop: thumbnails and posters',
      'Illustrator: graphic design',
    ],
  },
  {
    title: 'Marketing and AI',
    items: ['Meta marketing (basics)', 'Branding (basics)', 'AI (basics)'],
  },
  {
    title: 'Office and computer',
    items: ['MS Word', 'Email', 'Data entry'],
  },
];

export const FOOTER_EXPLORE = [
  { label: 'Selected work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_WORK = [
  'Cinematography',
  'Video editing',
  'Motion graphics',
  'Documentary',
  'Color correction',
];

export function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch !== '\r') {
      cell += ch;
    }
  }

  row.push(cell);
  rows.push(row);
  return rows;
}

export function getYouTubeId(link: string): string | null {
  const match = link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

export function getGoogleDriveId(link: string): string | null {
  const match = link.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  return match ? match[1] : null;
}

export function getFacebookVideoEmbedUrl(link: string): string | null {
  if (!/^https:\/\/(www\.|m\.)?facebook\.com\/(reel\/|watch|[^/]+\/videos\/)/i.test(link)) {
    return null;
  }
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(link)}&show_text=false`;
}

export function isSafeHttpsUrl(url: string): boolean {
  return /^https:/i.test(url);
}
