export const navigation = [
  {
    label: 'Ecommerce', slug: 'ecommerce', description: 'Manage products, promotions, shipping, carts, and customer segments.',
    children: [
      ['Ecommerce Overview', 'ecommerce-overview'], ['Manual Shipping', 'manual-shipping'], ['Post Office', 'post-office'], ['Add Product', 'add-product'], ['BOGO', 'bogo'], ['Coupons', 'coupons'], ['Abandoned Cart', 'abandoned-cart'], ['Customer Segments', 'customer-segments'],
    ],
  },
  {
    label: 'Institution', slug: 'institution', description: 'Organize branches, courses, students, and fee collection in one place.',
    children: [['Institution Overview', 'institution-overview'], ['Branches', 'branches'], ['Courses', 'courses'], ['Students', 'students'], ['Fee Collection', 'fee-collection']],
  },
  {
    label: 'Travel Agency', slug: 'travel-agency', description: 'Keep trips, packages, and agency branches easy to manage.',
    children: [['Travel Agency Overview', 'travel-agency-overview'], ['Branches', 'branches'], ['Trips', 'trips'], ['Packages', 'packages']],
  },
  ['Setup Account', 'setup-account', 'Configure the account foundation your team uses every day.'],
  ['Setup Profile', 'setup-profile', 'Shape your public business profile and contact details.'],
  ['Payment Gateway', 'payment-gateway', 'Understand payment configuration and transaction workflows.'],
  ['WhatsApp API', 'whatsapp-api', 'Connect WhatsApp messaging to your applications and workflows.'],
  ['WhatsApp Web', 'whatsapp-web', 'Use ChatB from the browser and keep conversations moving.'],
  ['Email API', 'email-api', 'Send and manage business email through a developer-friendly API.'],
  ['Accounting & Finance', 'accounting-finance', 'Keep financial operations and business records organized.'],
  {
    label: 'HR & Payroll', slug: 'hr-payroll', description: 'Manage staff operations, attendance, leave, payroll, and settings.',
    children: [['HR & Payroll Overview', 'hr-payroll-overview'], ['Staff', 'staff'], ['Branches', 'branches'], ['Attendance', 'attendance'], ['Overtime', 'overtime'], ['Holidays', 'holidays'], ['Leave Requests', 'leave-requests'], ['Payroll', 'payroll'], ['Track Staff', 'track-staff'], ['Staff Settings', 'staff-settings']],
  },
  { label: 'Lead Management', slug: 'lead-management', description: 'Build a clear path from first contact to follow-up and conversion.', children: [['Leads', 'leads'], ['Follow-ups', 'followups'], ['Lead Stages', 'lead-stages']] },
  ['CRM', 'crm', 'Keep customer context, relationships, and next steps connected.'],
  ['Cloud Drive', 'cloud-drive', 'Store, find, and share the files your business depends on.'],
];

export function allItems() {
  return navigation.flatMap((item) => {
    if (Array.isArray(item)) return [{ label: item[0], slug: item[1], description: item[2], parent: null }];
    return [{ label: item.label, slug: item.slug, description: item.description, parent: null }, ...item.children.map(([label, slug]) => ({ label, slug: `${item.slug}/${slug}`, pageSlug: slug, description: `${label} in ${item.label}.`, parent: item.label }))];
  });
}

export function findDoc(slugParts) {
  const path = Array.isArray(slugParts) ? slugParts.join('/') : slugParts;
  return allItems().find((item) => item.slug === path) || allItems().find((item) => item.pageSlug === path);
}

export function parentFor(doc) {
  return navigation.find((item) => !Array.isArray(item) && item.label === doc?.parent);
}
