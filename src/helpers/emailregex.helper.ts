const personalEmailRegex =
  /@(gmail|outlook|hotmail|live|yahoo|icloud|aol)\.com$/i;
const businessEmailRegex = /@.*\.(com|net|org|co\.uk|de|fr|jp)$/i;

export function categorizeEmail(email: string) {
  if (personalEmailRegex.test(email)) {
    return "Personal Email";
  } else if (businessEmailRegex.test(email)) {
    return "Business Email";
  } else {
    return "Unknown Email Type";
  }
}