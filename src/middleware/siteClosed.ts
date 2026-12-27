import { Request, Response, NextFunction } from 'express';

// The site is closed to new customers unless SITE_OPEN=on is set on the server. Signing in and
// everything for existing accounts keeps working; only sign-ups and new subscriptions are refused.
export function refuseWhileClosed(_req: Request, res: Response, next: NextFunction) {
  if (process.env.SITE_OPEN === 'on') return next();
  return res.status(503).json({ error: 'DentalAppeal is temporarily closed to new sign-ups.' });
}
