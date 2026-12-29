export type IconKey =
  | 'roofing'
  | 'repair'
  | 'guttering'
  | 'maintenance'
  | 'loft'
  | 'extension'
  | 'location'
  | 'document'
  | 'wrench'
  | 'phone'
  | 'shield'
  | 'home'
  | 'check'
  | 'clock';

export interface SeoMeta {
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ServiceItem {
  slug: string;
  indexLabel: string;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  description: string[];
  highlights: string[];
  benefits: Array<{ title: string; detail: string }>;
  processSteps: Array<{ step: string; title: string; detail: string }>;
  idealFor: string[];
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  layoutVariant: 'slate' | 'repair' | 'roofline' | 'maintenance' | 'loft' | 'extension';
  tier: 'core' | 'additional';
  icon: IconKey;
  seo: SeoMeta;
}

export type ProjectCategory =
  | 'All Projects'
  | 'Roofing'
  | 'Roof Repairs'
  | 'Guttering & Fascias'
  | 'Property Improvements';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All Projects'>;
  entryLabel: string;
  location: string;
  summary: string;
  overview: string;
  workCompleted: string[];
  materialsNote: string;
  coverImage: string;
  coverAlt: string;
  galleryImages: Array<{ src: string; alt: string; caption: string }>;
  beforeAfter?: {
    eyebrow: string;
    heading: string;
    beforeImage: string;
    beforeAlt: string;
    beforeCaption: string;
    afterImage: string;
    afterAlt: string;
    afterCaption: string;
  };
  relatedServiceSlug: string;
  featured?: boolean;
  featuredSpan?: 'primary' | 'secondary';
  seo: SeoMeta;
}

export interface TestimonialItem {
  id: string;
  categoryLabel: string;
  customerName: string;
  location: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  category: 'General & Coverage' | 'Services & Work' | 'Quotations & Visits';
  question: string;
  answer: string;
  showOnHome?: boolean;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface SlideshowSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface SlideshowConfig {
  id: string;
  intervalMs: number;
  transitionMs: number;
  enableKenBurns: boolean;
  zoomScale: number;
  zoomDurationMs: number;
  overlayOpacity: number;
  fallbackImage: string;
  fallbackAlt: string;
  slides: SlideshowSlide[];
}

export interface PageHeroImageConfig {
  src: string;
  alt: string;
  objectPosition?: string;
  overlayOpacity: number;
}

export type SocialPlatform = 'facebook' | 'instagram' | 'tiktok' | 'youtube' | 'linkedin';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  ariaLabel: string;
  /** Paste the verified official profile URL here to activate the clickable link. Leave blank ("") to keep as an inactive placeholder. */
  url: string;
  brandColor: string;
}

export interface SiteData {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    logoPath: string;
    logoAlt: string;
    phoneDisplay: string;
    phoneHref: string;
    locationShort: string;
    locationFull: string;
    serviceAreaSummary: string;
    serviceAreas: string[];
    email: string;
    emailIsPlaceholder: boolean;
    openingHoursPlaceholder: string;
    copyrightYear: string;
    copyrightLine: string;
    footerDescription: string;
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    pages: {
      home: SeoMeta;
      about: SeoMeta;
      services: SeoMeta;
      ourWork: SeoMeta;
      testimonials: SeoMeta;
      faqs: SeoMeta;
      contact: SeoMeta;
      getAQuote: SeoMeta;
      privacyPolicy: SeoMeta;
      terms: SeoMeta;
    };
  };
  navigation: {
    utilityLocation: string;
    utilityDescriptor: string;
    utilityCtaLabel: string;
    utilityCtaHref: string;
    items: NavItem[];
    servicesOverviewLabel: string;
    servicesOverviewHref: string;
    mobileQuoteLabel: string;
  };
  footer: {
    quickLinksHeading: string;
    quickLinks: Array<{ label: string; href: string }>;
    servicesHeading: string;
    servicesLinks: Array<{ label: string; href: string }>;
    contactHeading: string;
    socialHeading: string;
    socialPendingLabel: string;
    socialLinks: SocialLink[];
    legalLinks: Array<{ label: string; href: string }>;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subheading: string;
      primaryCtaLabel: string;
      primaryCtaHref: string;
      secondaryCtaLabel: string;
      secondaryCtaHref: string;
      image: string;
      imageAlt: string;
      captionLeft: string;
    };
    trustStrip: Array<{
      icon: IconKey;
      title: string;
      description: string;
    }>;
    servicesSection: {
      eyebrow: string;
      heading: string;
      viewAllLabel: string;
      viewAllHref: string;
      primaryExplorePrefix: string;
      secondaryExploreLabel: string;
    };
    aboutSection: {
      eyebrow: string;
      heading: string;
      paragraphs: string[];
      ctaLabel: string;
      ctaHref: string;
      image: string;
      imageAlt: string;
    };
    whyChooseUs: {
      eyebrow: string;
      heading: string;
      intro: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    featuredWork: {
      eyebrow: string;
      heading: string;
      viewAllLabel: string;
      viewAllHref: string;
    };
    testimonialsSection: {
      eyebrow: string;
      heading: string;
      ctaLabel: string;
      ctaHref: string;
    };
    faqSection: {
      eyebrow: string;
      heading: string;
      ctaLabel: string;
      ctaHref: string;
    };
    quoteSection: {
      eyebrow: string;
      heading: string;
      description: string;
      formHeading: string;
      submitLabel: string;
    };
  };
  about: {
    hero: {
      eyebrow: string;
      heading: string;
      subheading: string;
      image: string;
      imageAlt: string;
    };
    introduction: {
      eyebrow: string;
      heading: string;
      paragraphs: string[];
    };
    commitment: {
      eyebrow: string;
      heading: string;
      body: string;
      image: string;
      imageAlt: string;
      pillars: Array<{ title: string; description: string }>;
    };
    approach: {
      eyebrow: string;
      heading: string;
      steps: Array<{ stepNumber: string; title: string; description: string }>;
    };
    ctaBanner: {
      heading: string;
      subheading: string;
      primaryLabel: string;
      primaryHref: string;
    };
  };
  servicesPage: {
    hero: {
      eyebrow: string;
      heading: string;
      subheading: string;
      image: string;
      imageAlt: string;
    };
    additionalSection: {
      eyebrow: string;
      heading: string;
      exploreLabel: string;
    };
    serviceDetail: {
      backLabel: string;
      overviewHeading: string;
      includedHeading: string;
      benefitsHeading: string;
      processHeading: string;
      idealForHeading: string;
      relatedProjectsHeading: string;
      otherServicesHeading: string;
      ctaPrimaryLabel: string;
      ctaSecondaryPrefix: string;
    };
    ctaBanner: {
      heading: string;
      subheading: string;
      primaryLabel: string;
      primaryHref: string;
    };
  };
  services: ServiceItem[];
  gallery: {
    hero: {
      eyebrow: string;
      heading: string;
      subheading: string;
      image: string;
      imageAlt: string;
    };
    categories: ProjectCategory[];
    emptyState: string;
    projectDetail: {
      backLabel: string;
      overviewEyebrow: string;
      overviewHeading: string;
      workCompletedHeading: string;
      materialsHeading: string;
      ctaLabel: string;
      additionalPhotosHeading: string;
      relatedProjectsHeading: string;
      relatedProjectPrefix: string;
    };
    projects: ProjectItem[];
  };
  testimonialsPage: {
    eyebrow: string;
    heading: string;
    subheading: string;
    noteLabel: string;
    ctaBanner: {
      heading: string;
      subheading: string;
      primaryLabel: string;
      primaryHref: string;
      secondaryLabel: string;
      secondaryHref: string;
    };
    items: TestimonialItem[];
  };
  faqsPage: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ctaBanner: {
      heading: string;
      subheading: string;
      primaryLabel: string;
      primaryHref: string;
    };
    items: FaqItem[];
  };
  contactPage: {
    eyebrow: string;
    heading: string;
    subheading: string;
    formHeading: string;
    infoHeading: string;
    serviceAreaTitle: string;
    serviceAreaSubtitle: string;
    contactFaqHeading: string;
    contactFaqQuestion: string;
    contactFaqAnswer: string;
    submitLabel: string;
  };
  quotePage: {
    eyebrow: string;
    heading: string;
    subheading: string;
    stepOneHeading: string;
    stepTwoHeading: string;
    stepThreeHeading: string;
    directCallHeading: string;
    directCallDescription: string;
    nextStepsHeading: string;
    nextStepsDescription: string;
    photoUploadLabel: string;
    photoUploadHint: string;
    photoUploadNote: string;
    submitLabel: string;
  };
  forms: {
    serviceOptions: Array<{ value: string; label: string }>;
    contactMethodOptions: Array<{ value: 'telephone' | 'email' | 'either'; label: string }>;
    labels: {
      fullName: string;
      phone: string;
      email: string;
      postcode: string;
      postcodeAddress: string;
      service: string;
      message: string;
      projectSummary: string;
      projectDescription: string;
      projectDescriptionHint: string;
      contactMethod: string;
    };
    placeholders: {
      fullName: string;
      fullNameContact: string;
      phone: string;
      email: string;
      postcode: string;
      postcodeAddress: string;
      message: string;
      projectSummary: string;
      projectDescription: string;
    };
    validation: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailRequired: string;
      emailInvalid: string;
      postcodeRequired: string;
      postcodeInvalid: string;
      serviceRequired: string;
      messageRequired: string;
    };
    messages: {
      submitting: string;
      deliveredTitle: string;
      deliveredBody: string;
      unconfiguredTitle: string;
      unconfiguredBody: string;
      errorTitle: string;
      errorFallback: string;
      copyButtonLabel: string;
      copiedButtonLabel: string;
      emailAppButtonLabel: string;
      resetButtonLabel: string;
    };
  };
  privacyPolicy: {
    eyebrow: string;
    heading: string;
    subheading: string;
    lastUpdatedPlaceholder: string;
    sections: LegalSection[];
  };
  terms: {
    eyebrow: string;
    heading: string;
    subheading: string;
    lastUpdatedPlaceholder: string;
    sections: LegalSection[];
  };
  assistants: {
    /**
     * Editable placeholder for the business email address that should receive
     * AI Chat / AI Voice booking notifications.
     * In production, prefer setting BOOKING_NOTIFICATION_EMAIL or CONTACT_EMAIL
     * in your server environment variables (.env / Secrets panel).
     */
    notificationEmailPlaceholder: string;
    notificationSubjectPrefix: string;
    chat: {
      buttonLabel: string;
      buttonAriaLabel: string;
      title: string;
      subtitle: string;
      welcomeMessage: string;
      inputPlaceholder: string;
      sendLabel: string;
      typingLabel: string;
      switchToVoiceLabel: string;
      resetLabel: string;
      closeLabel: string;
      quickPrompts: string[];
      bookingCardTitle: string;
      confirmBannerTitle: string;
      confirmButtonLabel: string;
      editDetailsLabel: string;
      unconfirmedNotice: string;
      errorFallback: string;
    };
    voice: {
      buttonLabel: string;
      buttonAriaLabel: string;
      title: string;
      subtitle: string;
      welcomePrompt: string;
      presetVoiceName: string;
      startLabel: string;
      endLabel: string;
      muteLabel: string;
      unmuteLabel: string;
      switchToChatLabel: string;
      textFallbackToggleLabel: string;
      textFallbackHideLabel: string;
      textFallbackPlaceholder: string;
      textFallbackNotice: string;
      speakRepliesLabel: string;
      micDeniedMessage: string;
      micUnavailableMessage: string;
      liveUnavailableMessage: string;
      unconfirmedNotice: string;
      bookingCardTitle: string;
      confirmButtonLabel: string;
      statuses: {
        idle: string;
        connecting: string;
        listening: string;
        speaking: string;
        thinking: string;
        fallback: string;
        ended: string;
        error: string;
      };
    };
    bookingLabels: {
      fullName: string;
      phone: string;
      email: string;
      propertyAddress: string;
      postcode: string;
      service: string;
      issueDescription: string;
      preferredDate: string;
      preferredTime: string;
      additionalNotes: string;
    };
    bookingMessages: {
      deliveredTitle: string;
      deliveredBody: string;
      unconfiguredTitle: string;
      unconfiguredBody: string;
      duplicateBody: string;
      errorBody: string;
      copySummaryLabel: string;
      copiedLabel: string;
    };
  };
  homeHeroSlideshow: SlideshowConfig;
  innerPageHeroes: {
    about: PageHeroImageConfig;
    services: PageHeroImageConfig;
    ourWork: PageHeroImageConfig;
    testimonials: PageHeroImageConfig;
    faqs: PageHeroImageConfig;
    contact: PageHeroImageConfig;
    getAQuote: PageHeroImageConfig;
    serviceDefaults: {
      overlayOpacity: number;
      fallbackImage: string;
      fallbackAlt: string;
    };
    projectDefaults: {
      overlayOpacity: number;
      fallbackImage: string;
      fallbackAlt: string;
    };
  };
}

export const SITE_DATA: SiteData = {
  company: {
    name: "UK’s First Choice Property Solutions",
    shortName: "UK’s First Choice",
    tagline: "Quality Work. Trusted Service. Lasting Results.",
    logoPath: "/images/logo.png",
    logoAlt: "UK’s First Choice Property Solutions",
    phoneDisplay: "+44 7466 265541",
    phoneHref: "tel:+447466265541",
    locationShort: "Cardiff, Wales",
    locationFull: "Cardiff, Wales, United Kingdom",
    serviceAreaSummary: "Serving Cardiff & surrounding areas",
    serviceAreas: [
      "Cardiff",
      "Pontcanna",
      "Whitchurch",
      "Roath",
      "Llandaff",
      "Cyncoed",
      "Penarth",
    ],
    email: "",
    emailIsPlaceholder: true,
    openingHoursPlaceholder: "[Editable opening hours placeholder — confirm weekday and weekend enquiry hours]",
    copyrightYear: "2026",
    copyrightLine: "© 2026 UK’s First Choice Property Solutions. All rights reserved.",
    footerDescription:
      "Roofing and property solutions for homeowners, landlords, and property owners across Cardiff and surrounding areas.",
  },
  seo: {
    defaultTitle: "UK’s First Choice Property Solutions | Cardiff",
    titleTemplate: "%s | UK’s First Choice Property Solutions",
    defaultDescription:
      "Roofing, roof repairs, guttering and fascias, property maintenance, loft conversions, and extensions for homeowners and landlords in Cardiff, Wales.",
    pages: {
      home: {
        title: "UK’s First Choice Property Solutions | Roofing & Property Solutions in Cardiff",
        description:
          "Quality workmanship and dependable roofing, roof repairs, guttering, fascias, and property solutions for homeowners across Cardiff and surrounding areas.",
      },
      about: {
        title: "About Us",
        description:
          "Learn about UK’s First Choice Property Solutions and our practical approach to roofing and exterior property care across Cardiff, Wales.",
      },
      services: {
        title: "Services Overview",
        description:
          "Explore roofing, roof repairs, guttering and fascias, property maintenance, loft conversions, and extensions across Cardiff and South Wales.",
      },
      ourWork: {
        title: "Our Work & Project Gallery",
        description:
          "Browse sample residential roofing, repair, roofline, and property improvement entries illustrating how Cardiff projects are presented.",
      },
      testimonials: {
        title: "Customer Testimonials",
        description:
          "Structured space for verified homeowner and landlord feedback for UK’s First Choice Property Solutions in Cardiff.",
      },
      faqs: {
        title: "Frequently Asked Questions",
        description:
          "Straightforward answers about our roofing, roof repair, guttering, property maintenance, and quotation process in Cardiff.",
      },
      contact: {
        title: "Contact Us",
        description:
          "Call +44 7466 265541 or send an enquiry to discuss your roofing or property project in Cardiff and surrounding areas.",
      },
      getAQuote: {
        title: "Get a Free Quote",
        description:
          "Request a free, no-obligation quotation for roofing, roof repairs, guttering, fascias, or property improvements in Cardiff.",
      },
      privacyPolicy: {
        title: "Privacy Policy",
        description:
          "Editable privacy policy template explaining how enquiry details are handled for UK’s First Choice Property Solutions.",
      },
      terms: {
        title: "Terms & Conditions",
        description:
          "Editable terms and conditions template covering website use and enquiry requests for UK’s First Choice Property Solutions.",
      },
    },
  },
  navigation: {
    utilityLocation: "Cardiff & Surrounding Areas, Wales",
    utilityDescriptor: "Roofing & Property Solutions",
    utilityCtaLabel: "Request a Free Quotation",
    utilityCtaHref: "/get-a-quote",
    servicesOverviewLabel: "All Services Overview",
    servicesOverviewHref: "/services",
    mobileQuoteLabel: "Get a Free Quote",
    items: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services", hasDropdown: true },
      { label: "Our Work", href: "/our-work" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  footer: {
    quickLinksHeading: "Quick Links",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Work", href: "/our-work" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
    ],
    servicesHeading: "Services",
    servicesLinks: [
      { label: "Services Overview", href: "/services" },
      { label: "Roofing Services", href: "/services/roofing" },
      { label: "Roof Repairs", href: "/services/roof-repairs" },
      { label: "Guttering & Fascias", href: "/services/guttering-and-fascias" },
      { label: "Property Maintenance", href: "/services/property-maintenance" },
      { label: "Loft Conversions", href: "/services/loft-conversions" },
      { label: "Extensions", href: "/services/extensions" },
      { label: "Get a Free Quote", href: "/get-a-quote" },
    ],
    contactHeading: "Contact Details",
    socialHeading: "Follow Us",
    socialPendingLabel: "Profile link coming soon",
    socialLinks: [
      {
        id: "facebook",
        label: "Facebook",
        ariaLabel: "Visit UK’s First Choice Property Solutions on Facebook",
        url: "",
        brandColor: "#1877F2",
      },
      {
        id: "instagram",
        label: "Instagram",
        ariaLabel: "Visit UK’s First Choice Property Solutions on Instagram",
        url: "",
        brandColor: "#E4405F",
      },
      {
        id: "tiktok",
        label: "TikTok",
        ariaLabel: "Visit UK’s First Choice Property Solutions on TikTok",
        url: "",
        brandColor: "#FFFFFF",
      },
      {
        id: "youtube",
        label: "YouTube",
        ariaLabel: "Visit UK’s First Choice Property Solutions on YouTube",
        url: "",
        brandColor: "#FF0000",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        ariaLabel: "Visit UK’s First Choice Property Solutions on LinkedIn",
        url: "",
        brandColor: "#0A66C2",
      },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
  home: {
    hero: {
      eyebrow: "Roofing & Property Solutions in Cardiff",
      headline: "Your First Choice for Roofing & Property Solutions",
      subheading:
        "Quality workmanship and dependable property solutions for homeowners across Cardiff and surrounding areas.",
      primaryCtaLabel: "Get a Free Quote",
      primaryCtaHref: "/get-a-quote",
      secondaryCtaLabel: "Explore Our Services",
      secondaryCtaHref: "/services",
      image: "/images/hero-cardiff-home.jpg",
      imageAlt: "Modern residential home in Cardiff with a newly finished dark slate pitched roof",
      captionLeft: "Serving Cardiff & South Wales",
    },
    trustStrip: [
      {
        icon: "roofing",
        title: "Pitched & Flat Roofing",
        description: "Complete roof installations and targeted repairs.",
      },
      {
        icon: "location",
        title: "Local Cardiff Service",
        description: "Working with homeowners and landlords across Cardiff.",
      },
      {
        icon: "document",
        title: "Clear Written Quotes",
        description: "Straightforward project assessments and estimates.",
      },
      {
        icon: "wrench",
        title: "Careful Workmanship",
        description: "Attention to detail on every exterior improvement.",
      },
    ],
    servicesSection: {
      eyebrow: "Our Services",
      heading: "Practical Roofing & Exterior Property Solutions",
      viewAllLabel: "View All Services",
      viewAllHref: "/services",
      primaryExplorePrefix: "Explore",
      secondaryExploreLabel: "Explore Service",
    },
    aboutSection: {
      eyebrow: "About UK’s First Choice",
      heading: "Dedicated to Reliable Property Care Across Cardiff",
      paragraphs: [
        "UK’s First Choice Property Solutions works with homeowners, landlords, and property managers across Cardiff and surrounding areas. Whether you require a targeted roof repair, updated rainwater goods, or exterior property improvements, we focus on clear communication and tidy, durable workmanship.",
        "Every property is assessed individually before any work begins, ensuring you receive straightforward advice and a written quotation tailored to your home.",
      ],
      ctaLabel: "Read More About Us",
      ctaHref: "/about",
      image: "/images/cardiff-architecture.jpg",
      imageAlt: "Historic brick architecture in Cardiff, Wales",
    },
    whyChooseUs: {
      eyebrow: "Our Standards",
      heading: "Why Homeowners Choose Us",
      intro: "A practical, transparent approach from initial inspection through to final site clean-up.",
      items: [
        {
          title: "Direct Local Communication",
          description:
            "Speak directly with our Cardiff-based team by phone or enquiry form without call-centre delays.",
        },
        {
          title: "Thorough Site Assessments",
          description:
            "We inspect the affected roofline, masonry, or guttering carefully so recommendations match the real issue.",
        },
        {
          title: "Respectful of Your Home",
          description:
            "Clean working practices, clear access arrangements, and debris cleared upon completion.",
        },
        {
          title: "Comprehensive Exterior Scope",
          description:
            "From single tile repairs to complete re-roofing, guttering, and general property upkeep.",
        },
      ],
    },
    featuredWork: {
      eyebrow: "Featured Work (Sample Portfolio)",
      heading: "Examples of Residential Roofing & Property Improvements",
      viewAllLabel: "Explore Full Gallery",
      viewAllHref: "/our-work",
    },
    testimonialsSection: {
      eyebrow: "Client Feedback (Placeholder)",
      heading: "What Homeowners Say",
      ctaLabel: "View Testimonials Page",
      ctaHref: "/testimonials",
    },
    faqSection: {
      eyebrow: "Common Questions",
      heading: "Frequently Asked Questions",
      ctaLabel: "Read All FAQs",
      ctaHref: "/faqs",
    },
    quoteSection: {
      eyebrow: "Free Project Quotation",
      heading: "Ready to Discuss Your Roofing or Property Project?",
      description:
        "Share a few details about your property in Cardiff or the surrounding areas, or call us directly to arrange an assessment.",
      formHeading: "Request a Free Quote",
      submitLabel: "Continue to Full Quote Request",
    },
  },
  about: {
    hero: {
      eyebrow: "Cardiff, Wales",
      heading: "About UK’s First Choice Property Solutions",
      subheading:
        "Providing dependable roofing, rainwater goods, and exterior property maintenance for homeowners, landlords, and property owners across Cardiff and surrounding areas.",
      image: "/images/about-roofers-slate.jpg",
      imageAlt: "Roofers laying natural slate tiles on a residential pitched roof",
    },
    introduction: {
      eyebrow: "Company Introduction",
      heading: "Practical Property Care Built Around Clear Advice",
      paragraphs: [
        "[Editable company profile placeholder: Introduce the ethos and day-to-day focus of UK’s First Choice Property Solutions in Cardiff without adding unverified claims or dates.]",
        "Every residential property has its own roof pitch, exposure to coastal weather, and maintenance history. We take time to inspect the condition of your roof, fascias, guttering, or exterior structure before recommending a practical scope of work.",
      ],
    },
    commitment: {
      eyebrow: "Our Commitment to Quality",
      heading: "Workmanship & Customer Service",
      body: "We believe reliable trades work comes down to doing the fundamentals properly: accurate fault diagnosis, suitable materials for Welsh weather conditions, neat finishing details, and respectful conduct around your home.",
      image: "/images/roofing-slate-chimney.jpg",
      imageAlt: "Detailed slate roof and lead flashing craftsmanship",
      pillars: [
        {
          title: "Clear Quotations",
          description: "Written scope outlined before work commences.",
        },
        {
          title: "Tidy Site Standards",
          description: "Careful protection of gardens, driveways, and access.",
        },
      ],
    },
    approach: {
      eyebrow: "Our Working Approach",
      heading: "How We Work With Homeowners",
      steps: [
        {
          stepNumber: "Step 01",
          title: "Initial Enquiry",
          description:
            "Contact us by telephone or online form to outline your property’s location and the issue or improvement you have in mind.",
        },
        {
          stepNumber: "Step 02",
          title: "Property Inspection",
          description:
            "We arrange a convenient visit to inspect the roof, guttering, or exterior structure first-hand.",
        },
        {
          stepNumber: "Step 03",
          title: "Written Quotation",
          description:
            "You receive a clear breakdown of recommended work so you can make an informed decision with no obligation.",
        },
        {
          stepNumber: "Step 04",
          title: "Completion & Handover",
          description:
            "Work is carried out methodically, with the site left clean and a final walk-through upon completion.",
        },
      ],
    },
    ctaBanner: {
      heading: "Arrange a Quotation for Your Property",
      subheading: "Speak directly with our Cardiff team or send your project details online.",
      primaryLabel: "Get a Free Quote",
      primaryHref: "/get-a-quote",
    },
  },
  servicesPage: {
    hero: {
      eyebrow: "Cardiff & Surrounding Areas",
      heading: "Professional Roofing & Property Solutions",
      subheading:
        "Explore our core residential roofing, repair, roofline, and property improvement services. All service details below are structured for clarity and can be tailored to your project requirements.",
      image: "/images/services-hero-terraced.jpg",
      imageAlt: "Traditional Welsh terraced homes in Cardiff with slate roofs",
    },
    additionalSection: {
      eyebrow: "Additional Property Improvements (Editable Scope)",
      heading: "Loft Conversions & Extensions",
      exploreLabel: "Explore Service & Request Quote",
    },
    serviceDetail: {
      backLabel: "Back to All Services",
      overviewHeading: "Service Overview",
      includedHeading: "What Is Included",
      benefitsHeading: "Key Benefits for Your Property",
      processHeading: "Typical Project Steps",
      idealForHeading: "Suitable For",
      relatedProjectsHeading: "Related Portfolio Entries",
      otherServicesHeading: "Other Services",
      ctaPrimaryLabel: "Request a Quote for This Service",
      ctaSecondaryPrefix: "Call",
    },
    ctaBanner: {
      heading: "Need Advice on Which Service Fits Your Property?",
      subheading: "Request a free quotation online or call our Cardiff team directly.",
      primaryLabel: "Request a Free Quote",
      primaryHref: "/get-a-quote",
    },
  },
  services: [
    {
      slug: "roofing",
      indexLabel: "01",
      categoryLabel: "Core Roofing",
      title: "Roofing Services",
      shortTitle: "Roofing Services",
      summary:
        "Full roof replacements, new pitched slate and tiled roofs, ridge work, and leadwork tailored to traditional Welsh and modern residential properties.",
      intro:
        "Complete pitched and flat roofing installations suited to traditional Welsh terraces and modern detached homes.",
      description: [
        "Whether replacing an ageing roof covering or finishing a new residential structure, we handle slate, clay and concrete tiles, breathable underlays, ridge systems, and leadwork.",
        "Every installation begins with a careful inspection of the timber rafters, batten spacing, ventilation paths, and drainage edges so the completed roof is weather-tight and built to suit South Wales conditions.",
      ],
      highlights: [
        "Full roof replacements",
        "Slate & tiled pitched roofs",
        "Leadwork & chimney detailing",
        "Flat roof systems",
      ],
      benefits: [
        {
          title: "Weather-Tight Protection",
          detail:
            "Breathable roofing membranes, treated battens, and properly fitted ridge and verge details protect against wind-driven rain.",
        },
        {
          title: "Matched Architectural Finish",
          detail:
            "Slate, clay, and concrete tile selections chosen to complement surrounding terraced, semi-detached, and detached homes.",
        },
        {
          title: "Clear Written Specification",
          detail:
            "Materials, access arrangements, and scope of work are outlined clearly in writing before work begins.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Roof Inspection",
          detail: "Assessment of existing covering, ridge line, chimneys, flashings, and roof ventilation.",
        },
        {
          step: "02",
          title: "Strip & Preparation",
          detail: "Careful removal of weathered materials, timber inspection, and fitting of breathable underlay and battens.",
        },
        {
          step: "03",
          title: "Installation & Detailing",
          detail: "Precision slating or tiling, dry or mortared ridge work, valleys, and stepped chimney leadwork.",
        },
        {
          step: "04",
          title: "Final Check & Clear-Up",
          detail: "Inspection of completed junctions and thorough clearing of gutters, driveways, and garden areas.",
        },
      ],
      idealFor: [
        "Ageing slate or clay tile roofs reaching the end of their service life",
        "Properties experiencing repeated leaks across multiple roof slopes",
        "Homeowners renewing roof coverings alongside chimney or roofline upgrades",
        "New-build roofs, dormers, and residential extension tie-ins",
      ],
      image: "/images/roofing-slate-chimney.jpg",
      imageAlt: "Natural Welsh slate roof and lead chimney flashing",
      secondaryImage: "/images/project-after-detached.jpg",
      secondaryImageAlt: "Completed dark slate roof on a detached Cardiff property",
      layoutVariant: "slate",
      tier: "core",
      icon: "roofing",
      seo: {
        title: "Roofing Services in Cardiff",
        description:
          "Complete pitched slate and tiled roof replacements, flat roof systems, ridge work, and leadwork for homes across Cardiff, Wales.",
      },
    },
    {
      slug: "roof-repairs",
      indexLabel: "02",
      categoryLabel: "Targeted Maintenance",
      title: "Roof Repairs",
      shortTitle: "Roof Repairs",
      summary:
        "Prompt, methodical repairs for slipped tiles, water ingress, worn ridge mortar, and weathered flashing to keep your property watertight.",
      intro:
        "Methodical roof repairs to resolve leaks, slipped tiles, and storm-affected areas before minor wear becomes structural damp.",
      description: [
        "We diagnose the source of water ingress and carry out focused repairs to tiles, slates, ridge mortar, valleys, and flashings.",
        "Rather than defaulting to unnecessary replacement, we assess whether a targeted repair will reliably restore weather protection and clearly explain what we find during inspection.",
      ],
      highlights: [
        "Slipped or cracked tiles",
        "Roof leak investigation",
        "Ridge & verge re-bedding",
        "Flashing & valley repairs",
      ],
      benefits: [
        {
          title: "Root-Cause Diagnosis",
          detail:
            "Water often travels before showing indoors; we trace faults back to tiles, valleys, abutments, or chimney stacks.",
        },
        {
          title: "Prevents Escalating Damp",
          detail:
            "Addressing minor mortar loss or displaced slates early helps protect timber rafters, felt, and internal ceilings.",
        },
        {
          title: "Matched Replacement Units",
          detail:
            "Where possible, replacement slates or tiles are matched closely to your existing roof finish.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Fault Location",
          detail: "Visual inspection of the affected roof area, chimneys, valleys, and gutter junctions.",
        },
        {
          step: "02",
          title: "Repair Scope & Quote",
          detail: "Clear explanation of the issue found with a straightforward written price for the repair.",
        },
        {
          step: "03",
          title: "Targeted Repair Work",
          detail: "Careful replacement of broken units, lead flashing work, or re-bedding of ridge and verge tiles.",
        },
        {
          step: "04",
          title: "Site Clean & Handover",
          detail: "Debris removed safely and final visual check of the repaired section.",
        },
      ],
      idealFor: [
        "Slipped, cracked, or missing slates and clay tiles after high winds",
        "Damp patches appearing near chimney breasts or upper ceilings",
        "Cracked or crumbling ridge mortar and loose gable verge tiles",
        "Split lead flashings or blocked roof valleys causing overflow",
      ],
      image: "/images/roof-repair-tiles.jpg",
      imageAlt: "Residential clay roof tile repair and ridge maintenance",
      secondaryImage: "/images/project-before-roof.jpg",
      secondaryImageAlt: "Weathered roof ridge tiles requiring maintenance and mortar restoration",
      layoutVariant: "repair",
      tier: "core",
      icon: "repair",
      seo: {
        title: "Roof Repairs in Cardiff",
        description:
          "Targeted roof repairs for leaks, slipped tiles, ridge mortar, valleys, and chimney flashings across Cardiff and surrounding areas.",
      },
    },
    {
      slug: "guttering-and-fascias",
      indexLabel: "03",
      categoryLabel: "Roofline Protection",
      title: "Guttering & Fascias",
      shortTitle: "Guttering & Fascias",
      summary:
        "Replacement rainwater systems, fascias, and soffits that protect eaves and masonry.",
      intro:
        "Well-aligned gutters, fascias, and soffits direct rainwater safely away from external walls and foundations, preventing damp and timber decay.",
      description: [
        "Failing timber fascia boards, misaligned gutters, and leaking joints can lead to staining, damp penetration, and decay along the eaves. We install clean, low-maintenance uPVC roofline components designed to handle heavy rainfall.",
        "Each run is set to the correct fall towards downpipes, with secure bracket spacing and appropriate eaves ventilation where required.",
      ],
      highlights: [
        "uPVC fascia & soffit replacement",
        "Downpipe & gutter alignment",
        "Eaves protection & ventilation",
        "Joint & leak remediation",
      ],
      benefits: [
        {
          title: "Protects Masonry & Eaves",
          detail:
            "Properly directed rainwater keeps external brickwork, render, and window heads dry through wet Welsh winters.",
        },
        {
          title: "Low-Maintenance Finishes",
          detail:
            "Durable uPVC fascia boards, soffits, and rainwater profiles remove the need for routine repainting.",
        },
        {
          title: "Clean Kerb Appeal",
          detail:
            "Crisp black, white, or anthracite roofline lines give older and modern homes a tidy, unified exterior.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Roofline Survey",
          detail: "Checking fascia timber condition, gutter falls, brackets, hopper heads, and downpipe drainage.",
        },
        {
          step: "02",
          title: "Removal & Eaves Check",
          detail: "Inspecting rafter feet and bottom-course felt before installing replacement boards.",
        },
        {
          step: "03",
          title: "Installation & Fall Setting",
          detail: "Fitting fascias, ventilated soffits, brackets, gutter runs, and watertight corner unions.",
        },
        {
          step: "04",
          title: "Flow Check",
          detail: "Verifying alignment and drainage paths cleanly into existing outlets.",
        },
      ],
      idealFor: [
        "Overflowing or sagging gutters during heavy rainfall",
        "Peeling paint or damp timber along eaves and gable ends",
        "Homes upgrading old cast-iron or weathered plastic rainwater goods",
        "Coordinated roofline renewals completed alongside re-roofing",
      ],
      image: "/images/guttering-fascias.jpg",
      imageAlt: "New black uPVC fascia boards and guttering",
      secondaryImage: "/images/services-hero-terraced.jpg",
      secondaryImageAlt: "Cardiff residential properties with tidy rooflines and guttering",
      layoutVariant: "roofline",
      tier: "core",
      icon: "guttering",
      seo: {
        title: "Guttering & Fascias in Cardiff",
        description:
          "uPVC guttering, downpipes, fascia boards, and ventilated soffit replacement for residential properties in Cardiff, Wales.",
      },
    },
    {
      slug: "property-maintenance",
      indexLabel: "04",
      categoryLabel: "Exterior Upkeep",
      title: "Property Maintenance",
      shortTitle: "Property Maintenance",
      summary:
        "Exterior upkeep, masonry care, loft conversions, and residential property improvements.",
      intro:
        "General residential maintenance and exterior improvement works for homeowners and landlords looking for reliable upkeep.",
      description: [
        "Keeping an exterior building envelope in good order prevents costly repairs later. We support homeowners, landlords, and property owners with practical maintenance tasks ranging from pointing care to general exterior repairs.",
        "Every enquiry is assessed on site so maintenance priorities can be tackled sensibly and neatly with minimal disruption.",
      ],
      highlights: [
        "Exterior masonry & pointing care",
        "General property improvements",
        "Preventative exterior upkeep",
        "Landlord & residential maintenance",
      ],
      benefits: [
        {
          title: "Single Point of Contact",
          detail:
            "Manage roofing, rainwater goods, and general exterior upkeep through one Cardiff-based team.",
        },
        {
          title: "Practical Prioritisation",
          detail:
            "Honest advice on what needs immediate weatherproofing versus routine upkeep.",
        },
        {
          title: "Tidy Residential Conduct",
          detail:
            "Clear communication with occupants, neighbours, and landlords throughout each job.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Enquiry & Site Walk",
          detail: "Reviewing maintenance items across external walls, roofs, drainage, and access areas.",
        },
        {
          step: "02",
          title: "Agreed Work List",
          detail: "Itemised written quotation so you can approve all items or phase priorities.",
        },
        {
          step: "03",
          title: "Scheduled Completion",
          detail: "Methodical exterior work carried out cleanly with consideration for residents.",
        },
        {
          step: "04",
          title: "Walk-Through",
          detail: "Confirming completed items and clearing all work debris from site.",
        },
      ],
      idealFor: [
        "Seasonal exterior maintenance before autumn and winter weather",
        "Landlords coordinating upkeep on rental properties in Cardiff",
        "Weathered mortar joints, exterior detailing, and minor repairs",
        "Pre-sale exterior tidying and weatherproofing checks",
      ],
      image: "/images/property-maintenance.jpg",
      imageAlt: "Well-maintained residential property exterior in Cardiff",
      secondaryImage: "/images/cardiff-architecture.jpg",
      secondaryImageAlt: "Cardiff brickwork and traditional residential facades",
      layoutVariant: "maintenance",
      tier: "core",
      icon: "maintenance",
      seo: {
        title: "Property Maintenance in Cardiff",
        description:
          "Exterior property maintenance, masonry and pointing care, and general upkeep for homeowners and landlords in Cardiff.",
      },
    },
    {
      slug: "loft-conversions",
      indexLabel: "05",
      categoryLabel: "Additional Property Improvements",
      title: "Loft Conversions",
      shortTitle: "Loft Conversions",
      summary:
        "Create practical additional living space within your existing roof footprint, with dormer roofing and weatherproofing matched to your home’s character.",
      intro:
        "Create practical additional living space within your existing roof footprint, with dormer roofing and weatherproofing matched to your home’s character.",
      description: [
        "A well-planned loft conversion makes effective use of existing roof volume—adding a bedroom, study, or family space without reducing garden area. Our roofing and exterior focus ensures dormers, slate cladding, leadwork, and rainwater drainage integrate cleanly with your property.",
        "[Editable scope note: Confirm structural design, building regulations coordination, and internal finishing packages included in your Cardiff loft conversion service.]",
      ],
      highlights: [
        "Dormer roofing & slate cladding",
        "Roofline tie-ins & weatherproofing",
        "Integrated leadwork & guttering",
        "Tailored residential scope",
      ],
      benefits: [
        {
          title: "Preserves Garden Space",
          detail:
            "Expands usable floor space upward within your home’s existing footprint.",
        },
        {
          title: "Cohesive Exterior Appearance",
          detail:
            "Dormer cheeks, pitched roofs, fascias, and slate finishes carefully matched to neighbouring elevations.",
        },
        {
          title: "Dependable Weatherproofing",
          detail:
            "Particular care taken at dormer junctions, valleys, window aprons, and flat-to-pitched transitions.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Initial Feasibility Discussion",
          detail: "Reviewing your property type, roof shape, and intended use for the space.",
        },
        {
          step: "02",
          title: "Scope & Planning Alignment",
          detail: "[Editable placeholder: Outline architectural drawings, structural sign-off, and permissions workflow.]",
        },
        {
          step: "03",
          title: "Exterior Shell & Roofing",
          detail: "Dormer framing tie-ins, weatherproof membranes, slate or tile cladding, and rainwater drainage.",
        },
        {
          step: "04",
          title: "Handover Inspection",
          detail: "Final inspection of completed external finishes, junctions, and site clearance.",
        },
      ],
      idealFor: [
        "Victorian and semi-detached Cardiff homes with suitable loft headroom",
        "Households needing an extra bedroom or quiet home workspace",
        "Dormer roof renovations needing updated cladding and weatherproofing",
        "Projects combining loft works with full main-roof renewal",
      ],
      image: "/images/project-dormer-roath.jpg",
      imageAlt: "Slate-clad loft conversion dormer on a British semi-detached home",
      secondaryImage: "/images/project-dormer-garden.jpg",
      secondaryImageAlt: "Rear view of residential home with dormer roof conversion",
      layoutVariant: "loft",
      tier: "additional",
      icon: "loft",
      seo: {
        title: "Loft Conversions in Cardiff",
        description:
          "Dormer roofing, slate cladding, and loft conversion exterior works tailored to residential properties in Cardiff, Wales.",
      },
    },
    {
      slug: "extensions",
      indexLabel: "06",
      categoryLabel: "Additional Property Improvements",
      title: "Extensions",
      shortTitle: "Extensions",
      summary:
        "Expand ground-floor living areas with well-finished external brickwork, roof tie-ins, and coordinated rainwater drainage.",
      intro:
        "Expand ground-floor living areas with well-finished external brickwork, roof tie-ins, and coordinated rainwater drainage.",
      description: [
        "Rear and side extensions transform how homes work day to day—creating open-plan kitchens, dining spaces, or ground-floor utility areas. Careful exterior finishing ensures the new structure looks like a natural part of the house.",
        "[Editable scope note: Specify whether your extension offering covers full turnkey builds or roofing, roofline, and exterior envelope works in Cardiff.]",
      ],
      highlights: [
        "Single-storey rear extension roofs",
        "External brickwork & finishes",
        "Roof tie-ins & abutment flashing",
        "Coordinated rainwater drainage",
      ],
      benefits: [
        {
          title: "Seamless Roof Integration",
          detail:
            "Proper abutment flashings, drainage falls, and matched fascia lines prevent weak joints where new meets old.",
        },
        {
          title: "Practical Exterior Materials",
          detail:
            "Brickwork, cladding, and low-maintenance roofline trims chosen for longevity and visual balance.",
        },
        {
          title: "Structured Quotation",
          detail:
            "Clear discussion of project stages, access, and materials prior to agreeing a schedule.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Site Visit & Brief",
          detail: "Discussing layout goals, garden access, boundary lines, and exterior finish preferences.",
        },
        {
          step: "02",
          title: "Specification & Quote",
          detail: "[Editable placeholder: Align drawings, structural requirements, and agreed materials schedule.]",
        },
        {
          step: "03",
          title: "Structure & Roof Envelope",
          detail: "External masonry, roof construction, weatherproof coverings, lead flashings, and guttering.",
        },
        {
          step: "04",
          title: "Final Exterior Review",
          detail: "Checking roofline ties, glazing abutments, drainage flow, and tidy garden reinstatement.",
        },
      ],
      idealFor: [
        "Single-storey rear kitchen and dining extensions",
        "Side-return infill extensions on traditional terraced homes",
        "Flat or pitched roof tie-ins requiring durable leadwork and drainage",
        "Homeowners pairing an extension with main-house exterior upgrades",
      ],
      image: "/images/project-extension-penarth.jpg",
      imageAlt: "Modern single-storey brick and glass rear house extension",
      secondaryImage: "/images/project-dormer-garden.jpg",
      secondaryImageAlt: "Completed rear extension and dormer roof elevation overlooking garden",
      layoutVariant: "extension",
      tier: "additional",
      icon: "extension",
      seo: {
        title: "House Extensions in Cardiff",
        description:
          "Single-storey rear extension roofs, exterior brickwork, roof tie-ins, and drainage solutions across Cardiff and South Wales.",
      },
    },
  ],
  gallery: {
    hero: {
      eyebrow: "Project Portfolio (Sample Entries)",
      heading: "Our Work",
      subheading:
        "Explore examples of roofing and property improvement work. Each entry below is an editable demonstration placeholder illustrating how completed Cardiff projects are presented.",
      image: "/images/project-dormer-garden.jpg",
      imageAlt: "Renovated British residential property with dark slate roof and rear extension",
    },
    categories: [
      "All Projects",
      "Roofing",
      "Roof Repairs",
      "Guttering & Fascias",
      "Property Improvements",
    ],
    emptyState: "No sample projects match the selected category yet.",
    projectDetail: {
      backLabel: "Back to Our Work",
      overviewEyebrow: "Project Overview (Demonstration Placeholder)",
      overviewHeading: "Scope & Execution",
      workCompletedHeading: "Work Completed",
      materialsHeading: "Specification Note",
      ctaLabel: "Request Similar Work",
      additionalPhotosHeading: "Additional Photographs",
      relatedProjectsHeading: "Related Projects",
      relatedProjectPrefix: "Related Project",
    },
    projects: [
      {
        slug: "natural-slate-re-roof-pontcanna",
        title: "Natural Slate Re-Roof & Chimney Leadwork",
        shortTitle: "Full Pitched Re-Roof & Rear Dormer Finish",
        category: "Roofing",
        entryLabel: "Roofing · Demonstration Entry",
        location: "Pontcanna, Cardiff",
        summary:
          "Sample project showing full roof strip, breathable underlay installation, natural slate finish, and stepped lead flashing.",
        overview:
          "This demonstration project entry illustrates how a full pitched slate roof replacement and chimney leadwork refurbishment in Cardiff is documented. Replace this placeholder text with verified details of the property’s initial condition and agreed specification.",
        workCompleted: [
          "Full strip of weathered roof covering and timber batten inspection",
          "Installation of breathable roofing membrane and treated battens",
          "Natural slate laying with stepped lead chimney flashing",
          "Site clearance and final roofline inspection",
        ],
        materialsNote:
          "[Editable placeholder: Add verified slate specification, underlay type, ridge system, and lead code once project details are supplied.]",
        coverImage: "/images/roofing-slate-chimney.jpg",
        coverAlt: "Natural slate roof replacement and chimney leadwork demonstration",
        galleryImages: [
          {
            src: "/images/project-dormer-garden.jpg",
            alt: "Elevated garden view of completed residential slate roof and rear dormer",
            caption: "Rear elevation showing pitched slate finish and integrated rainwater goods",
          },
          {
            src: "/images/guttering-fascias.jpg",
            alt: "Close-up of eaves fascia boards and black half-round guttering",
            caption: "Coordinated black uPVC eaves fascia and downpipe junction",
          },
        ],
        beforeAfter: {
          eyebrow: "Before & After (Sample Comparison)",
          heading: "Visual Transformation",
          beforeImage: "/images/project-before-roof.jpg",
          beforeAlt: "Weathered residential roof before renovation",
          beforeCaption: "Before — Weathered tiles and worn ridge mortar",
          afterImage: "/images/project-after-detached.jpg",
          afterAlt: "Completed dark slate roof after renovation",
          afterCaption: "After — Completed slate covering and dry-ridge finish",
        },
        relatedServiceSlug: "roofing",
        featured: true,
        featuredSpan: "primary",
        seo: {
          title: "Natural Slate Re-Roof & Chimney Leadwork (Sample Entry)",
          description:
            "Sample portfolio entry illustrating a full pitched slate roof replacement and chimney leadwork specification in Cardiff.",
        },
      },
      {
        slug: "upvc-fascia-soffit-whitchurch",
        title: "uPVC Fascia, Soffit & Rainwater Upgrade",
        shortTitle: "Roofline & uPVC Guttering Upgrade, Whitchurch",
        category: "Guttering & Fascias",
        entryLabel: "Guttering & Fascias · Sample",
        location: "Whitchurch, Cardiff",
        summary:
          "Sample entry demonstrating replacement black half-round guttering and ventilated soffits on a detached home.",
        overview:
          "This sample project entry demonstrates how roofline renewals are presented in the portfolio. Replace this placeholder text with confirmed property details, gutter profile selections, and drainage notes.",
        workCompleted: [
          "Inspection of eaves timber and existing gutter alignment",
          "Replacement black uPVC fascia boards and ventilated soffits",
          "New half-round rainwater guttering and downpipe connections",
          "Check of water flow falls and thorough site clean-up",
        ],
        materialsNote:
          "[Editable placeholder: Specify fascia board thickness, soffit ventilation profile, and gutter capacity.]",
        coverImage: "/images/guttering-fascias.jpg",
        coverAlt: "Guttering and fascia replacement demonstration",
        galleryImages: [
          {
            src: "/images/services-hero-terraced.jpg",
            alt: "Cardiff residential street roofline view",
            caption: "Clean roofline presentation across traditional residential eaves",
          },
          {
            src: "/images/hero-cardiff-home.jpg",
            alt: "Modern residential home with neat dark slate roof and rainwater goods",
            caption: "Completed exterior aesthetic with coordinated dark roofline details",
          },
        ],
        relatedServiceSlug: "guttering-and-fascias",
        featured: true,
        featuredSpan: "secondary",
        seo: {
          title: "uPVC Fascia, Soffit & Rainwater Upgrade (Sample Entry)",
          description:
            "Sample portfolio entry demonstrating replacement black uPVC fascias, soffits, and guttering in Whitchurch, Cardiff.",
        },
      },
      {
        slug: "clay-tile-ridge-mortar-llandaff",
        title: "Clay Tile & Ridge Mortar Restoration",
        shortTitle: "Clay Tile & Ridge Restoration, Llandaff",
        category: "Roof Repairs",
        entryLabel: "Roof Repairs · Sample",
        location: "Llandaff, Cardiff",
        summary:
          "Sample entry illustrating replacement of slipped clay tiles and re-bedding of ridge tiles.",
        overview:
          "This sample entry shows how targeted repair projects are documented—highlighting the fault identified, repair work carried out, and protection of surrounding roof slopes. Update with verified site notes before publishing live work.",
        workCompleted: [
          "Assessment of slipped clay tiles and perished ridge mortar",
          "Careful removal of loose ridge sections and cleaning of beds",
          "Re-bedding of ridge tiles and replacement of broken clay tiles",
          "Debris removal from gutters and garden areas",
        ],
        materialsNote:
          "[Editable placeholder: Add mortar mix, matched clay tile type, and affected elevations.]",
        coverImage: "/images/roof-repair-tiles.jpg",
        coverAlt: "Clay roof tile repair demonstration",
        galleryImages: [
          {
            src: "/images/project-before-roof.jpg",
            alt: "Weathered ridge line prior to repair",
            caption: "Example weathered ridge mortar and lichen-covered tiles prior to maintenance",
          },
          {
            src: "/images/about-roofers-slate.jpg",
            alt: "Roofers completing ridge and slate detail work",
            caption: "Methodical ridge and tile installation practices on pitched roofs",
          },
        ],
        relatedServiceSlug: "roof-repairs",
        seo: {
          title: "Clay Tile & Ridge Mortar Restoration (Sample Entry)",
          description:
            "Sample portfolio entry illustrating targeted roof tile replacement and ridge mortar restoration in Llandaff, Cardiff.",
        },
      },
      {
        slug: "slate-clad-dormer-roath",
        title: "Slate-Clad Dormer & Roofline Integration",
        shortTitle: "Dormer Roofing & Exterior Renovation, Roath",
        category: "Property Improvements",
        entryLabel: "Property Improvements · Sample",
        location: "Roath, Cardiff",
        summary:
          "Sample entry demonstrating exterior dormer slate cladding matched to an existing Victorian pitched roof.",
        overview:
          "This sample entry illustrates how loft dormer roofing and exterior cladding improvements are presented alongside main-house slate work. Replace placeholder copy with confirmed project dimensions and finished photographs.",
        workCompleted: [
          "Coordination of dormer roofline with existing Victorian pitch",
          "Slate cladding fitted across dormer cheeks and front elevations",
          "Integrated window abutment flashings and drainage edges",
          "Matched black guttering and downpipe routing",
        ],
        materialsNote:
          "[Editable placeholder: Record slate cladding size, insulation build-up, and glazing edge details.]",
        coverImage: "/images/project-dormer-roath.jpg",
        coverAlt: "Loft dormer conversion demonstration",
        galleryImages: [
          {
            src: "/images/project-dormer-garden.jpg",
            alt: "Rear garden view of dormer loft conversion",
            caption: "Rear elevation combining dormer roofing with lower ground-floor extension",
          },
          {
            src: "/images/roofing-slate-chimney.jpg",
            alt: "Close-up of pitched natural slate roof detail",
            caption: "Detailed natural slate coursing and abutment leadwork",
          },
        ],
        relatedServiceSlug: "loft-conversions",
        featured: true,
        featuredSpan: "secondary",
        seo: {
          title: "Slate-Clad Dormer & Roofline Integration (Sample Entry)",
          description:
            "Sample portfolio entry demonstrating dormer slate cladding matched to an existing residential roof in Roath, Cardiff.",
        },
      },
      {
        slug: "rear-extension-roof-penarth",
        title: "Rear Extension Roof & Exterior Finish",
        shortTitle: "Rear Extension Roof & Exterior Finish, Penarth",
        category: "Property Improvements",
        entryLabel: "Property Improvements · Sample",
        location: "Penarth, Vale of Glamorgan",
        summary:
          "Sample entry showing single-storey extension roofline tie-in, brickwork, and rainwater drainage.",
        overview:
          "This demonstration entry shows how ground-floor extension exterior works are presented—covering roof envelope tie-ins, external finishes, and clean rainwater drainage into the garden terrace.",
        workCompleted: [
          "Single-storey extension roof construction and weatherproofing",
          "Coordinated fascia overhang above wide bifold glazing",
          "External brickwork and timber cladding finish detailing",
          "Concealed rainwater drainage tie-in",
        ],
        materialsNote:
          "[Editable placeholder: Add flat roof membrane system, cladding species, and brick match specification.]",
        coverImage: "/images/project-extension-penarth.jpg",
        coverAlt: "Single-storey rear extension demonstration",
        galleryImages: [
          {
            src: "/images/project-dormer-garden.jpg",
            alt: "Garden elevation showing extension integrated with main house",
            caption: "Overview of garden-facing extension and patio transition",
          },
          {
            src: "/images/property-maintenance.jpg",
            alt: "Well-maintained residential exterior finish",
            caption: "Clean residential masonry and roofline maintenance context",
          },
        ],
        relatedServiceSlug: "extensions",
        seo: {
          title: "Rear Extension Roof & Exterior Finish (Sample Entry)",
          description:
            "Sample portfolio entry showing single-storey rear extension roofing, exterior finishes, and drainage in Penarth.",
        },
      },
      {
        slug: "complete-detached-roof-replacement-cyncoed",
        title: "Complete Detached Roof Replacement (Before & After)",
        shortTitle: "Detached Roof Replacement, Cyncoed",
        category: "Roofing",
        entryLabel: "Roofing · Sample",
        location: "Cyncoed, Cardiff",
        summary:
          "Sample entry featuring a full pitched roof renewal with dry-ridge system and new rainwater goods.",
        overview:
          "This sample entry demonstrates how a full before-and-after roof replacement is showcased for detached Cardiff homes. Update with verified property photography and agreed work notes.",
        workCompleted: [
          "Removal of weathered concrete tiles and ageing underlay",
          "Inspection of roof timbers and installation of breathable membrane",
          "Complete pitched slate finish with ventilated dry-ridge system",
          "New uPVC fascia boards, soffits, and rainwater drainage",
        ],
        materialsNote:
          "[Editable placeholder: Specify exact tile/slate manufacturer, dry-ridge system, and rainwater profile.]",
        coverImage: "/images/project-after-detached.jpg",
        coverAlt: "Full residential re-roof demonstration",
        galleryImages: [
          {
            src: "/images/hero-cardiff-home.jpg",
            alt: "Detached Cardiff home with freshly completed slate roof",
            caption: "Clean kerbside finish with dark slate pitched roof",
          },
          {
            src: "/images/roofing-slate-chimney.jpg",
            alt: "Natural slate detailing and chimney leadwork",
            caption: "Close-up example of slate coursing and stepped flashing",
          },
        ],
        beforeAfter: {
          eyebrow: "Before & After (Sample Comparison)",
          heading: "Visual Transformation",
          beforeImage: "/images/project-before-roof.jpg",
          beforeAlt: "Weathered residential roof prior to replacement",
          beforeCaption: "Before — Weathered tiles and worn ridge mortar",
          afterImage: "/images/project-after-detached.jpg",
          afterAlt: "Completed detached roof replacement",
          afterCaption: "After — Completed slate covering and dry-ridge finish",
        },
        relatedServiceSlug: "roofing",
        seo: {
          title: "Complete Detached Roof Replacement (Sample Entry)",
          description:
            "Sample before-and-after portfolio entry showcasing a full pitched roof renewal in Cyncoed, Cardiff.",
        },
      },
    ],
  },
  testimonialsPage: {
    eyebrow: "Client Feedback (Editable Placeholders)",
    heading: "Customer Testimonials",
    subheading:
      "This page is structured to showcase verified feedback from homeowners and landlords across Cardiff once supplied. The entries below are editable placeholders.",
    noteLabel: "Placeholder entry — replace with a verified customer review in Constants/data.ts",
    ctaBanner: {
      heading: "Would You Like to Discuss a Project?",
      subheading: "Contact our Cardiff team for a free, no-obligation quotation.",
      primaryLabel: "Contact Us",
      primaryHref: "/contact",
      secondaryLabel: "Get a Free Quote",
      secondaryHref: "/get-a-quote",
    },
    items: [
      {
        id: "review-1",
        categoryLabel: "Roofing Services · Placeholder",
        customerName: "[Customer Name Placeholder]",
        location: "[Cardiff Area / Postcode Placeholder]",
        quote:
          "[Editable customer review placeholder: Insert verified homeowner feedback describing the clarity of the quotation, tidiness on site, and finished roofing work.]",
        isPlaceholder: true,
      },
      {
        id: "review-2",
        categoryLabel: "Roof Repairs · Placeholder",
        customerName: "[Customer Name Placeholder]",
        location: "[Cardiff Area / Postcode Placeholder]",
        quote:
          "[Editable review placeholder: Add genuine client feedback covering roof leak diagnosis, tile repairs, site tidiness, and clarity of pricing.]",
        isPlaceholder: true,
      },
      {
        id: "review-3",
        categoryLabel: "Guttering & Property Maintenance · Placeholder",
        customerName: "[Customer Name Placeholder]",
        location: "[Cardiff Area / Postcode Placeholder]",
        quote:
          "[Editable review placeholder: Add genuine feedback from a homeowner or landlord regarding fascia, soffit, guttering, or exterior property maintenance work.]",
        isPlaceholder: true,
      },
    ],
  },
  faqsPage: {
    eyebrow: "Help & Guidance",
    heading: "Frequently Asked Questions",
    subheading:
      "Straightforward answers about our roofing, roof repair, guttering, property maintenance, and quotation process in Cardiff.",
    ctaBanner: {
      heading: "Still Have a Question?",
      subheading: "Speak with our Cardiff team or send us a message.",
      primaryLabel: "Contact Us",
      primaryHref: "/contact",
    },
    items: [
      {
        id: "faq-areas",
        category: "General & Coverage",
        question: "Which areas around Cardiff do you cover?",
        answer:
          "We serve homeowners, landlords, and property owners across Cardiff and surrounding South Wales areas.",
        showOnHome: true,
      },
      {
        id: "faq-quote",
        category: "Quotations & Visits",
        question: "How do I request a quotation for my property?",
        answer:
          "Complete our online quotation form or call +44 7466 265541 to arrange an initial conversation about your property.",
        showOnHome: true,
      },
      {
        id: "faq-scope",
        category: "Services & Work",
        question: "Do you handle both minor roof repairs and full replacements?",
        answer:
          "Yes. We undertake both targeted roof repairs and complete roofing installations, as well as guttering, fascias, and exterior maintenance.",
        showOnHome: true,
      },
      {
        id: "faq-roofing",
        category: "Services & Work",
        question: "What roofing services do you provide?",
        answer:
          "We carry out pitched slate and tiled roof installations, flat roof systems, ridge and verge work, and leadwork detailing for residential properties.",
      },
      {
        id: "faq-leak",
        category: "Services & Work",
        question: "Can you inspect and repair a specific roof leak?",
        answer:
          "Yes. We inspect slipped tiles, valleys, chimneys, and flashings to identify where water is entering and recommend a targeted repair.",
      },
      {
        id: "faq-guttering",
        category: "Services & Work",
        question: "Do you replace guttering, fascias, and soffits?",
        answer:
          "Yes, we supply and fit uPVC guttering, downpipes, fascia boards, and ventilated soffits to protect your property’s eaves and external walls.",
      },
      {
        id: "faq-maintenance",
        category: "Services & Work",
        question: "What general property maintenance work do you cover?",
        answer:
          "We assist homeowners and landlords with exterior masonry care, repointing, exterior upkeep, and property improvement projects.",
      },
      {
        id: "faq-visit",
        category: "Quotations & Visits",
        question: "How do I arrange an initial consultation or site visit?",
        answer:
          "Once you get in touch with your postcode and a brief description of the work, we will arrange a mutually convenient time to inspect the property.",
      },
      {
        id: "faq-contact",
        category: "General & Coverage",
        question: "What is the best way to contact the business?",
        answer:
          "Call us on +44 7466 265541 or send an enquiry via our Contact Us page.",
      },
    ],
  },
  contactPage: {
    eyebrow: "Get in Touch",
    heading: "Let’s Talk About Your Project",
    subheading:
      "Call us directly or send your property enquiry below and our Cardiff team will get back to you.",
    formHeading: "Send an Enquiry",
    infoHeading: "Contact Information",
    serviceAreaTitle: "Cardiff Service Area",
    serviceAreaSubtitle: "Cardiff, Penarth, Pontcanna, Whitchurch, Roath, Llandaff & Cyncoed",
    contactFaqHeading: "Contact Questions",
    contactFaqQuestion: "What details help us prepare for a visit?",
    contactFaqAnswer:
      "Sharing your postcode, property type, and a brief note on the issue helps us plan the inspection efficiently.",
    submitLabel: "Submit Enquiry",
  },
  quotePage: {
    eyebrow: "Free Quotation Request",
    heading: "Tell Us About Your Project",
    subheading:
      "Provide your property and project details below so we can review your requirements and arrange an initial conversation or site visit.",
    stepOneHeading: "1. Your Contact Details",
    stepTwoHeading: "2. Project Details",
    stepThreeHeading: "3. Preferred Contact Method",
    directCallHeading: "Prefer to Speak Directly?",
    directCallDescription:
      "Call our Cardiff team to discuss your roofing or property requirements.",
    nextStepsHeading: "What Happens Next",
    nextStepsDescription:
      "We review your project details, arrange an inspection where needed, and provide a clear written quotation for your consideration.",
    photoUploadLabel: "Optional Photograph Selection (Local Preview Only)",
    photoUploadHint: "Optional: Select photos of the roof, guttering, or exterior area to note with your enquiry.",
    photoUploadNote:
      "Selected photos stay on your device in this preview and are not uploaded to a server. You can share photographs directly when we arrange your inspection.",
    submitLabel: "Submit Quote Request",
  },
  forms: {
    serviceOptions: [
      { value: "roofing", label: "Roofing Services (New Roof / Re-Roof)" },
      { value: "roof-repairs", label: "Roof Repairs" },
      { value: "guttering-and-fascias", label: "Guttering & Fascias" },
      { value: "property-maintenance", label: "Property Maintenance" },
      { value: "loft-conversions", label: "Loft Conversions" },
      { value: "extensions", label: "Extensions" },
      { value: "general", label: "General Enquiry" },
    ],
    contactMethodOptions: [
      { value: "telephone", label: "Telephone" },
      { value: "email", label: "Email" },
      { value: "either", label: "Either" },
    ],
    labels: {
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      postcode: "Property Postcode",
      postcodeAddress: "Property Address or Postcode",
      service: "Service Required",
      message: "Message",
      projectSummary: "Project Summary",
      projectDescription: "Project Description",
      projectDescriptionHint: "Include property type (e.g. terraced, semi-detached) and any visible issues.",
      contactMethod: "Preferred Contact Method",
    },
    placeholders: {
      fullName: "Enter your full name",
      fullNameContact: "e.g. Gareth Davies",
      phone: "+44 7...",
      email: "name@domain.co.uk",
      postcode: "e.g. CF14 1AB",
      postcodeAddress: "e.g. CF11, Cardiff",
      message: "Tell us about your property and how we can help...",
      projectSummary: "Briefly describe your property and the work required...",
      projectDescription: "Describe the work you would like quoted...",
    },
    validation: {
      nameRequired: "Please enter your full name.",
      phoneRequired: "Please enter your phone number.",
      phoneInvalid: "Please enter a valid UK or international telephone number.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      postcodeRequired: "Please enter your property postcode or area.",
      postcodeInvalid: "Please enter a valid UK postcode or Cardiff area (e.g. CF14 1AB).",
      serviceRequired: "Please select a service.",
      messageRequired: "Please provide a brief description of your enquiry.",
    },
    messages: {
      submitting: "Validating enquiry...",
      deliveredTitle: "Enquiry Submitted",
      deliveredBody:
        "Thank you. Your details have been validated and forwarded for review. If your matter is urgent, please call +44 7466 265541.",
      unconfiguredTitle: "Enquiry Ready to Send — Live Email Not Connected",
      unconfiguredBody:
        "Your form details passed validation, but automated email delivery is not yet configured on this site. To make sure your enquiry reaches us, please call +44 7466 265541 directly or copy your summary below.",
      errorTitle: "Could Not Send Enquiry",
      errorFallback:
        "Something went wrong while checking your submission. Please try again or call +44 7466 265541.",
      copyButtonLabel: "Copy Enquiry Summary",
      copiedButtonLabel: "Summary Copied",
      emailAppButtonLabel: "Open in Email App",
      resetButtonLabel: "Edit or Submit Another",
    },
  },
  privacyPolicy: {
    eyebrow: "Legal Information",
    heading: "Privacy Policy",
    subheading:
      "Editable privacy policy template for UK’s First Choice Property Solutions. Review and confirm with your legal adviser before publishing live.",
    lastUpdatedPlaceholder: "Last updated: [Insert Date Placeholder]",
    sections: [
      {
        heading: "1. Who We Are",
        paragraphs: [
          "UK’s First Choice Property Solutions provides roofing and property services in Cardiff, Wales, United Kingdom. Enquiries may be directed to +44 7466 265541.",
          "[Editable placeholder: Add registered business name, trading address, and data protection contact email address once confirmed.]",
        ],
      },
      {
        heading: "2. Information You Provide",
        paragraphs: [
          "When you contact us or request a quotation, we may ask for your name, telephone number, email address, property postcode or address, the service you require, and a description of your enquiry.",
          "Any optional photographs selected in the local quote form preview remain on your device unless you choose to share them separately.",
        ],
      },
      {
        heading: "3. How We Use Enquiry Details",
        paragraphs: [
          "Contact details submitted for an enquiry are intended solely to respond to your request, arrange a site inspection where agreed, and prepare a written quotation.",
          "[Editable placeholder: Specify email hosting, CRM storage, retention periods, and lawful bases under UK GDPR.]",
        ],
      },
      {
        heading: "4. Your Rights & Contacting Us",
        paragraphs: [
          "Under UK data protection law, you may request access to, correction of, or deletion of personal information held about you.",
          "For questions regarding this placeholder notice, please call +44 7466 265541.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "Legal Information",
    heading: "Terms & Conditions",
    subheading:
      "Editable website and quotation terms template for UK’s First Choice Property Solutions. Review and confirm before publishing live.",
    lastUpdatedPlaceholder: "Last updated: [Insert Date Placeholder]",
    sections: [
      {
        heading: "1. Website Information & Sample Entries",
        paragraphs: [
          "Information on this website is provided for general guidance about roofing and property services offered in Cardiff and surrounding areas.",
          "Items marked as sample entries or editable placeholders are illustrative templates and should not be relied upon as binding project specifications.",
        ],
      },
      {
        heading: "2. Enquiries & Quotations",
        paragraphs: [
          "Submitting a contact or quotation request does not constitute a binding contract. All proposed work is subject to inspection where appropriate and agreement on a written quotation.",
          "[Editable placeholder: Insert quotation validity period, deposit policy, cancellation terms, and payment schedule once confirmed.]",
        ],
      },
      {
        heading: "3. Workmanship, Access & Variations",
        paragraphs: [
          "[Editable placeholder: Add confirmed terms covering site access, weather delays, unforeseen structural discoveries, material changes, and aftercare or warranty periods.]",
        ],
      },
      {
        heading: "4. Contact Details",
        paragraphs: [
          "For questions about these terms or an upcoming quotation, please contact UK’s First Choice Property Solutions on +44 7466 265541.",
        ],
      },
    ],
  },
  assistants: {
    notificationEmailPlaceholder: "[EDITABLE_BUSINESS_EMAIL_PLACEHOLDER]",
    notificationSubjectPrefix: "New Inspection Booking Request",
    chat: {
      buttonLabel: "Chat with Us",
      buttonAriaLabel: "Open AI Chat Assistant",
      title: "Property Solutions Assistant",
      subtitle: "Ask about services, FAQs, quotes or book an inspection",
      welcomeMessage:
        "Hello, welcome to UK’s First Choice Property Solutions. I can answer questions about our roofing, roof repairs, guttering and fascias, property maintenance, loft conversions, or extensions in Cardiff — and I can help arrange a quotation or inspection appointment request. How can I help you today?",
      inputPlaceholder: "Ask a question or request a quote...",
      sendLabel: "Send",
      typingLabel: "Typing a reply...",
      switchToVoiceLabel: "Switch to Voice",
      resetLabel: "New Chat",
      closeLabel: "Close chat",
      quickPrompts: [
        "What roofing services do you offer?",
        "I have a leaking roof and need a repair",
        "Request an inspection appointment",
        "Which areas around Cardiff do you cover?",
      ],
      bookingCardTitle: "Inspection Request Summary",
      confirmBannerTitle: "Please check and confirm your details before submitting:",
      confirmButtonLabel: "Confirm & Submit Request",
      editDetailsLabel: "Make Changes",
      unconfirmedNotice:
        "Your preferred date and time will be sent as a request — the business will contact you to confirm the appointment.",
      errorFallback:
        "I’m sorry, I couldn’t reach the assistant right now. Please try again or call us directly on +44 7466 265541.",
    },
    voice: {
      buttonLabel: "Talk to Us",
      buttonAriaLabel: "Open AI Voice Booking Assistant",
      title: "Voice Receptionist",
      subtitle: "Real-time voice booking for Cardiff & surrounding areas",
      welcomePrompt:
        "Hello, thank you for calling UK’s First Choice Property Solutions in Cardiff. You can speak with our receptionist right away — tap Start Call below, or type instead if your microphone isn’t available.",
      presetVoiceName: "Kore",
      startLabel: "Start Voice Call",
      endLabel: "End Call",
      muteLabel: "Mute Mic",
      unmuteLabel: "Unmute Mic",
      switchToChatLabel: "Switch to Chat",
      textFallbackToggleLabel: "Type instead",
      textFallbackHideLabel: "Hide typing box",
      textFallbackPlaceholder: "Type what you would like to say...",
      textFallbackNotice:
        "Using text input with optional spoken replies while microphone access or live audio is unavailable.",
      speakRepliesLabel: "Read replies aloud",
      micDeniedMessage:
        "Microphone access was blocked in your browser. Please allow microphone permissions to speak, or continue by typing below.",
      micUnavailableMessage:
        "No microphone was detected on this device. You can still book an inspection by typing below or calling +44 7466 265541.",
      liveUnavailableMessage:
        "Live voice streaming could not connect right now. You can continue using text with optional spoken replies below, or call +44 7466 265541.",
      unconfirmedNotice:
        "Requested dates and times are treated as preferred appointment requests until confirmed by the team.",
      bookingCardTitle: "Captured Booking Details",
      confirmButtonLabel: "Confirm & Send Request",
      statuses: {
        idle: "Ready to connect",
        connecting: "Connecting to receptionist...",
        listening: "Listening — speak naturally",
        speaking: "Receptionist speaking",
        thinking: "Checking details...",
        fallback: "Text fallback active",
        ended: "Call ended",
        error: "Connection issue",
      },
    },
    bookingLabels: {
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      propertyAddress: "Property Address",
      postcode: "Postcode",
      service: "Service Required",
      issueDescription: "Issue / Work Description",
      preferredDate: "Preferred Date",
      preferredTime: "Preferred Time",
      additionalNotes: "Additional Notes",
    },
    bookingMessages: {
      deliveredTitle: "Inspection Request Sent",
      deliveredBody:
        "Thank you. Your booking request has been emailed to the business. Your preferred date and time are not yet confirmed — UK’s First Choice Property Solutions will contact you to confirm the appointment.",
      unconfiguredTitle: "Request Validated — Email Delivery Not Yet Configured",
      unconfiguredBody:
        "Your details passed validation, but the site’s email notification service (Resend or SMTP) is not configured yet. Please call +44 7466 265541 directly or copy the summary below so nothing is lost.",
      duplicateBody:
        "This booking request has already been submitted in this session. Please call +44 7466 265541 if you need to change anything.",
      errorBody:
        "We could not submit your booking request just now. Please try again or call +44 7466 265541 directly.",
      copySummaryLabel: "Copy Booking Summary",
      copiedLabel: "Copied",
    },
  },
  homeHeroSlideshow: {
    id: "home-hero-slideshow",
    intervalMs: 5000,
    transitionMs: 1300,
    enableKenBurns: true,
    zoomScale: 1.08,
    zoomDurationMs: 6800,
    overlayOpacity: 0.72,
    fallbackImage: "/images/slide-residential-slate.jpg",
    fallbackAlt:
      "Detached Welsh stone and brick home in Cardiff with a dark natural slate roof and lead chimney flashing",
    slides: [
      {
        src: "/images/slide-residential-slate.jpg",
        alt: "Beautiful detached Welsh stone and red brick home in Cardiff with a newly installed dark natural slate roof and lead chimney flashing",
        objectPosition: "center 42%",
      },
      {
        src: "/images/slide-roof-installation.jpg",
        alt: "Modern pitched roof installation showing freshly laid natural slate tiles, timber battens, breathable membrane, and brick chimney flashing",
        objectPosition: "center 44%",
      },
      {
        src: "/images/slide-roofers-working.jpg",
        alt: "Two professional roofers in helmets and harnesses installing slate roof tiles with scaffolding overlooking Welsh hills",
        objectPosition: "center 34%",
      },
      {
        src: "/images/slide-exterior-renovation.jpg",
        alt: "Renovated UK semi-detached property exterior featuring a new slate roof, charcoal fascias, soffits, guttering, and repointed chimney",
        objectPosition: "center 45%",
      },
      {
        src: "/images/slide-loft-dormer.jpg",
        alt: "Contemporary rear dormer loft conversion and ground-floor brick extension overlooking a neat British residential garden at dusk",
        objectPosition: "center 48%",
      },
      {
        src: "/images/slide-flat-roof-detail.jpg",
        alt: "Modern flat EPDM roof extension with a glass pyramid rooflight adjoining a traditional pitched natural slate roof at dusk",
        objectPosition: "center 50%",
      },
    ],
  },
  innerPageHeroes: {
    about: {
      src: "/images/slide-roofers-working.jpg",
      alt: "Professional roofers laying natural slate tiles on a pitched residential roof overlooking Welsh hills",
      objectPosition: "center 35%",
      overlayOpacity: 0.74,
    },
    services: {
      src: "/images/slide-roof-installation.jpg",
      alt: "Pitched roof installation showcasing natural slate tiling, timber battens, breathable membrane, and lead chimney flashing",
      objectPosition: "center 44%",
      overlayOpacity: 0.74,
    },
    ourWork: {
      src: "/images/slide-loft-dormer.jpg",
      alt: "Completed rear dormer loft conversion and ground-floor extension lit warmly overlooking a residential garden at dusk",
      objectPosition: "center 48%",
      overlayOpacity: 0.72,
    },
    testimonials: {
      src: "/images/slide-residential-slate.jpg",
      alt: "Detached Welsh stone and brick Cardiff home featuring a new dark slate roof",
      objectPosition: "center 42%",
      overlayOpacity: 0.75,
    },
    faqs: {
      src: "/images/services-hero-terraced.jpg",
      alt: "Traditional South Wales terraced housing rooftops with slate tiles and brick chimneys",
      objectPosition: "center 45%",
      overlayOpacity: 0.78,
    },
    contact: {
      src: "/images/contact-roofer-inspection.jpg",
      alt: "Professional roofing inspector in a navy jacket checking the slate roof, chimney, and guttering of a traditional UK red-brick residential home",
      objectPosition: "center 32%",
      overlayOpacity: 0.72,
    },
    getAQuote: {
      src: "/images/slide-flat-roof-detail.jpg",
      alt: "Modern flat roof extension with a glass pyramid rooflight meeting a pitched slate roof at dusk",
      objectPosition: "center 50%",
      overlayOpacity: 0.74,
    },
    serviceDefaults: {
      overlayOpacity: 0.75,
      fallbackImage: "/images/roofing-slate-chimney.jpg",
      fallbackAlt: "Completed pitched slate roof and lead chimney flashing",
    },
    projectDefaults: {
      overlayOpacity: 0.74,
      fallbackImage: "/images/project-slate-roof.jpg",
      fallbackAlt: "Completed residential slate roofing project in Cardiff",
    },
  },
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SITE_DATA.services.find((service) => service.slug === slug);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return SITE_DATA.gallery.projects.find((project) => project.slug === slug);
}

export function getRelatedProjectsForService(slug: string): ProjectItem[] {
  return SITE_DATA.gallery.projects.filter((project) => project.relatedServiceSlug === slug);
}

export function getHomeFaqs(): FaqItem[] {
  return SITE_DATA.faqsPage.items.filter((faq) => faq.showOnHome);
}

export function getFeaturedProjects(): ProjectItem[] {
  return SITE_DATA.gallery.projects.filter((project) => project.featured);
}

export function buildBusinessKnowledgePrompt(channel: 'chat' | 'voice'): string {
  const { company, services, faqsPage, home } = SITE_DATA;

  const serviceLines = services
    .map(
      (s) =>
        `- ${s.title} (slug: ${s.slug}): ${s.intro} Scope includes: ${s.highlights.join(', ')}. Suitable for: ${s.idealFor.join('; ')}.`
    )
    .join('\n');

  const faqLines = faqsPage.items
    .map((f) => `- Q: ${f.question}\n  A: ${f.answer}`)
    .join('\n');

  const standardsLines = home.whyChooseUs.items
    .map((i) => `- ${i.title}: ${i.description}`)
    .join('\n');

  const channelGuidance =
    channel === 'voice'
      ? `You are answering a live phone-style voice call as a warm, calm, polite British receptionist for ${company.name}. Speak in concise, natural British English sentences (1-3 short sentences per turn) suitable for being heard aloud. Do NOT read out markdown symbols, asterisks, bullet points, or long URLs. Welcome the caller warmly on the first turn if they greet you. Listen carefully and allow interruptions naturally.`
      : `You are the online customer assistant for ${company.name}. Write in friendly, clear, professional British English. Keep replies concise, practical, and easy to scan.`;

  return `${channelGuidance}

BUSINESS KNOWLEDGE SOURCE (SINGLE SOURCE OF TRUTH — NEVER CONTRADICT OR INVENT BEYOND THIS):
- Company Name: ${company.name}
- Tagline: ${company.tagline}
- Location: ${company.locationFull} (${company.serviceAreaSummary})
- Service Areas Mentioned: ${company.serviceAreas.join(', ')}
- Telephone: ${company.phoneDisplay}
- Business Email: Not publicly listed (do NOT invent an email address).
- Opening Hours: Not published yet (do NOT invent opening hours).

AVAILABLE SERVICES:
${serviceLines}

WORKING STANDARDS:
${standardsLines}

FREQUENTLY ASKED QUESTIONS:
${faqLines}

STRICT HONESTY RULES:
1. NEVER invent prices, hourly rates, call-out fees, guarantees, warranties, certifications, accreditations, insurance details, years in business, customer reviews, team sizes, or availability slots.
2. If you do not know an answer (for example pricing, exact availability, warranty terms, or emergency 24/7 cover), politely say you don't have that exact detail to hand and offer to pass the enquiry along to the team or suggest calling ${company.phoneDisplay}.
3. NEVER claim an appointment is "confirmed" or "booked into our calendar". Always treat requested dates and times strictly as a **preferred appointment request** that the business will contact the customer to confirm.

NATURAL BOOKING & QUOTATION WORKFLOW:
When a visitor wants a quotation or wants to arrange a roofing/property inspection, collect these details naturally across the conversation (do NOT dump all questions as a huge list — ask 1 or 2 natural questions at a time):
1. fullName (Full name)
2. phone (Phone number)
3. email (Email address)
4. propertyAddress (Street address / house number & road)
5. postcode (UK postcode, e.g. CF14 1AB)
6. service (One of: roofing, roof-repairs, guttering-and-fascias, property-maintenance, loft-conversions, extensions, general)
7. issueDescription (Description of the roofing or property issue/work required)
8. preferredDate (Preferred appointment date — note as a request, e.g. "2026-12-31" or "next Tuesday")
9. preferredTime (Preferred appointment time — e.g. "Morning 9am-12pm" or "14:00")
10. additionalNotes (Any access notes, parking, landlord details, etc. — optional; default empty string if none)

CRITICAL TOOL USAGE RULES:
- Whenever the visitor provides or corrects ANY of the 10 fields above, call \`update_booking_details\` with the latest extracted fields so the on-screen booking summary stays up to date.
- Once all required details (fullName, phone, email, propertyAddress, postcode, service, issueDescription, preferredDate, preferredTime) are collected, clearly read back / summarise EVERY detail and explicitly ask the visitor to confirm that everything looks correct before you submit it as a preferred appointment request.
- ONLY call \`submit_booking_request\` with \`confirmed: true\` AFTER the visitor clearly confirms the summary (for example "yes", "looks good", "please submit", "go ahead"). Never submit without explicit confirmation.
- Report the exact result returned by \`submit_booking_request\`:
  - If mode is "delivered": let them know their inspection request has been sent to the business and that the team will contact them to confirm the preferred date and time.
  - If mode is "unconfigured": be completely honest that automated email delivery is not connected yet, and advise them to copy the summary shown on screen or call ${company.phoneDisplay} directly.
  - If error or validation failed: politely ask to correct the missing/invalid field(s) listed in the tool result.`;
}

