import React from 'react'
import HeroSection from './components/hero-section'
import FeaturesSection from './components/features-8'
import ContentSection from './components/content-2'
import IntegrationsSection from './components/integrations-8'
import FAQsTwo from './components/faqs-2'
import FooterSection from './components/footer'
import { ThemeProvider } from './ThemeProvider'
import { ModeToggle } from './components/ThemeButton'
// import { ThemeToggle } from './ThemeToggle'

function App() {

  function handleClick()
  {
    alert("clicked");
  }
  
  return (
    <div>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <HeroSection/>
      <FeaturesSection/>
      <ContentSection/>
      <IntegrationsSection/>
      <FAQsTwo/>
      <FooterSection/>
      </ThemeProvider>
    </div>
  )
}

export default App
