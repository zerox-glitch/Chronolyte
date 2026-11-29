// Shared service labels for public enquiry forms. Keep in step with the service directory.
export const SERVICE_GROUPS = [
  { name: 'Web development', services: [
    'Premium Websites', 'SaaS Development', 'Real Estate Websites', 'Fitness & Gym Websites',
    'E-Commerce Platforms', 'Restaurant Websites', 'Hotel & Hospitality Websites', 'Healthcare & Clinic Websites',
  ] },
  { name: 'Digital products', services: [
    'Real Estate CRM System', 'Custom Business CRM', 'Appointment Booking System', 'Inventory Management System', 'Project Management Platform',
  ] },
  { name: 'AI & automation', services: [
    'Voice Agents for Calls', 'AI Chatbots', 'AI Automation Solutions', 'Custom AI Tools & Models', 'Business Intelligence & Analytics',
  ] },
  { name: 'Growth & support', services: [
    'Website Maintenance Plans', 'SEO & Digital Marketing', 'API Development & Integration', 'Mobile App Development',
  ] },
] as const;
export const SERVICE_OPTIONS = SERVICE_GROUPS.flatMap(group => group.services.map(label => ({ value: label, label })));
