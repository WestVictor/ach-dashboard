export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/
export const mobileNumberRegex = /^[2-9]\d{2}[2-9]\d{6}$/
export const accountNumberRegex = /^\d{8,12}$/
export const routingNumberRegex = /^\d{9}$/
export const amountRegex = /^\d+(\.\d{1,2})?$/

// MM/DD/YYYY
const mmddyyyyRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;

// YYYY-MM-DD
const yyyymmddRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

export const invoiceRegex = /^INV-\d{4}(-R\d+)?$/ 

export const currency = "$"
export const themeColour = "#009689"

export const placeholderImageURL = "/profile.png"

const now = new Date()
export const startOfDay = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    0, 0, 0, 0
));

export const startLast30Days = new Date(startOfDay)
startLast30Days.setUTCDate(startLast30Days.getUTCDate() - 30);

export const endOfDay = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    23, 59, 59, 999
));

export function isValidDate(input: string): boolean {
  let year: number, month: number, day: number;

  if (mmddyyyyRegex.test(input)) {
    const parts = input.split("/");
    month = parseInt(parts[0], 10);
    day = parseInt(parts[1], 10);
    year = parseInt(parts[2], 10);
  } else if (yyyymmddRegex.test(input)) {
    const parts = input.split("-");
    year = parseInt(parts[0], 10);
    month = parseInt(parts[1], 10);
    day = parseInt(parts[2], 10);
  } else {
    return false; // format doesn’t match either
  }

  // Check with Date object for validity (handles leap years, etc.)
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}
