export type DocumentType = "privacy-policy" | "terms-conditions" | "both";

export type Platform =
  | "website"
  | "ios-app"
  | "android-app"
  | "desktop-app"
  | "browser-extension";

export type DataType =
  | "name"
  | "email"
  | "phone"
  | "address"
  | "payment"
  | "location"
  | "device-info"
  | "usage-data"
  | "cookies";

export type ThirdPartyService = {
  id: string;
  name: string;
  category:
    | "analytics"
    | "advertising"
    | "payment"
    | "social"
    | "cloud"
    | "email"
    | "remarketing";
};

export type ComplianceFramework = "gdpr" | "ccpa" | "caloppa" | "coppa";

export interface FormData {
  // Step 1: Document Type
  documentType: DocumentType;

  // Step 2: Platform Selection
  platforms: Platform[];

  // Step 3: Business Information
  companyName: string;
  websiteUrl: string;
  contactEmail: string;
  appStoreUrl?: string;
  playStoreUrl?: string;

  // Step 4: Geographic Coverage
  countries: string[];
  complianceFrameworks: ComplianceFramework[];

  // Step 5: Data Collection
  dataCollected: DataType[];

  // Step 6: Third-Party Services
  thirdPartyServices: string[];

  // Step 7: Data Usage
  dataUsagePurposes: string[];

  // Step 8: User Rights
  provideDataAccess: boolean;
  provideDataDeletion: boolean;
  provideDataCorrection: boolean;
  provideOptOut: boolean;
}

export const INITIAL_FORM_DATA: FormData = {
  documentType: "both",
  platforms: [],
  companyName: "",
  websiteUrl: "",
  contactEmail: "",
  countries: [],
  complianceFrameworks: [],
  dataCollected: [],
  thirdPartyServices: [],
  dataUsagePurposes: [],
  provideDataAccess: true,
  provideDataDeletion: true,
  provideDataCorrection: true,
  provideOptOut: true,
};

export interface LLMReviewData {
  location: string;
  serviceType: string;
  city: string;
  website: string;
}

export interface LLMSuggestion {
  id: string;
  documentType: "privacy-policy" | "terms-conditions";
  section: string;
  issue: string;
  suggestion: string;
  accepted?: boolean;
}

export interface LLMReviewResponse {
  overallScore: number;
  summary: string;
  suggestions: LLMSuggestion[];
}
