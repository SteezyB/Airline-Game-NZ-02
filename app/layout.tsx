import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Airline Sim Starter',
  description: 'Simple web-only prototype to get you online fast.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
