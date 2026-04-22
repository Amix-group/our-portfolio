import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'

const App = () => {

  const [lang, setLang] = useState(
    localStorage.getItem('lang') ? localStorage.getItem('lang') : 'fr'
  )

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  useEffect(() => {
    // Dark-only: force the `dark` class permanently.
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }, [])

  return (
    <div className='relative dark:bg-black'>
      <Navbar lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Services />
    </div>
  )
}
export default App