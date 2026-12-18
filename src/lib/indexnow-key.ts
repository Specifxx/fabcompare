// IndexNow's key is public by design: the protocol proves ownership by serving it at keyLocation, and it grants
// nothing else (no account, no read access). It was a GitHub secret + Vercel variable that was never set, so every
// refresh logged "INDEXNOW_KEY not set — skipped" and Bing reported tcgprices.app as not using IndexNow (25 Nov).
// INDEXNOW_KEY, when set, still wins (route and script read the same value).
export const INDEXNOW_PUBLIC_KEY = "1365234dc5300b23bf6b72152e58b1d6";
export function indexNowKey(): string {
  return process.env.INDEXNOW_KEY || INDEXNOW_PUBLIC_KEY;
}
