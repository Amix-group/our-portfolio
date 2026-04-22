import React, { useState } from 'react'
import assets from '../assets/assets'

const LANGS = [
  { id: 'fr', label: 'FR' },
  { id: 'en', label: 'EN' },
  { id: 'ar', label: 'AR' },
]

const COPY = {
  fr: {
    home: 'Accueil',
    services: 'Services',
    projects: 'Projets',
    contact: 'Contactez-nous',
    lang: 'Langue',
    cta: 'Rendez-vous',
  },
  en: {
    home: 'Home',
    services: 'Services',
    projects: 'Projects',
    contact: 'Contact us',
    lang: 'Language',
    cta: 'Book a call',
  },
  ar: {
    home: 'الرئيسية',
    services: 'الخدمات',
    projects: 'المشاريع',
    contact: 'تواصل معنا',
    lang: 'اللغة',
    cta: 'احجز مكالمة',
  },
}

const Navbar = ({ lang = 'fr', setLang }) => {

    const [sidebarOpen, setSidebarOpen]= useState(false)
    const [langOpen, setLangOpen] = useState(false)
    const t = COPY[lang] ?? COPY.fr
  return (
    <div className='flex justify-between items-center px-4 
    sm:px-12 lg:px-24 xl:px-40 py-4 sticky 
    top-0 z-20 backdrop-blur-xl font-medium bg-gray-900/70'>

        
        <img src={assets.logo_dark}
            className='w-19 sm:w-19' alt=''/>
            <div className={`text-white sm:text-sm ${! sidebarOpen ? 
            'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'}
            max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen
            max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white
            max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>


                <img src={assets.close_icon} alt="" className='w-5 absolute right-4 top-4 
                sm:hidden' onClick={()=> setSidebarOpen(false)}/>



                <a onClick={()=>setSidebarOpen(false)} href="#" className='sm:hover:border-b'>{t.home}</a>
                <a onClick={()=>setSidebarOpen(false)}  href="#services" className='sm:hover:border-b'>{t.services}</a>
                <a onClick={()=>setSidebarOpen(false)}  href="#our-work" className='sm:hover:border-b'>{t.projects}</a>
                <a onClick={()=>setSidebarOpen(false)}  href="#contact-us" className='sm:hover:border-b'>{t.contact}</a>

                <div className='sm:hidden mt-6'>
                  <div className='text-xs uppercase tracking-widest opacity-90 mb-3'>
                    {t.lang}
                  </div>
                  <div className='flex gap-2'>
                    {LANGS.map((l) => (
                      <button
                        key={l.id}
                        type='button'
                        onClick={() => {
                          setLang?.(l.id)
                          setSidebarOpen(false)
                        }}
                        className={`px-3 py-2 rounded-full text-sm border transition ${
                          l.id === lang
                            ? 'bg-white text-primary border-white'
                            : 'bg-white/10 text-white border-white/20 hover:bg-white/15'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>
            </div>
            <div className='flex items-center gap-2 sm:gap-4'>

                <div className='relative max-sm:hidden'>
                    <button
                      type='button'
                      onClick={() => setLangOpen((v) => !v)}
                      className='inline-flex items-center gap-2 text-sm px-3 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition'
                      aria-haspopup="listbox"
                      aria-expanded={langOpen}
                    >
                      <span className='text-white'>{LANGS.find(l => l.id === lang)?.label ?? 'FR'}</span>
                      <span className='text-white/70'>⌄</span>
                    </button>

                    {langOpen && (
                      <div
                        className='absolute right-0 mt-2 w-28 rounded-xl border border-white/10 bg-gray-900 shadow-lg overflow-hidden'
                        role="listbox"
                      >
                        {LANGS.map((l) => (
                          <button
                            key={l.id}
                            type='button'
                            onClick={() => {
                              setLang?.(l.id)
                              setLangOpen(false)
                            }}
                            className={`w-full text-left px-3 py-2 text-sm hover:bg-white/5 transition ${l.id === lang ? 'text-white' : 'text-white/85'}`}
                            role="option"
                            aria-selected={l.id === lang}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                    )}
                </div>

                <img src={assets.menu_icon_dark} alt="" 
                 onClick={()=> setSidebarOpen(true)} className='w-8 sm:hidden'/>


                <a href="#contact-us" className='text-sm max-sm:hidden flex
                items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all'>
                    {t.cta} <img src={assets.menu_icon} width={14} alt="" />
                </a>
            </div>
    </div>
  )
}

export default Navbar


