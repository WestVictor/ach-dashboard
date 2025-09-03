// AUTH PAGES
export const loginRoute = "/auth/login"
export const registerPage = "/auth/register"
export const createNewPasswordRoute = "/auth/login/create-password"
export const forgotPasswordRoute = "/auth/login/forgot-password"
export const verifyOTPRoute = "/auth/register/verify-otp"

// DASHBOARD PAGES
export const dashboardRoute = "/dashboard"
export const userProfileRoute = "/dashboard/user/profile"
export const paymentsPageRoute = "/dashboard/payments-page"
export const makePaymentRoute = `/dashboard/payments-page/make-payment`
export const invoicePageRoute = "/dashboard/invoice-management"
export const viewInvoiceRoute = "/dashboard/invoice-management/view-invoice"
export const editInvoiceRoute = "/dashboard/invoice-management/edit-invoice"
export const createInvoiceRoute = `/dashboard/invoice-management/create-invoice`
export const transactionPageRoute = "/dashboard/transaction-management"
export const customerPageRoute = "/dashboard/customer-management"
export const editCustomerDetailsRoute = `/dashboard/customer-management/edit-details`
export const initiatePaymentRoute = `/dashboard/customer-management/initiate-payment`
export const addNewCustomerRoute = '/dashboard/customer-management/add-customer'

export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
export const invoicePaymentLink = `${baseUrl}${invoicePageRoute}`
