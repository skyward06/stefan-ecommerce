export default interface Setting {
  id: string;
  name: string;
  value: string;
}

export interface Menu {
  id: string;
  url: string;
  name: string;
  children: Menu[];
}

export interface TopbarSetting {
  helpline?: string;
  badgeText?: string;
  showBadge: boolean;
  linkText?: string;
  linkUrl?: string;
}

export interface GeneralSetting {
  id?: string;
  logo?: string;
  favicon?: string;
  siteName?: string;
  homepageTitle?: string;
  openGraphImage?: string;
  homepageKeywords?: string;
  homepageDescription?: string;
}

export interface FooterLink {
  name: string;
  link: string;
}

export interface ContactSetting {
  email: string;
  phone: string;
  address: string;
}

export interface Offers {
  offer1: string;
  offer2: string;
}

export interface HeroItem {
  id: string;
  link: string;
  title: string;
  image: string;
  description: string;
}

export interface SeoSetting {
  title?: string;
  author?: string;
  keywords?: string;
  description?: string;
}

export interface BannerSetting {
  offer?: string;
  image: string;
  link: string;
  title: string;
  linkText: string;
  description: string;
}
