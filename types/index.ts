export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  institution: string;
  location: string;
  metadata: {
    title: string;
    description: string;
  };
};

export type ServiceStatus = "AVAILABLE";

export type ServiceRequirement = {
  id: string;
  title: string;
  description?: string;
};

export type ServiceStep = {
  id: string;
  group?: string;
  groupDescription?: string;
  title: string;
  description: string;
  note?: string;
};

export type ServiceIssue = {
  id: string;
  question: string;
  answer: string;
};

export type ServiceAdditionalSection = {
  id: string;
  title: string;
  description?: string;
  items: string[];
};

export type ServiceIconName = "file-text" | "user-check" | "receipt";

export type ContentVerificationStatus = "PENDING_CONFIRMATION" | "VERIFIED";

export type ContentSource = "KP2KP" | "DJP" | "INTERNAL_GUIDANCE";

export type OfficialLinkConfig = {
  coretaxHome: string | null;
  npwpRegistration: string | null;
  accountActivation: string | null;
  billing: string | null;
  helpCenter: string | null;
  officialWebsite: string | null;
};

export type TutorialVideoStatus = ContentVerificationStatus;

export type TutorialVideo = {
  id: string;
  serviceSlug: string;
  title: string;
  description: string;
  url: string | null;
  sourceLabel: string | null;
  status: TutorialVideoStatus;
  updatedAt: string;
};

export type ServiceItem = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: ServiceIconName;
  href: string;
  keywords: string[];
  status: ServiceStatus;
  requirements: ServiceRequirement[];
  steps: ServiceStep[];
  commonIssues: ServiceIssue[];
  additionalSections?: ServiceAdditionalSection[];
  videoUrl: string | null;
  officialUrl: string | null;
  estimatedTime: string | null;
  updatedAt: string;
};

export type FaqCategory =
  | "GENERAL"
  | "NPWP"
  | "ACCOUNT_ACTIVATION"
  | "BILLING"
  | "TECHNICAL"
  | "SERVICE_GUIDANCE";

export type FaqStatus = "ACTIVE" | "DRAFT";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  keywords: string[];
  relatedServiceSlug?: string;
  status: FaqStatus;
  order: number;
  updatedAt: string;
};

export type ChatTemplateCategory =
  | "GENERAL"
  | "NPWP"
  | "ACCOUNT_ACTIVATION"
  | "BILLING"
  | "FOLLOW_UP"
  | "TROUBLESHOOTING";

export type ChatTemplateStatus = "ACTIVE" | "DRAFT";

export type ChatTemplate = {
  id: string;
  slug: string;
  title: string;
  category: ChatTemplateCategory;
  description: string;
  content: string;
  keywords: string[];
  relatedServiceSlug?: string;
  status: ChatTemplateStatus;
  updatedAt: string;
};

export type SearchResultType = "SERVICE" | "FAQ" | "CHAT_TEMPLATE";

export type SearchFilterType = "ALL" | SearchResultType;

export type SearchResultItem = {
  id: string;
  type: SearchResultType;
  title: string;
  description: string;
  href: string;
  keywords: string[];
  categoryLabel?: string;
  matchedFields?: string[];
  score: number;
  sourceId: string;
};
