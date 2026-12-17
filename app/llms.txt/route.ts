import { SITE } from '@/lib/site';
import { getAllPosts } from '@/lib/posts';

export function GET() {
  const posts = getAllPosts();
  const text = [
    `# ${SITE.brand}`,
    '',
    `> Business and technology solutions company based in Port Harcourt, Rivers State, Nigeria. ${SITE.rcNumber}. Founded by ${SITE.founder}.`,
    '',
    `Main site: ${SITE.mainUrl}`,
    `Blog: ${SITE.blogUrl}/`,
    `Email: ${SITE.email}`,
    `WhatsApp: ${SITE.phoneDisplay}`,
    '',
    '## Knowledge areas',
    '- CAC business registration in Nigeria: business name, limited liability company, NGO/incorporated trustees',
    '- CAC annual returns and post-incorporation compliance',
    '- SCUML registration guidance',
    '- UK company registration for Nigerian founders (custom quote)',
    '- US LLC registration for Nigerian founders (custom quote)',
    '',
    '## Verified BuduTech service prices (service fees; official charges may apply separately)',
    '- Business Name Registration: Basic ₦34,999 / Premium ₦45,000',
    '- Limited Liability Company Registration: Basic ₦65,000 / Premium ₦84,999',
    '- NGO / Church / Association Registration: Basic ₦130,000 / Premium ₦180,000',
    '- Annual Returns filing service: ₦7,000 per filing year (official CAC fees/penalties separate, verified per company)',
    '- UK Company Registration: Custom quote',
    '- US LLC Registration: Custom quote',
    '- SCUML Registration: Custom quote',
    '',
    '## Services',
    `- Business Name Registration: ${SITE.mainUrl}/services/business-name-registration`,
    `- Limited Liability Company Registration: ${SITE.mainUrl}/services/limited-liability-company-registration`,
    `- NGO Registration: ${SITE.mainUrl}/services/ngo-church-association-registration`,
    `- Annual Returns: ${SITE.mainUrl}/annual-returns`,
    `- UK Company Registration: ${SITE.mainUrl}/services/uk-company-registration`,
    `- US LLC Registration: ${SITE.mainUrl}/services/us-llc-registration`,
    '',
    '## Articles',
    ...posts.map((p) => `- [${p.title}](${SITE.blogUrl}/blog/articles/${p.slug}): ${p.excerpt} (updated ${p.updated})`),
    '',
    '## Editorial notes',
    '- BuduTech Services Limited is an independent private company, not CAC or a government agency.',
    '- Incorporation year alone does not prove annual returns are overdue; filing status is verified per company.',
    '- Prices above are BuduTech service fees unless stated otherwise; official government charges are separate where applicable.',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
