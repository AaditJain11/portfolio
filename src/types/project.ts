export interface ProjectLink {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectSubLink {
  label: string;
  detail: string;
  url: string;
}

export interface ProjectMediaImage {
  src: string;
  alt: string;
  caption: string;
}

export type ProjectMedia =
  | {
      type: 'images';
      items: ProjectMediaImage[];
      placeholderNote?: string;
    }
  | {
      type: 'scrip-preview';
      placeholderNote?: string;
    }
  | {
      type: 'spidy-canvas';
      placeholderNote?: string;
    }
  | {
      type: 'ringbreaker-preview';
      placeholderNote?: string;
    };

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeTone: 'amber' | 'teal' | 'slate';
  description: string;
  highlights: string[];
  tags: string[];
  stack: string[];
  links: ProjectLink[];
  subLinks?: ProjectSubLink[];
  media: ProjectMedia;
}
