import React from 'react';

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <link rel="shortcut icon" href="favicon.icon" />
        <meta name="emotion-insertion-point" content="" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}