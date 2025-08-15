
export interface NavItem {
  name: string;
  path: string;
  dropdown?: NavItem[];
}

export const navItems: NavItem[] = [
  { name: 'Home', path: '/' },
  { 
    name: 'About Us', 
    path: '/about',
    dropdown: [
      { name: 'Core Values', path: '/about#core-values' },
      { name: 'Management', path: '/about#management' }
    ]
  },
  { 
    name: 'Our Services', 
    path: '/services',
    dropdown: [
      { name: 'Specialist Consultation', path: '/services/specialist-consultation' },
      { name: 'Endoscopy', path: '/services/endoscopy' },
      { name: 'Day Care Surgical Services', path: '/services/day-care-surgery' },
      { name: 'General Consultation', path: '/services/general-consultation' },
      { name: 'Laboratory', path: '/services/laboratory' },
      { name: 'Pharmacy', path: '/services/pharmacy' },
      { name: 'Radiology', path: '/services/radiology' },
      { name: 'Nutrition and Wellness', path: '/services/nutrition-wellness' },
      { name: 'Mental Health Assessment', path: '/services/mental-health' },
      { name: 'Other Services', path: '/services/other-services' }
    ]
  },
  { name: 'Our Associates', path: '/associates' },
  { name: 'Contact Us', path: '/contact' },
  { name: 'Gallery', path: '/gallery' }
];
