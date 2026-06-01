export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface CoreExpertise {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SystemLayer {
  title: string;
  items: string[];
}

export interface ProjectDeployment {
  id: string;
  title: string;
  type: string;
  description: string;
  image: string;
  tags: string[];
  status: "active" | "optimal" | "testing" | "prototype";
  statusText: string;
  registerMap?: { address: string; name: string; value: string; desc: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  codeView?: string;
  image?: string;
}

export interface TimelineEvent {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  achievements: string[];
}
