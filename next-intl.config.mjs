/** @type {import('next-intl').NextIntlConfig} */
const config = {
  locales: ['en-US', 'zh-CN'],
  defaultLocale: 'en-US',
  // Add a global fallback time zone to avoid environment mismatches
  timeZone: 'UTC'
};

export default config;
