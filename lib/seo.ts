export const siteUrl = 'https://backend-template-generator.vercel.app'

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Backend Template Generator',
  alternateName: '@ifecodes/backend-template',
  description:
    'Production-ready Express + TypeScript/JavaScript backend generator with optional JWT auth, Zod validation, Swagger/OpenAPI, Docker, PM2, and microservice support.',
  url: siteUrl,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  softwareVersion: '1.6.0',
  license: 'https://www.apache.org/licenses/LICENSE-2.0',
  codeRepository: 'https://github.com/ALADETAN-IFE/backend-template',
  author: {
    '@type': 'Person',
    name: 'Aladetan Fortune Ife (IfeCodes)',
    url: 'https://github.com/ALADETAN-IFE',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
}
