export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  linkedin: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ClientLogo {
  id: number;
  name: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface FrameworkItem {
  title: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  logo: string | null;
  image: string | null;
  color: string;
  description?: string;
  features: string[];
}
