export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface PartnerLogo {
  name: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface WorkflowStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  statusText: string;
  imageSrc?: string;
  metrics?: { label: string; value: string }[];
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface TechnicalFeature {
  title: string;
  category: "hardware" | "software" | "platform";
  description: string;
  specs: string[];
}
