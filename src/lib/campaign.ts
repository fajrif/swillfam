/**
 * Seasonal campaign switches. Server-only and read per request (same contract as
 * `SITE_INDEXABLE`): anything other than exactly "true" is off, and changing it
 * needs a restart (`pm2 restart swillfam --update-env`), not a rebuild.
 */

/**
 * `HALLOWEEN_MODE`: static home banner + the flyer pop-up on the home page. The
 * name is from its first run; it currently carries the Fairgrounds NY Fest art.
 */
export const halloweenOn = () => process.env.HALLOWEEN_MODE === "true";

export const HALLOWEEN_BANNER = "/halloween/nyfest-banner.webp";
/** Portrait (9:16) hero art for tall screens; shown whole over a blurred copy of itself. */
export const HALLOWEEN_MOBILE_BANNER = "/halloween/fnf-phase1-story.webp";
export const HALLOWEEN_FLYER = "/halloween/fnf-phase1-flyer.webp";
export const HALLOWEEN_LINK = "https://ticket.swillfam.com";
