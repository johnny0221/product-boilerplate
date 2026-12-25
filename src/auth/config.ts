import "server-only";

const {
  LOGTO_ENDPOINT: endpoint,
  LOGTO_APP_ID: appId,
  LOGTO_APP_SECRET: appSecret,
  LOGTO_BASE_URL: baseUrl,
  LOGTO_COOKIE_SECRET: cookieSecret,
} = process.env;

export const logtoConfig =
  endpoint && appId && appSecret && baseUrl && cookieSecret && cookieSecret.length >= 32
    ? {
        endpoint,
        appId,
        appSecret,
        baseUrl: baseUrl.replace(/\/$/, ""),
        cookieSecret,
        cookieSecure: !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/.test(baseUrl),
      }
    : null;
