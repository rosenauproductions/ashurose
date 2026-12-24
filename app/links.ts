/** The FamilyFlow app: signing up, paying and everything a family keeps is there. */
const APP_URL = "https://familyflow.ashurose.com";

export const SIGN_IN_URL = `${APP_URL}/login`;
/** The same page, with "I'm a parent" already chosen. */
export const SIGN_UP_URL = `${APP_URL}/login?as=parent`;
export const PRIVACY_URL = `${APP_URL}/privacy`;
export const TERMS_URL = `${APP_URL}/terms`;

/** The app decides how long it's free (TRIAL_DAYS_DEFAULT in src/lib/billing/plans.ts there). Keep this the same. */
export const TRIAL_DAYS = 30;
