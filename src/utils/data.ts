export const validReferralCodes = () => [
  "ABCDF4545",
  "XZTYU9832",
  "LMNOP2378",
  "QWERK6654",
  "ZXCVM1200",
  "PLKJM7491",
  "NHGTR8823",
  "UIOAS3344",
  "ASDFG5599",
  "JKLQT6721"
];

export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/
export const mobileNumberRegex = /^[2-9]\d{2}[2-9]\d{6}$/
export const accountNumberRegex = /^\d{8,12}$/
export const routingNumberRegex = /^\d{9}$/
export const amountRegex = /^\d+(\.\d{1,2})?$/
export const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/ // MM/DD/YYYY
export const invoiceRegex = /^INV-\d{4}$/ 

export const currency = "$"
export const themeColour = "#009689"

export const placeholderImageURL = "https://images.unsplash.com/photo-1585972949666-b524240f33cd?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"