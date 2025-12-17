export interface JobField {
  id: string;
  name: string;
  slug: string;
  jobCount?: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyImage?: string;
  fieldId: string;
  fieldName: string;
  location: string;
  postedDate: Date;
  description: string;
  requirements: string[];
  benefits: string[];
  status: 'draft' | 'published';
  featured?: boolean;
  applicationUrl?: string;
}

export interface FilterState {
  fields: string[];
  searchQuery: string;
}
