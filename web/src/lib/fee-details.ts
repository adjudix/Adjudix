// Carries what was entered in a fee calculator to the filing form, in the
// visitor's own browser, so it is saved with the case (client, 27 Dec 2026).
const KEY = "adjudix:fee-details";

export interface FeeDetails {
  amount: string;
  summary: string;
}

export function keepFeeDetails(details: FeeDetails) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(details));
  } catch {
    // Storage blocked: the form simply opens empty.
  }
}

export function readFeeDetails(): FeeDetails | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null") as FeeDetails | null;
  } catch {
    return null;
  }
}
