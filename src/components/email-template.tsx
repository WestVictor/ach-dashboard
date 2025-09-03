import * as React from 'react';

interface EmailTemplateProps {
  name?: string;
  otp: string;
  forgotPassword?:boolean
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  name, otp, forgotPassword
}) => (
  <div style={{ backgroundColor: "#000", padding: "40px", fontFamily: "Arial, sans-serif" }}>
    <div style={{ display: "flex", width:"100%", justifyContent:"center"}}>
      <img 
        src="https://ik.imagekit.io/mywok9d1h/logo.png?updatedAt=1756158202108" 
        alt="Merchly Logo" 
        style={{ display: "block", marginBottom: "20px" }}
      />      
    </div>

    <div style={{ backgroundColor: "#ffffff", padding: "20px", borderRadius: "8px" }}>
      {<h1 style={{ fontSize: "20px", marginBottom: "15px" }}>{forgotPassword ? "Reset password" : `Welcome to Merchly, ${name}!`}</h1>}
      <p style={{ marginBottom: "10px" }}>
        For security reasons, we require a one-time password (OTP) to verify your login attempt.
      </p>
      <p style={{ fontWeight: "bold", marginBottom: "5px" }}>Your OTP:</p>
      <div style={{ backgroundColor: "#f4f4f4", padding: "10px", borderRadius: "5px", color: "#008080", fontSize: "18px", fontWeight: "bold", textAlign: "center" }}>
        {otp}
      </div>
      <p style={{ marginTop: "15px" }}>This code will expire in 5 minutes. Do not share it with anyone.</p>
      <p>If you did not request this code, you can ignore this email. If you suspect any unauthorized activity, please secure your account immediately.</p>
      <div style={{ marginTop: "20px" }}>
        <p>Stay secure,</p>
        <p style={{ fontWeight: "bold" }}>The Support Team</p>
      </div>
    </div>
  </div>
);