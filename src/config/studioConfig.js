/**
 * PixelCraft Studio — Central Business & Contact Configuration
 * ---------------------------------------------------------------------------
 * Edit this single file to update all contact details, WhatsApp numbers,
 * pricing, social links, and portfolio entries across the site.
 */

export const studioConfig = {
  brand: {
    name: 'PixelCraft Studio',
    tagline: 'Websites That Build Your Business.',
    city: 'Ahmedabad & Gandhinagar',
    state: 'Gujarat, India',
    shortBio:
      'A student-led digital studio crafting colorful, easy-to-use websites, landing pages, and Canva promotional graphics for local businesses in Ahmedabad and Gandhinagar.',
  },

  /**
   * CONTACT DETAILS
   * - whatsappNumberRaw: digits only with country code ("919664514012")
   * - whatsappDisplay: formatted display number shown on the page
   * - email: studio enquiry email address
   */
  contact: {
    email: 'pixelcraft.web2410@gmail.com',
    isEmailPlaceholder: false,
    whatsappNumberRaw: '919664514012',
    whatsappDisplay: '+91 96645 14012',
    isWhatsappPlaceholder: false,
    defaultWhatsappMessage:
      'Hi PixelCraft Studio, I would like to discuss a website / Canva design project for my business.',
    serviceArea: 'Ahmedabad & Gandhinagar, Gujarat',
    responseWindow: 'Usually replies within 1 business day',
  },

  /**
   * CONTACT FORM INTEGRATION
   * Leave `endpoint` as an empty string ("") until you connect a real form backend
   * such as Formspree (https://formspree.io/f/your-id) or Web3Forms.
   * When `endpoint` is empty, the form validates all fields and offers direct
   * pre-filled WhatsApp / Email handoff instead of pretending a submission succeeded.
   */
  contactForm: {
    endpoint: '',
  },

  /**
   * SOCIAL LINKS (Placeholders — update `url` and set `isPlaceholder: false` when live)
   */
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@pixelcraftstudio.ahd',
      url: 'https://instagram.com/',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'PixelCraft Studio',
      url: 'https://linkedin.com/',
      isPlaceholder: true,
    },
    {
      id: 'behance',
      label: 'Behance',
      handle: 'PixelCraft Studio',
      url: 'https://behance.net/',
      isPlaceholder: true,
    },
  ],

  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],

  services: {
    tracks: [
      {
        code: '01',
        category: 'Web Development',
        accent: 'blue',
        title: 'Clear, Modern Websites That Turn Visitors Into Enquiries',
        summary:
          'We design websites that any customer—even someone visiting from WhatsApp on a basic phone—can read in seconds, understand what you offer, and contact you with one tap.',
        deliverables: [
          {
            name: 'One-Page & Focused Landing Pages',
            detail:
              'Single-page websites for coaching admissions, gym membership drives, salon offers, or seasonal campaigns.',
          },
          {
            name: '4–5 Page & Advanced Business Websites',
            detail:
              'Complete websites showing your services, clear rate lists, business timings, Google Maps location, and enquiry forms on mobile and desktop.',
          },
          {
            name: 'Fast Loading & Search-Ready Setup',
            detail:
              'Clean layout structure, readable text sizes, proper page titles, and fast-loading pages built for local discovery.',
          },
        ],
      },
      {
        code: '02',
        category: 'Canva & Promotional Design',
        accent: 'purple',
        title: 'Eye-Catching Social Posts & Posters People Actually Read',
        summary:
          'Clean, colorful designs for Instagram, WhatsApp Status, and local flyers—made so your offers, batch dates, and brand look trustworthy at a glance.',
        deliverables: [
          {
            name: 'Instagram Posts, Carousels & Stories',
            detail:
              'Branded layouts for service menus, student results/announcements, gym transformations, and daily updates.',
          },
          {
            name: 'Promotional Posters & Offer Flyers',
            detail:
              'Festive, discount, and grand-opening graphics sized cleanly for WhatsApp broadcasts and local sharing.',
          },
          {
            name: 'Editable Canva Templates',
            detail:
              'We also share reusable Canva links so you can easily change dates, prices, or photos whenever you run a new offer.',
          },
        ],
      },
    ],
    industries: [
      {
        name: 'Salons & Grooming Studios',
        color: 'from-pink-500/20 to-violet-500/20 border-pink-400/30',
        dot: 'bg-pink-400',
        focus: 'Easy-to-read service rate cards, bridal packages & one-tap WhatsApp appointment booking.',
      },
      {
        name: 'Coaching Institutes',
        color: 'from-blue-500/20 to-cyan-500/20 border-cyan-400/30',
        dot: 'bg-cyan-400',
        focus: 'Clear course lists, batch timings, admission enquiry forms & shareable Canva flyers.',
      },
      {
        name: 'Gyms & Fitness Centers',
        color: 'from-emerald-500/20 to-teal-500/20 border-emerald-400/30',
        dot: 'bg-emerald-400',
        focus: 'Membership plan comparisons, trial-pass signups, trainer info & promo posters.',
      },
      {
        name: 'Local Shops & Services',
        color: 'from-amber-500/20 to-orange-500/20 border-amber-400/30',
        dot: 'bg-amber-400',
        focus: 'Simple product/service catalogs, directions on Google Maps & festive offer creatives.',
      },
    ],
  },

  portfolio: {
    liveProjects: [
      {
        id: 'kisanx',
        title: 'KisanX — Kisan Portal',
        category: 'Farmer Procurement & Queue Management Web Project',
        projectTypeLabel: 'Student / Personal Project',
        url: 'https://kisan-inky.vercel.app/',
        accentGradient: 'from-emerald-500/25 via-cyan-500/20 to-blue-600/25',
        badgeStyle: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
        plainSummary:
          'Built to make crop selling simple for farmers. Instead of waiting in crowded mandi lines all day, a farmer logs in with their Farmer ID and OTP, books a 2-hour selling slot, and gets an exact token number and arrival time.',
        whoItHelps: 'Farmers & APMC Mandi Coordinators',
        keyProblemsSolved: [
          'Simple mobile-first screen layout with big, clear buttons anyone can use',
          'Digital queue tokens (e.g. AM-003) with expected weighing turn & arrival time',
          'Multi-language ready interface and clear payment/instruction cards',
        ],
        highlights: ['Mobile-First Portal', 'Digital Token Queue', 'Deployed on Vercel'],
        accentTag: 'Agri-Tech Web App',
        orientation: 'portrait',
        screenshots: [
          {
            src: '/images/projects/kisanx-1-login.jpg',
            title: '1. Simple Farmer Login',
            caption:
              'Easy sign-in using an 11-digit Farmer ID and mobile OTP, plus a language selector and demo mode for quick testing.',
          },
          {
            src: '/images/projects/kisanx-2-dashboard.jpg',
            title: '2. Clear Farmer Dashboard',
            caption:
              'Clean home screen with large buttons to book a crop-selling slot, view bookings, check DBT payment status, and read simple instructions.',
          },
          {
            src: '/images/projects/kisanx-3-booking.jpg',
            title: '3. Token & Arrival Time Slip',
            caption:
              'Booking confirmation showing crop weight, Mandi location, Centre Token (AM-003), expected weighing turn, and live queue access.',
          },
        ],
      },
      {
        id: 'trackbus-pro',
        title: 'TrackBus Pro — Fleet Safety OS',
        category: 'School Bus Tracking & Fleet Management Web Project',
        projectTypeLabel: 'Student / Personal Project',
        url: 'https://bus-tracking-phi.vercel.app/',
        accentGradient: 'from-amber-500/25 via-violet-500/20 to-blue-600/25',
        badgeStyle: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
        plainSummary:
          'A complete school transport tracking dashboard that helps schools monitor every bus on a live map, see how many students have boarded, catch route delays early, and manage plans across multiple schools.',
        whoItHelps: 'Schools, Transport Admins & Parents',
        keyProblemsSolved: [
          'Live GPS map showing Moving, Delayed, and Stopped buses at a glance',
          'Instant delay, speed, and stop-arrival alerts so parents and staff stay informed',
          'Separate Super Admin HQ and School Fleet Center views with clear metrics',
        ],
        highlights: ['Live GPS Map UI', 'Delay & Safety Alerts', 'Multi-School Dashboard'],
        accentTag: 'Fleet & Safety SaaS UI',
        orientation: 'landscape',
        screenshots: [
          {
            src: '/images/projects/trackbus-1-hq.jpg',
            title: '1. Platform HQ Control Center',
            caption:
              'Top-level view showing partner schools, total connected buses, gateway latency, and quick school onboarding.',
          },
          {
            src: '/images/projects/trackbus-2-billing.jpg',
            title: '2. Subscription Plans & Billing',
            caption:
              'Clear Starter, Growth Pro, and Enterprise Fleet pricing tiers with monthly/annual toggles and billing ledger.',
          },
          {
            src: '/images/projects/trackbus-3-dashboard.jpg',
            title: '3. School Fleet Dashboard',
            caption:
              'Daily operations view for a school showing buses on duty, RFID student boarding count, on-time rate, map preview, and recent alerts.',
          },
          {
            src: '/images/projects/trackbus-4-livemap.jpg',
            title: '4. Live GPS Map & Bus Directory',
            caption:
              'Interactive map with Voyager/Dark/Satellite views, live bus markers, driver/student counts, and one-click SOS alert drill.',
          },
        ],
      },
    ],
    demoSlots: [
      {
        id: 'salon-demo-slot',
        title: 'Salon & Grooming Studio Concept',
        sector: 'Salons • Ahmedabad / Gandhinagar',
        statusLabel: 'Demo Slot — In Development',
        accent: 'from-pink-500/20 to-violet-500/20',
        summary:
          'Upcoming local business showcase featuring a clean service & rate menu, bridal/grooming package highlights, and one-tap WhatsApp appointment booking.',
        plannedModules: ['Service Rate Menu', 'WhatsApp Booking Flow', 'Location & Hours'],
        serviceOptionValue: '4–5 page business website',
      },
      {
        id: 'coaching-demo-slot',
        title: 'Coaching Institute Concept',
        sector: 'Education • Ahmedabad / Gandhinagar',
        statusLabel: 'Demo Slot — In Development',
        accent: 'from-cyan-500/20 to-blue-500/20',
        summary:
          'Upcoming local business showcase featuring batch schedules, course breakdowns, validated admission enquiry forms, and matching Canva promo flyers.',
        plannedModules: ['Course & Batch Overview', 'Admission Enquiry Form', 'Promo Poster Kit'],
        serviceOptionValue: 'One-page business website',
      },
    ],
  },

  about: {
    headline: 'A student-led studio making great web design simple, colorful, and affordable.',
    paragraphs: [
      'PixelCraft Studio was created to help everyday businesses in Ahmedabad and Gandhinagar—salons, coaching institutes, gyms, and local shops—stand out online without paying heavy agency fees or dealing with confusing technical talk.',
      'Because we are a student-led studio, you speak directly with the people building your website and Canva graphics. Every layout is designed so your customers immediately understand what you offer, see clear prices or batches, and message you in seconds.',
    ],
    principles: [
      {
        title: 'Easy to Understand',
        detail: 'Clean visual hierarchy and simple language so visitors immediately get what your business offers.',
        color: 'border-cyan-400/30',
      },
      {
        title: 'Direct Communication',
        detail: 'Talk directly with the builders designing your website and promotional graphics.',
        color: 'border-blue-400/30',
      },
      {
        title: 'Mobile-First Reality',
        detail: 'Most local customers open links from WhatsApp or Instagram on their phone—we make mobile look great first.',
        color: 'border-violet-400/30',
      },
      {
        title: 'Honest Scope & Pricing',
        detail: 'Clear deliverables and transparent introductory rates agreed upfront—no hidden surprises.',
        color: 'border-emerald-400/30',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Quick Chat & Business Brief',
        detail: 'Tell us about your shop, salon, gym, or institute over WhatsApp or our form—no technical jargon needed.',
      },
      {
        step: '02',
        title: 'Design, Build & Canva Visuals',
        detail: 'We craft a responsive website and matching Canva graphics tailored to your brand colors and audience.',
      },
      {
        step: '03',
        title: 'Preview on Your Phone & Launch',
        detail: 'You check every screen on your own phone, share feedback, and we publish your site cleanly.',
      },
    ],
  },

  /**
   * INTRODUCTORY PRICING & BUDGETS
   * Exact services and introductory prices for PixelCraft Studio.
   */
  pricing: {
    note: 'Transparent introductory pricing for small businesses in Ahmedabad and Gandhinagar. Final quotes are shared clearly upfront before any work begins.',
    plans: [
      {
        id: 'one-page-website',
        name: 'One-Page Business Website',
        serviceValue: 'One-page business website',
        startingPrice: '₹1,999',
        priceLabel: 'Introductory Price',
        featured: false,
        accentColor: 'border-cyan-400/30',
        description:
          'Ideal for gyms, new coaching batches, or local offers that need one focused page with instant WhatsApp enquiries.',
        features: [
          '1 responsive, mobile-first website',
          'Clear services, timings & location details',
          'Direct WhatsApp & call-to-action buttons',
          'Basic on-page SEO title & meta setup',
          '2 rounds of structured revisions',
        ],
        ctaLabel: 'Choose One-Page Website',
      },
      {
        id: 'multi-page-website',
        name: '4–5 Page Business Website',
        serviceValue: '4–5 page business website',
        startingPrice: '₹3,499',
        priceLabel: 'Introductory Price',
        featured: true,
        badge: 'Best for Growing Businesses',
        accentColor: 'border-brand-400/60',
        description:
          'Built for salons, coaching institutes, and local businesses needing dedicated sections/pages, service rate menus, and enquiry forms.',
        features: [
          '4–5 well-structured pages or sections',
          'Validated enquiry form + WhatsApp integration',
          'Services/menu, timings & Google Maps section',
          'Fast loading & accessibility-minded build',
          '3 rounds of structured revisions',
        ],
        ctaLabel: 'Choose 4–5 Page Website',
      },
      {
        id: 'advanced-website',
        name: 'Advanced Business Website',
        serviceValue: 'Advanced business website',
        startingPrice: '₹5,999+',
        priceLabel: 'Introductory Price',
        featured: false,
        accentColor: 'border-violet-400/30',
        description:
          'Custom multi-feature web presence for institutes or businesses requiring interactive galleries, custom layouts, or tailored flows.',
        features: [
          'Expanded multi-page custom architecture',
          'Interactive showcases, galleries & filtering',
          'Enquiry routing + custom WhatsApp workflows',
          'Speed, SEO structure & mobile polish',
          'Priority revisions & launch support',
        ],
        ctaLabel: 'Enquire for Advanced Website',
      },
    ],
    rateTable: [
      {
        service: 'One-page business website',
        price: '₹1,999',
        category: 'Website',
        note: 'Clean single-page site with mobile layout & WhatsApp enquiry',
      },
      {
        service: '4–5 page business website',
        price: '₹3,499',
        category: 'Website',
        note: 'Complete business site with service pages, gallery & enquiry form',
      },
      {
        service: 'Advanced business website',
        price: '₹5,999+',
        category: 'Website',
        note: 'Custom interactive layouts, multi-module sections & tailored UI',
      },
      {
        service: '5 Canva social media designs',
        price: '₹499',
        category: 'Canva Design',
        note: '5 custom posts/flyers sized for Instagram & WhatsApp broadcasts',
      },
      {
        service: '12 Canva social media designs',
        price: '₹999',
        category: 'Canva Design',
        note: '12 cohesive posts, stories & offer creatives + editable Canva links',
      },
      {
        service: 'Monthly website maintenance',
        price: '₹499+',
        category: 'Care & Updates',
        note: 'Ongoing text/price updates, new offer banners & routine checks',
      },
    ],
  },
};

/**
 * Helper to build a safe WhatsApp URL from studioConfig.
 */
export function buildWhatsAppUrl(customMessage) {
  const digits = studioConfig.contact.whatsappNumberRaw.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage || studioConfig.contact.defaultWhatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
