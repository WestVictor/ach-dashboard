import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { UserProvider } from "@/context/UserContext";
import { PaymentProvider } from "@/context/PaymentContext";
import { InvoiceProvider } from "@/context/InvoiceContext";
import { TransactionProvider } from "@/context/TransactionContext";
import { CustomerProvider } from "@/context/CustomerContext";

const poppinsSans = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ach Dashboard",
  description: "Ach Dashboard for Merchly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppinsSans.className} antialiased`}
      >
        <AuthProvider>
          <UserProvider>
            <PaymentProvider>
              <InvoiceProvider>
                <TransactionProvider>
                  <CustomerProvider>
                    {children}
                  </CustomerProvider>
                </TransactionProvider>
              </InvoiceProvider>
            </PaymentProvider>
          </UserProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
