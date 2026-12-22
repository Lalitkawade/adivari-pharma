import { Product } from './types';
import { COMPANY_DETAILS } from './companyDetails';

export const SITE_URL = 'https://www.adivaripharmaceuticals.com';

const PRODUCT_SLUG_OVERRIDES: Record<string, string> = {
  'prod-glutanzyme-600mg': 'glutanzyme-600mg',
  'prod-glutanzyme-tablets': 'glutanzyme-tablets',
  'prod-threptohepa-5000': 'threptohepa',
  'prod-esorior-40mg': 'esorior-40mg',
  'prod-cefusurj-1-5g': 'cefusurj-1-5g',
  'prod-meroxcess-1gm': 'meroxcess',
  'prod-colistibact': 'colistibact',
  'prod-tigajet-50mg': 'tigajet-50mg',
  'prod-tigastin-50mg': 'tigastin-50mg',
  'prod-cefushone-1-5gm': 'cefushone',
  'prod-minomist-100mg': 'minomist-100mg'
};

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function getProductSlug(product: Product): string {
  if (PRODUCT_SLUG_OVERRIDES[product.id]) {
    return PRODUCT_SLUG_OVERRIDES[product.id];
  }
  return slugifyText(product.name) || product.id;
}

export function findProductBySlug(products: Product[], slugOrId: string): Product | undefined {
  const normalized = slugOrId.toLowerCase();
  return products.find(
    (p) =>
      getProductSlug(p).toLowerCase() === normalized ||
      p.id.toLowerCase() === normalized ||
      slugifyText(p.name) === normalized
  );
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith('/') ? item.path : `/${item.path}`}`
    }))
  };
}

export function buildOrganizationReference() {
  return {
    '@type': 'MedicalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_DETAILS.legalName,
    url: `${SITE_URL}/`,
    email: COMPANY_DETAILS.contact.email,
    telephone: COMPANY_DETAILS.contact.phone
  };
}
