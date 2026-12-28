export interface NavLink {
  label: string;
  href: string;
}

export const primaryNav: NavLink[] = [
  { label: 'Home', href: '/index.html' },
  { label: 'About Us', href: '/about.html' },
];

/** Footer "Services" column: each opens that tab on the Services page. */
export const servicesNav: NavLink[] = [
  { label: 'Mechanical', href: '/services.html#mechanical' },
  { label: 'Electrical', href: '/services.html#electrical' },
  { label: 'Offshore', href: '/services.html#offshore' },
];

export const secondaryNav: NavLink[] = [
  { label: 'Careers', href: '/careers.html' },
  { label: 'Certifications', href: '/certifications.html' },
  { label: 'Contact Us', href: '/contact.html' },
];

export const footerQuickLinks: NavLink[] = [
  { label: 'About Us', href: '/about.html' },
  { label: 'Services', href: '/services.html' },
  { label: 'Careers', href: '/careers.html' },
  { label: 'Certifications', href: '/certifications.html' },
  { label: 'Contact Us', href: '/contact.html' },
];
