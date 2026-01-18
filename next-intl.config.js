// next-intl.config.js（v4+ 标准配置）
/** @type {import('next-intl').NextIntlConfig} */
module.exports = {
  locales: ['en-US', 'zh-CN'],
  defaultLocale: 'en-US',
  timeZone: 'UTC',
  // v4+ 必需：指定文案目录
  messagesPath: './messages'
};