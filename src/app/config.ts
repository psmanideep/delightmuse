
const email = 'support@delightmuse.in';
const whatsAppNumber = '+91 852 080 1463';
const whatsAppNumberLink = whatsAppNumber.trim().replace(/\s+/g, '');

export const config = {
  email,
  whatsAppNumber,
  whatsAppNumberLink,
  contactNumber: '+91 9951654065',
  address: 'Shop no., Street, Area, Bengaluru 560001',
  mapQuery: '13, Vandanpuri Colony Road, Vandanapuri Colony, Beeramguda, Hyderabad, Telangana 502032',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3626.3312795190113!2d78.2965!3d17.523!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8d51f574aa0b%3A0xe2902a311664aa80!2s13%2C%20Vandanpuri%20Colony%20Rd%2C%20Vandanapuri%20Colony%2C%20Beeramguda%2C%20Hyderabad%2C%20Telangana%20502032!5e1!3m2!1sen!2sin!4v1798533925121!5m2!1sen!2sin',
  formEndpoint: '/api/contact',
  updatedDate: '23 December 2026',
  business: '[Legal business name], [registered address]. FSSAI licence no. [number].',
  grievance: `If you have any complaints, please contact us at ${email} or call ${whatsAppNumber}.`,
  grievanceOfficer: `Grievance Officer: [name], [designation], ${email}, ${whatsAppNumber}. We acknowledge complaints within 48 hours and aim to resolve them within one month.`,
  facebook: 'https://www.facebook.com/profile.php?id=61597785189496',
  instagram: 'https://www.instagram.com/delightmuseofficial/',
  youtube: 'https://youtube.com/your-channel',
  whatsapp: `https://wa.me/${whatsAppNumberLink}`,
};
