import * as React from 'react';

interface EmailTemplateProps {
  name: string;
  customerName: string;
  invoiceNumber: number | string;
  amount: number | string;
  dueDate: string;
  paymentLink: string;
  confirmation?:boolean
}

export const ReminderEmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  name, invoiceNumber, amount, customerName, dueDate, paymentLink, confirmation
}) => (
  <div style={{ backgroundColor: "#000", padding: "40px", fontFamily: "Arial, sans-serif" }}>
    <div style={{ display: "flex", width:"100%", justifyContent:"center"}}>
      <img 
        src="https://ik.imagekit.io/mywok9d1h/logo.png?updatedAt=1756158202108" 
        alt="Merchly Logo" 
        style={{ display: "block", marginBottom: "20px" }}
      />      
    </div>

    <div style={{ backgroundColor: "#ffffff", padding: "20px", borderRadius: "10px", fontFamily: "Arial, sans-serif" }}>
        <h1 style={{ fontSize: "20px", marginBottom: "15px", fontWeight: "bold", color: "#111" }}>
            {`Hi ${name},`}
        </h1>

        <h2 style={{ fontSize: "14px", marginBottom: "15px", fontWeight: "bold", color: "#111" }}>
            {confirmation ? `Payment Made for Invoice #${invoiceNumber}` : `Payment Overdue: Invoice #${invoiceNumber}`}
        </h2>

        <p style={{ marginBottom: "10px", color: "#444" }}>
            {confirmation ? 
                `Your invoice to ${customerName} for $${amount} has been paid. This is confirmation of payment.`
                : 
                `Your invoice to ${customerName} for $${amount} was due on ${dueDate}. Please make a payment to avoid late fees.`}
        </p>

        <div style={{ marginTop: "20px", textAlign: "center" }}>
            <a 
            href={paymentLink} 
            style={{ 
                display: "inline-block",
                padding: "12px 24px",
                background: "linear-gradient(90deg, #00C6FF, #0072FF)",
                color: "#fff",
                textDecoration: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "14px"
            }}
            >
            {confirmation ? "Check Other Invoices" : "Pay Now"}
            </a>
        </div>
    </div>
  </div>
);