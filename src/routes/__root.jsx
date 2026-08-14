import { createRootRoute, Outlet, ScrollRestoration, HeadContent, Scripts } from '@tanstack/react-router'
import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Breadcrumbs from '../components/Breadcrumbs'
import '../index.css' // Import global CSS

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/png" href="/images/logo.png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Best Pest Control Services in Mumbai | #1 Pest Control Near Me</title>
        <meta name="description" content="Mumbai's most trusted pest control company. Professional cockroach, termite, mosquito, rodent & bed bug control. Same-day service | 3-month guarantee | Free inspection. Call now!" />
        <meta name="keywords" content="pest control mumbai, pest control near me, best pest control service mumbai, cockroach control mumbai, termite control mumbai, mosquito control mumbai, rodent control mumbai, bed bug control mumbai" />
        
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <HeadContent />
      </head>
      <body>
        <Header />
        <Breadcrumbs />
        <Outlet />
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}
