export type LocaleCode =
  | "id"
  | "jv"
  | "su"
  | "ban"
  | "min"
  | "bjn"
  | "nij"
  | "bug"
  | "mak"
  | "abs";

export type LocaleStatus = "complete" | "draft";

export interface LocaleMeta {
  code: LocaleCode;
  name: string;
  nativeName: string;
  region: string;
  script: "Latin";
  status: LocaleStatus;
  shortLabel: string;
}

export const DEFAULT_LOCALE: LocaleCode = "id";

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  {
    code: "id",
    name: "Bahasa Indonesia",
    nativeName: "Bahasa Indonesia",
    region: "Nasional",
    script: "Latin",
    status: "complete",
    shortLabel: "ID",
  },
  {
    code: "jv",
    name: "Bahasa Jawa",
    nativeName: "Basa Jawa",
    region: "Jawa",
    script: "Latin",
    status: "draft",
    shortLabel: "JV",
  },
  {
    code: "su",
    name: "Bahasa Sunda",
    nativeName: "Basa Sunda",
    region: "Jawa Barat",
    script: "Latin",
    status: "draft",
    shortLabel: "SU",
  },
  {
    code: "ban",
    name: "Bahasa Bali",
    nativeName: "Basa Bali",
    region: "Bali",
    script: "Latin",
    status: "draft",
    shortLabel: "BAN",
  },
  {
    code: "min",
    name: "Bahasa Minangkabau",
    nativeName: "Baso Minangkabau",
    region: "Sumatra",
    script: "Latin",
    status: "draft",
    shortLabel: "MIN",
  },
  {
    code: "bjn",
    name: "Bahasa Banjar",
    nativeName: "Basa Banjar",
    region: "Kalimantan",
    script: "Latin",
    status: "draft",
    shortLabel: "BJN",
  },
  {
    code: "nij",
    name: "Dayak Ngaju",
    nativeName: "Basa Dayak Ngaju",
    region: "Kalimantan",
    script: "Latin",
    status: "draft",
    shortLabel: "NIJ",
  },
  {
    code: "bug",
    name: "Bahasa Bugis",
    nativeName: "Basa Ugi'",
    region: "Sulawesi",
    script: "Latin",
    status: "draft",
    shortLabel: "BUG",
  },
  {
    code: "mak",
    name: "Bahasa Makassar",
    nativeName: "Basa Mangkasara'",
    region: "Sulawesi",
    script: "Latin",
    status: "draft",
    shortLabel: "MAK",
  },
  {
    code: "abs",
    name: "Melayu Ambon",
    nativeName: "Bahasa Ambon",
    region: "Maluku",
    script: "Latin",
    status: "draft",
    shortLabel: "ABS",
  },
];

export interface LocaleDictionary {
  _meta: {
    code: LocaleCode;
    name: string;
    script: "Latin";
    status: LocaleStatus;
    note?: string;
  };
  ui: {
    skipToContent: string;
    navAriaLabel: string;
    joinCta: string;
    joinCtaShort: string;
    joinCtaDrawer: string;
    themeToLight: string;
    themeToDark: string;
    menuOpen: string;
    menuClose: string;
    langSwitcherLabel: string;
    langDraftNotice: string;
    langHelpLink: string;
    heroLead: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroTertiaryCta: string;
    heroScrollLabel: string;
    homeWhyEyebrow: string;
    homeWhyTitle: string;
    homeWhySubtitle: string;
    homeBeliefsEyebrow: string;
    homeBeliefsTitle: string;
    homeBeliefsSubtitle: string;
    homeSpacesEyebrow: string;
    homeSpacesTitle: string;
    homeSpacesSubtitle: string;
    homeSpacesCta: string;
    homeOpenBadge: string;
    homeOpenTitle: string;
    homeOpenSubtitle: string;
    homeOpenPrimaryCta: string;
    homeOpenSecondaryCta: string;
    homeVisionEyebrow: string;
    homeVisionTitle: string;
    homeVisionLabel: string;
    homeClosingEyebrow: string;
    homeClosingTitlePrefix: string;
    homeClosingTitleHighlight: string;
    homeClosingSubtitle: string;
    homeClosingPrimaryCta: string;
    homeClosingSecondaryCta: string;
    footerTagline: string;
    footerColAbout: string;
    footerColSpace: string;
    footerMotto: string;
    footerJoinLink: string;
    programCountTemplate?: string;
    programFeaturedBadge?: string;
    homeValuesLink?: string;
    homeProgramsLink?: string;
    logoPause?: string;
    logoPlay?: string;
    logoAriaLabel?: string;
    draftBadge?: string;
    breadcrumbAria?: string;
    questionResonancePrefix?: string;
    questionNote?: string;
    spacesLoading?: string;
    spacesTopicsLabel?: string;
    spacesOfLabel?: string;
    stageLabel?: string;
    stepLabel?: string;
    stageNote?: string;
    stagePrevAria?: string;
    stageNextAria?: string;
  };
  nav: Record<string, string>;
  site: {
    fullName: string;
    subtitle: string;
    tagline: string;
    shortQuote: string;
    description: string;
    memberEmailBenefit: {
      badge: string;
      title: string;
      example: string;
      description: string;
    };
  };
  pages: Record<string, unknown>;
}
