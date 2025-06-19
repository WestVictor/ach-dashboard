import { themeColour } from '@/utils/data';
import * as React from 'react';

interface EmailTemplateProps {
  name: string;
  otp: string
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  name, otp
}) => (
  <div className='space-y-5 bg-[#B0DEDA] p-10'>
    <img src="/auth-images/logo.png" alt="Merchly Logo" width={100} height={100} />
    <div className='space-y-5 bg-white p-5 rounded-lg'>
      <h1>Welcome, {name}!</h1>
      <p>For security reasons, we require a one-time password (OTP) to verify your login attempt</p>
      <p className='font-bold'>Your OTP:</p>
      <div className={`border border-[#009689] text-[#009689] rounded-lg px-5 py-2`}>
        <p>{otp}</p>
      </div>
      <p>This code will expire in 5 minutes. Do not share it with anyone.</p>
      <p>If you did not request this code, you can ignore this email. if you suspect any unauthorized activity, please secure your account immediately.</p>
      <div className='mt-5'>
        <p>Stay secure,</p>
        <p className='font-bold'>The Support Team</p>
      </div>      
    </div>

  </div>
);