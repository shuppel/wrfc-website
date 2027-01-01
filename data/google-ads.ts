/**
 * Google Ads tracking. Both values come from the Google Ads account, under
 * Goals > Conversions > the "Join form" action > Tag setup. They are public
 * identifiers, not secrets. While `tagId` is empty, no Google script loads.
 */
export const GOOGLE_ADS = {
  /** Looks like AW-123456789 */
  tagId: '',
  /** The part after the slash in "AW-123456789/AbC-dEfGh" */
  joinLabel: '',
};
