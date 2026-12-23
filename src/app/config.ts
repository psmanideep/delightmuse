
const email = 'hello@delightmuse.in';
const whatsAppNumber = '+91 852 080 1463';

export const config = {
  email,
  whatsAppNumber,
  whatsAppNumberLink: whatsAppNumber.trim().replace(/\s+/g, ''),
  contactNumber: '+91 9951654065',
  address: 'Shop no., Street, Area, Bengaluru 560001',
  mapQuery: 'Bengaluru, Karnataka',
  formEndpoint: '',
  updatedDate: '23 December 2026',
  business: '[Legal business name], [registered address]. FSSAI licence no. [number].',
  grievance: `If you have any complaints, please contact us at ${email} or call ${whatsAppNumber}.`,
  grievanceOfficer: `Grievance Officer: [name], [designation], ${email}, ${whatsAppNumber}. We acknowledge complaints within 48 hours and aim to resolve them within one month.`,
};
