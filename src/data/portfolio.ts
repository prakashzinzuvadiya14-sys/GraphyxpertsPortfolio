export type PageId = 'home' | 'packages' | 'creatives' | 'reels' | 'websites' | 'meta-ads' | 'contact';
export type CreativeCategory = 'All' | 'Electronics' | 'Furniture' | 'Footwear';
export type VideoCategory = 'All' | 'Campus & BTS' | 'Food & Retail' | 'Healthcare' | 'Events & Civic';

export interface OwnerProfile {
  name: string;
  role: string;
  displayPhone: string;
  telHref: string;
  whatsappHref: string;
}

export interface CoreService {
  index: string;
  title: string;
  group: 'Creative & Web' | 'Search & Visibility' | 'Paid Advertising';
  description: string;
  deliverables: string[];
  idealFor: string;
  targetPage?: PageId;
  actionLabel?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  outputs: string;
}

export interface IndustryItem {
  name: string;
  focus: string;
}

export const AGENCY_NAME = 'Graphyxperts';

export const AGENCY_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Goal Audit',
    description: 'We map your target audience, service area, competitors, offer structure, and monthly lead or revenue goal before designing a single asset.',
    outputs: 'Channel mix · Audience brief · Content calendar',
  },
  {
    step: '02',
    title: 'Production, Design & Build',
    description: 'Our team writes hooks, edits reels (including AI-assisted formats), designs scroll-stopping ad posters, and builds fast mobile-first landing pages.',
    outputs: 'Reels & AI edits · Ad statics · Live web pages',
  },
  {
    step: '03',
    title: 'Campaign Launch & Tracking',
    description: 'We launch structured campaigns across Meta, Google, LinkedIn, X, ShareChat, or Moj with conversion tracking, WhatsApp click-to-chat, and instant forms.',
    outputs: 'Ad sets · Pixel & UTM setup · Lead routing',
  },
  {
    step: '04',
    title: 'Optimization & Reporting',
    description: 'We review cost per conversation, click-through rate, watch retention, and search visibility weekly—pausing weak creatives and scaling winners.',
    outputs: 'Weekly insights · Creative refreshes · Scale plan',
  },
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  { name: 'Healthcare & Clinics', focus: 'Doctor authority reels, patient-education posts, appointment booking sites & local lead ads.' },
  { name: 'Food & Hospitality', focus: 'Regional voiceover menu reels, Zomato traffic ads, digital menus & meal-time dayparting.' },
  { name: 'Real Estate & Builders', focus: '2/3/4 BHK project showcases, site-visit lead forms, video walkthroughs & buyer retargeting.' },
  { name: 'E-Commerce & Retail', focus: 'Product launch creatives, catalog retargeting, offer posters & mobile-first drop stores.' },
  { name: 'Education & Coaching', focus: 'Campus shoot reels, admission campaigns, Google Search capture & parent outreach ads.' },
  { name: 'Local Services & Leaders', focus: 'Festive & civic motion posters, community reels, SEO/GEO local visibility & ShareChat/Moj reach.' },
];

export interface DesignCreative {
  id: string;
  title: string;
  category: Exclude<CreativeCategory, 'All'>;
  format: string;
  dimensions: string;
  image: string;
  objective: string;
  palette: string[];
  copyHeadline: string;
  description: string;
  deliverables: string[];
  targetPlacement: string;
}

export interface VideoProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<VideoCategory, 'All'>;
  format: string;
  durationLabel: string;
  video: string;
  aspect: 'portrait' | 'square';
  featured?: boolean;
  summary: string;
  productionNotes: string[];
  language: string;
  role: string;
}

export interface LiveMetaScreenshot {
  id: string;
  title: string;
  dateRange: string;
  image: string;
  summary: string;
  highlights: { label: string; value: string }[];
  note: string;
}

export interface MetaAdSpecialty {
  id: string;
  blueprintId: string;
  title: string;
  audienceType: string;
  goal: string;
  description: string;
}

export interface PackagePlan {
  id: string;
  index: string;
  name: string;
  priceMonthly: string;
  postsPerMonth: number;
  reelsPerMonth: number;
  recommended?: boolean;
  highlights: string[];
  footnote: string;
}

export interface PackagePlatform {
  name: string;
  detail: string;
}

export interface PackageComparisonRow {
  label: string;
  starter: string;
  growth: string;
  leadership: string;
}

export interface PackageComparisonGroup {
  title: string;
  rows: PackageComparisonRow[];
}

export interface MetaCampaignBlueprint {
  id: string;
  tabLabel: string;
  name: string;
  clientVertical: string;
  objective: string;
  location: string;
  ageRange: string;
  placements: string[];
  interests: string[];
  mediaType: 'video' | 'image' | 'card';
  mediaSrc?: string;
  headline: string;
  primaryText: string;
  ctaLabel: string;
  defaultMonthlySpend: number;
  minSpend: number;
  maxSpend: number;
  benchmarks: {
    cpm: number;
    ctr: number;
    landingToLeadRate: number;
    leadLabel: string;
    costUnitLabel: string;
  };
  funnelSteps: { stage: string; detail: string; sharePct: number }[];
  notes: string;
}

export const OWNERS: OwnerProfile[] = [
  {
    name: 'Prakash Zinzuvadiya',
    role: 'Co-Founder · Strategy, Web & Performance Ads',
    displayPhone: '+91 93285 88073',
    telHref: 'tel:+919328588073',
    whatsappHref: 'https://wa.me/919328588073',
  },
  {
    name: 'Hirendrasinh Solanki',
    role: 'Co-Founder · Creative Direction, Video & Growth',
    displayPhone: '+91 92659 13861',
    telHref: 'tel:+919265913861',
    whatsappHref: 'https://wa.me/919265913861',
  },
];

export const CORE_SERVICES: CoreService[] = [
  {
    index: '01',
    title: 'Video Editing',
    group: 'Creative & Web',
    description: 'High-retention Instagram Reels, YouTube Shorts, event highlights, and commercial cuts engineered for mobile attention and fast pacing.',
    deliverables: ['9:16 vertical reel cuts', 'Color grading & audio mix', 'Kinetic subtitles & hooks', 'Music & beat-sync transitions'],
    idealFor: 'Brands, clinics, campuses & restaurants',
    targetPage: 'reels',
    actionLabel: 'Watch Reels Page',
  },
  {
    index: '02',
    title: 'AI Video Editing',
    group: 'Creative & Web',
    description: 'AI-accelerated production combining synthetic voiceovers, smart visual cutaways, automated captions, and rapid multi-language promo variants.',
    deliverables: ['Regional voiceover promos', 'AI-assisted b-roll visuals', 'Multi-version ad hooks', 'Fast turnaround edits'],
    idealFor: 'High-volume ad testing & product promos',
    targetPage: 'reels',
    actionLabel: 'Watch Reels Page',
  },
  {
    index: '03',
    title: 'Post Designing',
    group: 'Creative & Web',
    description: 'Product launch posters, festive greetings, offer carousels, and unified social media templates built for visual consistency across every feed.',
    deliverables: ['1:1 feed & 9:16 story posters', 'Multi-slide carousels', 'Offer & discount ad sets', 'Print & WhatsApp status masters'],
    idealFor: 'Retailers, showrooms & local businesses',
    targetPage: 'creatives',
    actionLabel: 'Open Creatives Page',
  },
  {
    index: '04',
    title: 'Website Development',
    group: 'Creative & Web',
    description: 'Fast, responsive business websites, interactive restaurant menus, clinic appointment portals, real estate showcases, and e-commerce drop stores.',
    deliverables: ['Mobile-first responsive UI', 'WhatsApp & lead form flows', 'Speed & Core Web Vitals tuning', 'Analytics & pixel integration'],
    idealFor: 'Businesses converting ad traffic online',
    targetPage: 'websites',
    actionLabel: 'Open Websites Page',
  },
  {
    index: '05',
    title: 'SEO, AEO & GEO Services',
    group: 'Search & Visibility',
    description: 'Full-spectrum organic visibility across traditional search engines (SEO), featured answer boxes (AEO), and AI generative search results (GEO).',
    deliverables: ['On-page & technical SEO audit', 'Local Google Business optimization', 'Structured schema & FAQ markup', 'Entity & AI answer visibility tuning'],
    idealFor: 'Service firms, clinics & long-term growth brands',
    targetPage: 'contact',
    actionLabel: 'Discuss Strategy',
  },
  {
    index: '06',
    title: 'Meta Ads',
    group: 'Paid Advertising',
    description: 'Facebook and Instagram lead generation, WhatsApp click-to-chat campaigns, Advantage+ catalog retargeting, and geo-targeted awareness funnels.',
    deliverables: ['Campaign & audience architecture', 'WhatsApp & Instant Form funnels', 'Retargeting & creative A/B testing', 'Cost-per-lead & CPM monitoring'],
    idealFor: 'Local leads, clinic bookings & D2C sales',
    targetPage: 'meta-ads',
    actionLabel: 'Open Meta Ads Page',
  },
  {
    index: '07',
    title: 'Google Ads',
    group: 'Paid Advertising',
    description: 'High-intent Search, Display, Local Services, and YouTube campaigns designed to capture active buyers searching right when they need you.',
    deliverables: ['Keyword research & negative lists', 'High-converting search ad copy', 'Call & conversion tracking setup', 'Landing page message matching'],
    idealFor: 'High-intent inquiries & urgent services',
    targetPage: 'contact',
    actionLabel: 'Request Plan',
  },
  {
    index: '08',
    title: 'LinkedIn Ads',
    group: 'Paid Advertising',
    description: 'Precision B2B advertising targeting founders, directors, and decision-makers by job title, company size, and industry vertical.',
    deliverables: ['B2B persona targeting matrices', 'Sponsored content & document ads', 'Native LinkedIn lead-gen forms', 'Account-based retargeting'],
    idealFor: 'B2B agencies, SaaS & consulting teams',
    targetPage: 'contact',
    actionLabel: 'Request Plan',
  },
  {
    index: '09',
    title: 'X Ads',
    group: 'Paid Advertising',
    description: 'Promoted posts, launch amplification, conversation targeting, and real-time visibility campaigns across X feeds and trending topics.',
    deliverables: ['Launch burst & awareness setup', 'Interest & follower targeting', 'Concise copy & thread creatives', 'Frequency & engagement tracking'],
    idealFor: 'Product launches, tech & public campaigns',
    targetPage: 'contact',
    actionLabel: 'Request Plan',
  },
  {
    index: '10',
    title: 'ShareChat & Moj Ads',
    group: 'Paid Advertising',
    description: 'Regional-language video and feed campaigns reaching high-engagement audiences in Gujarati, Hindi, and vernacular markets across India.',
    deliverables: ['Regional vertical video placement', 'State & city-level geo-targeting', 'Mass-reach awareness bursts', 'Affordable CPM optimization'],
    idealFor: 'Regional FMCG, retail & local brand reach',
    targetPage: 'contact',
    actionLabel: 'Request Plan',
  },
];

export const LIVE_META_SCREENSHOTS: LiveMetaScreenshot[] = [
  {
    id: 'meta-proof-1',
    title: 'Messaging Conversation Lead Campaign',
    dateRange: 'Nov 1, 2026 – Dec 31, 2026',
    image: '/assets/meta-ads-campaign-1.png',
    summary: 'Direct WhatsApp & messaging inquiry campaign delivering 90 conversations at ₹3.86 cost per result. Campaign names are blurred to protect client privacy.',
    highlights: [
      { label: 'Reach', value: '5,718' },
      { label: 'Impressions', value: '9,189' },
      { label: 'Messaging Conversations', value: '90' },
      { label: 'Cost per Result', value: '₹3.86' },
    ],
    note: 'Real Meta Ads Manager screenshot · Client campaign names blurred',
  },
  {
    id: 'meta-proof-2',
    title: 'Multi-Campaign Messaging & Reach Account',
    dateRange: 'Dec 1, 2026 – Dec 31, 2026',
    image: '/assets/meta-ads-campaign-2.png',
    summary: 'Full-month Meta Ads account overview spanning 14 campaigns with over 1 lakh reach and 2.4 lakh impressions. Campaign names are blurred to protect client privacy.',
    highlights: [
      { label: 'Total Reach', value: '1,02,918' },
      { label: 'Total Impressions', value: '2,41,319' },
      { label: 'Amount Spent', value: '₹7,335.54' },
      { label: 'Avg. CPM', value: '₹30.40' },
      { label: 'Link Clicks', value: '997' },
      { label: 'Active Top Row Conv.', value: '166' },
    ],
    note: 'Real Meta Ads Manager screenshot · Client campaign names blurred',
  },
];

export const DESIGN_CREATIVES: DesignCreative[] = [
  {
    id: 'creative-smartwatch',
    title: 'Smartwatch Collection Launch',
    category: 'Electronics',
    format: 'Social Ad Poster',
    dimensions: '1080 × 1080 px',
    image: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_5.04.22_PM_a189486b.jpeg',
    objective: 'High-contrast retail offer creative designed to stop feed scroll for wearable electronics campaigns.',
    palette: ['#3F3F46', '#D4A017', '#B91C1C', '#F4F4F5'],
    copyHeadline: 'Special Collection — Big Sale Up To 90% Off',
    description: 'Depth-layered typography places the product silhouette over a textured charcoal backdrop, anchored by a warm amber arc and crisp crimson discount callout for immediate feed hierarchy.',
    deliverables: ['Feed static (1:1)', 'Story adaptation (9:16)', 'WhatsApp status variant'],
    targetPlacement: 'Instagram Feed · Facebook Marketplace · WhatsApp Catalog',
  },
  {
    id: 'creative-furniture',
    title: 'Exclusive Furniture Sale Poster',
    category: 'Furniture',
    format: 'Promotional Carousel Cover',
    dimensions: '1080 × 1080 px',
    image: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_5.04.23_PM__1__9723ad8d.jpeg',
    objective: 'Showroom lead-generation poster built for local home-decor and furniture offers.',
    palette: ['#064E3B', '#A3E635', '#34D399', '#EF4444'],
    copyHeadline: 'Exclusive Furniture — 50% Off Limited Offer',
    description: 'Deep emerald gradient backdrop isolates the hero armchair while slanted chartreuse framing guides the eye directly from the headline to the offer badge and order button.',
    deliverables: ['Feed static (1:1)', 'Offer badge template', 'Print flyer master'],
    targetPlacement: 'Facebook Feed · Instagram Stories · Local Display',
  },
  {
    id: 'creative-sneaker',
    title: 'Limited Sneaker Drop Creative',
    category: 'Footwear',
    format: 'E-Commerce Promo Poster',
    dimensions: '1080 × 1080 px',
    image: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_5.04.23_PM_2c9ac190.jpeg',
    objective: 'High-energy footwear ad creative built around kinetic diagonals and floor reflection.',
    palette: ['#18181B', '#84CC16', '#EC4899', '#FACC15'],
    copyHeadline: 'New Arrival Special Collection — Up To 50% Off',
    description: 'Diagonal lime geometry frames the product angle with realistic ground reflection and vibrant pink offer ribbon, engineered to capture mobile shoppers scrolling Reels and Explore feeds.',
    deliverables: ['Feed static (1:1)', 'Catalog card frame', 'Ad copy angle variants'],
    targetPlacement: 'Instagram Explore · Meta Advantage+ Catalog · Stories',
  },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'video-dsu',
    title: 'Campus Production Showreel',
    client: 'Dr. Subhash University',
    category: 'Campus & BTS',
    format: '9:16 Vertical Reel',
    durationLabel: '0:55',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.22_PM__1__dbe0fb0c.mp4',
    aspect: 'portrait',
    featured: true,
    summary: 'High-tempo campus shoot reel moving across auditoriums, computer labs, physiotherapy clinics, and outdoor grounds with crisp beat-synced cuts.',
    productionNotes: ['Multi-axis gimbal tracking', 'Rhythmic speed-ramp transitions', 'On-beat kinetic captioning'],
    language: 'English',
    role: 'Direction · Cinematography · Edit',
  },
  {
    id: 'video-clinic-bts',
    title: 'Pro Clinic Video Shoot BTS',
    client: 'Healthcare Studio Production',
    category: 'Campus & BTS',
    format: '9:16 Behind-the-Scenes',
    durationLabel: '0:26',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.23_PM__1__6a440726.mp4',
    aspect: 'portrait',
    summary: 'Dynamic behind-the-scenes cut capturing multi-angle camera filming inside a live doctor consultation room with viewfinder framing overlays.',
    productionNotes: ['Camera-monitor match cuts', 'REC viewfinder HUD styling', 'Natural daylight balance'],
    language: 'Instrumental',
    role: 'Production · Lighting · Edit',
  },
  {
    id: 'video-balmukund',
    title: 'Menu & Delivery Promo Reel',
    client: 'Balmukund Kitchen',
    category: 'Food & Retail',
    format: '9:16 Voiceover Commercial',
    durationLabel: '0:42',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.24_PM_29a4544f.mp4',
    aspect: 'portrait',
    summary: 'Regional Gujarati voiceover commercial revealing menu highlights across Paratha, Gujarati Sabji, Punjabi Sabji, Chinese, Snacks, and 15+ Maggi varieties with Zomato ordering CTA.',
    productionNotes: ['Curtain-reveal opener', 'Regional Gujarati voiceover', 'Structured menu card pacing'],
    language: 'Gujarati VO',
    role: 'Concept · Menu Design · Edit',
  },
  {
    id: 'video-panseriya',
    title: 'What Stains Your Teeth?',
    client: "Dr. Panseriya's Dental & Implant Clinic",
    category: 'Healthcare',
    format: '9:16 Motion Graphic Reel',
    durationLabel: '0:17',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.21_PM_ae3cd6b1.mp4',
    aspect: 'portrait',
    summary: 'Patient-education reel created for Dr. Bhrugesh & Dr. Ankita Panseriya in Surat, breaking down everyday staining items with a branded clinic outro card.',
    productionNotes: ['Clean iconographic reveals', 'Branded clinic intro & outro', 'High-contrast mobile legibility'],
    language: 'English',
    role: 'Scripting · Motion Design',
  },
  {
    id: 'video-ambedkar',
    title: 'Ambedkar Jayanti Tribute Reel',
    client: 'Community Awareness Series',
    category: 'Events & Civic',
    format: 'Motion Poster Video',
    durationLabel: '0:35',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.22_PM__2__52a35434.mp4',
    aspect: 'square',
    summary: 'Commemorative April 14 social video frame pairing archival speech audio with crisp Gujarati typography and balanced layout composition.',
    productionNotes: ['Framed portrait layout', 'Synchronized audio bed', 'Feed & reel adaptation'],
    language: 'Hindi / Gujarati',
    role: 'Graphic Layout · Audio Edit',
  },
  {
    id: 'video-jallianwala',
    title: 'Jallianwala Bagh Remembrance',
    client: 'Community Awareness Series',
    category: 'Events & Civic',
    format: 'Remembrance Video',
    durationLabel: '0:59',
    video: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.23_PM_81dc8ad0.mp4',
    aspect: 'square',
    summary: 'April 13 historical tribute post formatted for social media communities, balancing solemn score pacing with structured regional typography.',
    productionNotes: ['Split video-and-poster frame', 'Emotional score balancing', 'Consistent footer system'],
    language: 'Gujarati',
    role: 'Motion Layout · Sound Design',
  },
];

export const PACKAGE_PLANS: PackagePlan[] = [
  {
    id: 'starter-growth',
    index: 'PLAN 01',
    name: 'Starter Growth',
    priceMonthly: '₹10,500',
    postsPerMonth: 15,
    reelsPerMonth: 8,
    highlights: [
      '15 branded posts (incl. special & festival days)',
      '8 edited Reels with captions & custom covers',
      'IG & FB optimization, Highlights & footer lock',
      'Meta account support & health management',
      'Continuous social media growth monitoring',
      'FB & IG paid ads setup & management',
      'YouTube & X (Twitter) profile setup',
    ],
    footnote: 'Extra posts billed separately · Extra reel: ₹400/reel.',
  },
  {
    id: 'growth-pro',
    index: 'PLAN 02',
    name: 'Growth Pro',
    priceMonthly: '₹13,500',
    postsPerMonth: 20,
    reelsPerMonth: 12,
    recommended: true,
    highlights: [
      '20 branded posts (incl. special & festival days)',
      '12 edited Reels with subtitles & color polish',
      'Complete IG & FB branding & pinned posts',
      'Priority Meta account support & Business Suite',
      'Continuous growth monitoring (bi-weekly)',
      'FB & IG paid ads setup (up to 3 campaigns)',
      'YouTube & X (Twitter) profile setup',
    ],
    footnote: 'Extra posts billed separately · Extra reel: ₹400/reel.',
  },
  {
    id: 'leadership-max',
    index: 'PLAN 03',
    name: 'Leadership Max',
    priceMonthly: '₹15,500',
    postsPerMonth: 25,
    reelsPerMonth: 16,
    highlights: [
      '25 branded posts (incl. special & festival days)',
      '16 pro-edited Reels with motion hooks & covers',
      'Full IG & FB branding + grid error cleanup',
      'Dedicated priority Meta account support',
      'Continuous weekly growth monitoring & review',
      'Full FB & IG paid ads setup & optimization',
      'YouTube & X (Twitter) profile setup',
    ],
    footnote: 'Extra posts billed separately · Extra reel: ₹400/reel.',
  },
];

export const PACKAGE_PLATFORMS: PackagePlatform[] = [
  { name: 'Instagram', detail: 'Profile makeover, Highlights, pinned posts, posts & Reels.' },
  { name: 'Facebook', detail: 'Page optimization, Meta Business support & paid ads setup.' },
  { name: 'YouTube', detail: 'Channel setup, responsive banner, bio, links & playlists.' },
  { name: 'X (Twitter)', detail: 'Profile setup, header banner, official bio & pinned intro.' },
];

export const PACKAGE_COMPARISON_GROUPS: PackageComparisonGroup[] = [
  {
    title: 'Content & Video Editing',
    rows: [
      { label: 'Monthly Posts (incl. special days)', starter: '15 / month', growth: '20 / month', leadership: '25 / month' },
      { label: 'Extra Posts Beyond Plan Limit', starter: 'Charged separately', growth: 'Charged separately', leadership: 'Charged separately' },
      { label: 'Edited Reels / Month', starter: '8 Reels', growth: '12 Reels', leadership: '16 Reels' },
      { label: 'Extra Reel (Beyond Plan Limit)', starter: '₹400 / reel', growth: '₹400 / reel', leadership: '₹400 / reel' },
      { label: 'Subtitles, Branding Footer & Custom Covers', starter: 'Included', growth: 'Enhanced', leadership: 'Pro Grade' },
      { label: 'Gujarati & English Captions + Hashtags', starter: 'Included', growth: 'Included', leadership: 'Included' },
    ],
  },
  {
    title: 'Account Setup, Support & Growth',
    rows: [
      { label: 'Instagram & Facebook Optimization', starter: 'Included', growth: 'Included', leadership: 'Included + Cleanup' },
      { label: 'YouTube Channel Setup', starter: 'Included', growth: 'Included', leadership: 'Included' },
      { label: 'X (Twitter) Profile Setup', starter: 'Included', growth: 'Included', leadership: 'Included' },
      { label: 'Meta Account Support', starter: 'Included', growth: 'Priority', leadership: 'Priority' },
      { label: 'Continuous Social Media Growth Monitoring', starter: 'Monthly', growth: 'Bi-Weekly', leadership: 'Weekly' },
    ],
  },
  {
    title: 'Paid Advertising & Reporting',
    rows: [
      { label: 'FB & IG Paid Ads Setup & Management', starter: 'Included', growth: 'Up to 3 Campaigns', leadership: 'Full Active' },
      { label: 'Audience Geo-Targeting', starter: 'Local Area Targeting', growth: 'Custom Zones', leadership: 'Multi-Zone' },
      { label: 'Ad Spend Budget', starter: 'Client Direct', growth: 'Client Direct', leadership: 'Client Direct' },
      { label: 'Performance Report', starter: 'Monthly Summary', growth: 'Detailed Monthly', leadership: 'Detailed + Call' },
    ],
  },
];

export const PACKAGE_KEY_NOTES: { title: string; detail: string }[] = [
  {
    title: 'Posts & Extra Reels',
    detail: 'Plans include 15, 20, or 25 posts/month (including special & festival days). Extra posts are billed separately; any extra reel is charged at ₹400 / reel.',
  },
  {
    title: 'Ad Spend Separate',
    detail: 'Meta (FB & IG) ad spend is paid directly by the client to Meta. Package fees cover setup, targeting, creative handling, and campaign management.',
  },
  {
    title: 'Raw Media',
    detail: 'Photos, video clips, and announcements from events or updates are shared via WhatsApp or Google Drive.',
  },
  {
    title: 'Account Ownership & Billing',
    detail: 'All profiles, pages, YouTube channels, X handles, and ad accounts remain 100% client-owned. 50% advance to start onboarding; GST extra if applicable.',
  },
];

export const META_AD_SPECIALTIES: MetaAdSpecialty[] = [
  {
    id: 'spec-interior-b2b',
    blueprintId: 'camp-interior-b2b',
    title: 'Interior Designer B2B Sales Ads',
    audienceType: 'B2B Commercial & Trade Leads',
    goal: 'Studio Partnerships & High-Ticket Inquiries',
    description: 'Targeted Meta campaigns connecting interior designers and suppliers directly with architects, builders, showroom owners, and commercial project buyers.',
  },
  {
    id: 'spec-interior-classes',
    blueprintId: 'camp-interior-classes',
    title: 'Interior Designing Classes — Student Acquisition',
    audienceType: 'Admissions & Course Enrollments',
    goal: 'Demo Class Bookings & Batch Leads',
    description: 'Dedicated Meta lead funnels built exclusively for interior designing institutes to attract aspiring students via instant forms and WhatsApp counseling.',
  },
  {
    id: 'spec-jr-brother',
    blueprintId: 'camp-jr-brother',
    title: 'JR Brothers Import & Export — Student Leads',
    audienceType: 'Import-Export Training Admissions',
    goal: 'Qualified Student & Aspirant Inquiries',
    description: 'High-intent Facebook and Instagram lead campaigns structured for JR Brothers Import & Export training programs to fill upcoming student batches.',
  },
];

export const META_CAMPAIGN_BLUEPRINTS: MetaCampaignBlueprint[] = [
  {
    id: 'camp-interior-b2b',
    tabLabel: 'Interior B2B',
    name: 'Interior Designer B2B Sales Funnel',
    clientVertical: 'Interior Design · B2B Sales',
    objective: 'Instant Form & WhatsApp B2B Leads',
    location: 'Gujarat & Metro Design Hubs',
    ageRange: '26 – 55',
    placements: ['Instagram Feed', 'Facebook Feed', 'Instagram Stories'],
    interests: ['Interior architecture', 'Real estate developers', 'Commercial interiors', 'Modular furnishings'],
    mediaType: 'card',
    headline: 'Partner With Our Interior Studio for Commercial & Turnkey Projects',
    primaryText: 'Built for builders, architects, and business owners seeking reliable execution, curated materials, and on-time interior project delivery. Request a trade deck or consultation call.',
    ctaLabel: 'Request B2B Deck',
    defaultMonthlySpend: 30000,
    minSpend: 10000,
    maxSpend: 150000,
    benchmarks: {
      cpm: 95,
      ctr: 1.9,
      landingToLeadRate: 8.2,
      leadLabel: 'Est. B2B Inquiries',
      costUnitLabel: 'Est. Cost / B2B Lead',
    },
    funnelSteps: [
      { stage: 'Trade Authority Creative', detail: 'Showcase completed commercial interiors & turnaround reliability', sharePct: 100 },
      { stage: 'Qualifier Instant Form', detail: 'Filter by project type, city, and estimated space/budget range', sharePct: 31 },
      { stage: 'WhatsApp Consultation', detail: 'Direct founder callback & portfolio PDF follow-up', sharePct: 11 },
    ],
    notes: 'Designed to filter casual browsers out and bring serious B2B project buyers and trade partners to the sales pipeline.',
  },
  {
    id: 'camp-interior-classes',
    tabLabel: 'Interior Classes',
    name: 'Interior Designing Classes — Student Acquisition',
    clientVertical: 'Interior Design Institute · Admissions',
    objective: 'Lead Generation (Admissions & Demo Seat)',
    location: 'City + 18 km catchment radius',
    ageRange: '17 – 28',
    placements: ['Instagram Reels', 'Instagram Stories', 'Facebook Feed'],
    interests: ['Interior design courses', 'Architecture', 'Creative careers', 'AutoCAD & 3D design'],
    mediaType: 'card',
    headline: 'Build a Career in Interior Design — Book a Free Demo Class',
    primaryText: 'Hands-on training covering space planning, 3D visualization, material selection, and live site visits. Reserve your seat for the upcoming interior designing batch.',
    ctaLabel: 'Book Demo Seat',
    defaultMonthlySpend: 20000,
    minSpend: 8000,
    maxSpend: 100000,
    benchmarks: {
      cpm: 42,
      ctr: 2.5,
      landingToLeadRate: 10.5,
      leadLabel: 'Est. Student Leads',
      costUnitLabel: 'Est. Cost / Student Lead',
    },
    funnelSteps: [
      { stage: 'Student Work Reels', detail: 'Hook aspiring learners with classroom projects and career outcomes', sharePct: 100 },
      { stage: 'Admission Inquiry Form', detail: 'Collect city, education status & preferred batch timing', sharePct: 40 },
      { stage: 'Demo Session Counseling', detail: 'WhatsApp reminder sequence drives walk-in campus visits', sharePct: 16 },
    ],
    notes: 'Dedicated strictly to student acquisition for interior designing classes, optimized around batch launch windows.',
  },
  {
    id: 'camp-jr-brother',
    tabLabel: 'JR Brothers',
    name: 'JR Brothers Import & Export — Student Leads',
    clientVertical: 'JR Brothers Import & Export · Admissions',
    objective: 'WhatsApp & Form Student Lead Generation',
    location: 'Gujarat & Pan-India Aspiring Exporters',
    ageRange: '19 – 38',
    placements: ['Instagram Reels', 'Facebook Feed', 'Instagram Stories'],
    interests: ['Export import business', 'International trade', 'Entrepreneurship', 'Business training'],
    mediaType: 'card',
    headline: 'Learn Practical Import & Export — Join the Next Batch',
    primaryText: 'Master export documentation, buyer sourcing, shipping logistics, and payment safety with JR Brothers Import & Export. Enquire today for syllabus and upcoming batch dates.',
    ctaLabel: 'Get Batch Details',
    defaultMonthlySpend: 25000,
    minSpend: 10000,
    maxSpend: 150000,
    benchmarks: {
      cpm: 48,
      ctr: 2.3,
      landingToLeadRate: 9.8,
      leadLabel: 'Est. Student Inquiries',
      costUnitLabel: 'Est. Cost / Student Lead',
    },
    funnelSteps: [
      { stage: 'Trade Opportunity Hook', detail: 'Short-form video explains real export demand and practical curriculum', sharePct: 100 },
      { stage: 'Instant Lead / WhatsApp', detail: 'One-tap form captures phone number and preferred language', sharePct: 37 },
      { stage: 'Counselor Follow-Up', detail: 'Quick syllabus share and live Q&A webinar/demo booking', sharePct: 15 },
    ],
    notes: 'Structured around practical export-import training inquiries with regional Gujarati and Hindi ad copy variants.',
  },
  {
    id: 'camp-dental',
    tabLabel: 'Healthcare',
    name: 'Dental Implant Lead Funnel',
    clientVertical: 'Healthcare · Surat',
    objective: 'Lead Generation (WhatsApp & Form)',
    location: 'Surat · 8 km radius around Vesu',
    ageRange: '28 – 60',
    placements: ['Instagram Reels', 'Facebook Feed', 'Instagram Stories'],
    interests: ['Dental care', 'Family health', 'Local dining & lifestyle'],
    mediaType: 'video',
    mediaSrc: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.21_PM_ae3cd6b1.mp4',
    headline: 'Keep Your Smile Bright — Book a Consultation',
    primaryText: 'Everyday habits like coffee, citrus, and smoking gradually dull tooth enamel. Visit for personalized whitening and implant care.',
    ctaLabel: 'Book Consultation',
    defaultMonthlySpend: 30000,
    minSpend: 5000,
    maxSpend: 150000,
    benchmarks: {
      cpm: 45,
      ctr: 2.1,
      landingToLeadRate: 9.5,
      leadLabel: 'Est. Patient Inquiries',
      costUnitLabel: 'Est. Cost / Inquiry',
    },
    funnelSteps: [
      { stage: 'Awareness Reel', detail: 'Educational video drives high-retention local video views', sharePct: 100 },
      { stage: 'Warm Retargeting', detail: 'Show doctor credentials & clinic location to 50%+ video viewers', sharePct: 38 },
      { stage: 'WhatsApp / Form Lead', detail: 'One-tap appointment booking with preferred clinic time slot', sharePct: 12 },
    ],
    notes: 'Pairs educational motion reels with geo-fenced clinic retargeting so prospects build trust before messaging.',
  },
  {
    id: 'camp-food',
    tabLabel: 'Food',
    name: 'Kitchen Direct & Zomato Orders',
    clientVertical: 'Food & Hospitality · Local',
    objective: 'Traffic & Local Awareness',
    location: 'Laxmi Nagar · 4 km delivery radius',
    ageRange: '18 – 42',
    placements: ['Instagram Reels', 'Instagram Stories', 'Facebook Feed'],
    interests: ['Food delivery', 'Street food', 'Gujarati cuisine', 'Students'],
    mediaType: 'video',
    mediaSrc: '/assets/aistudio/WhatsApp_Video_2027-01-01_at_7.39.24_PM_29a4544f.mp4',
    headline: 'Homestyle Thali & 15+ Maggi Varieties — Order Now',
    primaryText: 'Paratha, Gujarati & Punjabi Sabji, Chinese, Snacks, and 15+ special Maggi bowls delivered hot via Zomato or direct call.',
    ctaLabel: 'Order on Zomato',
    defaultMonthlySpend: 15000,
    minSpend: 5000,
    maxSpend: 100000,
    benchmarks: {
      cpm: 32,
      ctr: 2.8,
      landingToLeadRate: 11.2,
      leadLabel: 'Est. Order Intents',
      costUnitLabel: 'Est. Cost / Order Intent',
    },
    funnelSteps: [
      { stage: 'Meal-Time Dayparting', detail: 'Burst delivery between 11:30–14:00 & 18:30–22:00 daily', sharePct: 100 },
      { stage: 'Menu Highlight Clicks', detail: 'Gujarati VO reel drives viewers directly to Zomato menu', sharePct: 44 },
      { stage: 'Repeat Direct Calls', detail: 'WhatsApp capture for regular lunch combo subscribers', sharePct: 18 },
    ],
    notes: 'Dayparted around lunch and dinner peaks to avoid spending impressions outside kitchen service hours.',
  },
  {
    id: 'camp-ecommerce',
    tabLabel: 'E-Commerce',
    name: 'Special Collection Retail Drop',
    clientVertical: 'E-Commerce & Footwear',
    objective: 'Catalog Sales & Retargeting',
    location: 'Pan-India Tier 1 & Tier 2 cities',
    ageRange: '18 – 34',
    placements: ['Instagram Explore', 'Instagram Stories', 'Advantage+ Shopping'],
    interests: ['Sneakers', 'Streetwear', 'Smartwatches', 'Online shopping'],
    mediaType: 'image',
    mediaSrc: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_5.04.23_PM_2c9ac190.jpeg',
    headline: 'New Arrival Drop — Up To 50% Off Limited Stock',
    primaryText: 'Bold colorways, limited sizes, and express dispatch. High-contrast static creative pairs tested against dynamic catalog retargeting.',
    ctaLabel: 'Shop Now',
    defaultMonthlySpend: 25000,
    minSpend: 5000,
    maxSpend: 150000,
    benchmarks: {
      cpm: 38,
      ctr: 2.4,
      landingToLeadRate: 5.5,
      leadLabel: 'Est. Order Actions',
      costUnitLabel: 'Est. Cost / Order Action',
    },
    funnelSteps: [
      { stage: 'Creative Angle Split Test', detail: 'Run smartwatch, furniture & sneaker static hooks side by side', sharePct: 100 },
      { stage: 'Product Page Retargeting', detail: 'Re-engage product viewers with urgency discount callouts', sharePct: 35 },
      { stage: 'Checkout & COD Verify', detail: 'WhatsApp confirmation reduces return-to-origin rates', sharePct: 11 },
    ],
    notes: 'Combines high-contrast static posters with structured audience testing across mobile feeds.',
  },
];

export const MARQUEE_ITEMS = [
  'Video Editing',
  'AI Video Editing',
  'Post Designing',
  'Website Development',
  'SEO, AEO & GEO',
  'Meta Ads',
  'Google Ads',
  'LinkedIn Ads',
  'X Ads',
  'ShareChat & Moj Ads',
];
