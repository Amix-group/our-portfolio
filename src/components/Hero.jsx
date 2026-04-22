import React from 'react'
import LogoLoop from './LogoLoop.jsx'
import assets from '../assets/assets'
import {
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import ShapeGrid from './ShapeGrid'

const COPY = {
  fr: {
    badge: 'Nous construisons des solutions digitales fiables et sécurisées',
    title1: "De l'idée à l’",
    highlight: 'impact',
    title2: 'numérique',
    subtitle:
      'Créer des liens significatifs et transformer de grandes idées en expériences numériques interactives.',
    cta1: 'Voir nos projets',
    cta2: 'Nous contacter',
  },
  en: {
    badge: 'We build reliable and secure digital solutions',
    title1: 'From idea to',
    highlight: 'digital',
    title2: 'impact',
    subtitle:
      'Create meaningful connections and turn big ideas into interactive digital experiences.',
    cta1: 'See our work',
    cta2: 'Contact us',
  },
  ar: {
    badge: 'نُطوّر حلولًا رقمية موثوقة وآمنة',
    title1: 'من الفكرة إلى',
    highlight: 'الأثر',
    title2: 'الرقمي',
    subtitle:
      'نصنع روابط ذات معنى ونحوّل الأفكار الكبيرة إلى تجارب رقمية تفاعلية.',
    cta1: 'أعمالنا',
    cta2: 'تواصل معنا',
  },
}

const Hero = ({ lang = 'fr' }) => {
  const t = COPY[lang] ?? COPY.fr
  const techLogos = [
    { node: <SiReact />, title: 'React', href: 'https://react.dev' },
    { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
    { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
    { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
    { node: <SiJavascript />, title: 'JavaScript', href: 'https://developer.mozilla.org/docs/Web/JavaScript' },
    { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
    { node: <SiMongodb />, title: 'MongoDB', href: 'https://www.mongodb.com' },
    { node: <SiPostgresql />, title: 'PostgreSQL', href: 'https://www.postgresql.org' },
    { node: <SiDocker />, title: 'Docker', href: 'https://www.docker.com' },
    { node: <SiGit />, title: 'Git', href: 'https://git-scm.com' },
    { node: <SiGithub />, title: 'GitHub', href: 'https://github.com' },
    { node: <SiFigma />, title: 'Figma', href: 'https://www.figma.com' },
    { node: <SiVite />, title: 'Vite', href: 'https://vitejs.dev' },
    { node: <SiPython />, title: 'Python', href: 'https://www.python.org' },
  ]

  const socialLogos = [
    { src: assets.facebook_icon, alt: 'Facebook', href: 'https://facebook.com' },
    { src: assets.instagram_icon, alt: 'Instagram', href: 'https://instagram.com' },
    { src: assets.linkedin_icon, alt: 'LinkedIn', href: 'https://linkedin.com' },
    { src: assets.twitter_icon, alt: 'X', href: 'https://x.com' },
  ]

  return (
    <div id='hero' className='relative flex flex-col items-center gap-6 py-20 px-4 sm:px-12
    lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white'>
        <div className='absolute inset-0 z-0 pointer-events-none'>
          <ShapeGrid
            speed={0.5}
            squareSize={60}
            direction='right' // up, down, left, right, diagonal
            borderColor="#2F293A"
            hoverFillColor='#222'
            shape='square' // square, hexagon, circle, triangle
            hoverTrailAmount={0} // number of trailing hovered shapes (0 = no trail)
             
             hoverColor="#222222"
             
          />
        </div>
        <div className='relative z-10'>
          <div className='absolute inset-0 -z-10'>
            <div className='absolute -top-24 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/25 via-sky-400/20 to-violet-500/25 blur-3xl dark:from-indigo-500/20 dark:via-sky-400/15 dark:to-violet-500/20' />
            <div className='absolute -top-10 right-[-6rem] h-64 w-64 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-400/10' />
            <div className='absolute -top-10 left-[-6rem] h-64 w-64 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-400/10' />
          </div>

          <div className='inline-flex items-center gap-2 border border-gray-300/70 dark:border-white/10 bg-white/60 dark:bg-white/5 px-3 py-1.5 rounded-full'>
            <span className='size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]' />
            <p className='text-xs sm:text-sm text-gray-600 dark:text-white/75'>
              {t.badge}
            </p>
          </div>
        </div>
      

      <h1 className='relative z-10 text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl tracking-tight'>
        {t.title1}{' '}
        <span className='bg-gradient-to-r from-indigo-500 via-sky-400 to-violet-500 bg-clip-text text-transparent'>
          {t.highlight}
        </span>{' '}
        {t.title2}
      </h1>
        <p className='relative z-10 text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75
        max-w-[90%] sm:max-w-2xl pb-3'>
          {t.subtitle}
        </p>

        <div className='relative z-10 flex flex-col sm:flex-row items-center gap-3'>
          <a
            href="#our-work"
            className='inline-flex items-center justify-center rounded-full bg-primary text-white px-6 py-3 text-sm sm:text-base hover:scale-[1.01] transition'
          >
            {t.cta1}
          </a>
          <a
            href="#contact-us"
            className='inline-flex items-center justify-center rounded-full border border-gray-300/70 dark:border-white/15 bg-white/60 dark:bg-white/5 px-6 py-3 text-sm sm:text-base text-gray-800 dark:text-white hover:bg-white/80 dark:hover:bg-white/10 transition'
          >
            {t.cta2}
          </a>
        </div>

        <div className='relative z-10 mt-10 w-full max-w-6xl'>
          <div className='rounded-3xl border border-gray-200 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur px-4 py-6 sm:px-6'>
            <div className='mb-4 text-center text-xs uppercase tracking-widest text-gray-500 dark:text-white/60'>
              {lang === 'ar'
                ? 'التقنيات التي نستخدمها'
                : lang === 'en'
                  ? 'Technologies we use'
                  : 'Technologies utilisées'}
            </div>

            <div className='relative h-[120px] overflow-hidden'>
              <LogoLoop
                logos={techLogos}
                speed={100}
                direction='left'
                logoHeight={46}
                gap={60}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                fadeOutColor="#ffffff"
                ariaLabel="Technologies"
              />
            </div>
          </div>
        </div>

        <div className='relative z-10 mt-4 w-full max-w-6xl'>
          <div className='rounded-3xl border border-gray-200 dark:border-white/10 bg-white/30 dark:bg-white/5 backdrop-blur px-4 py-5 sm:px-6'>
            <div className='mb-4 text-center text-xs uppercase tracking-widest text-gray-500 dark:text-white/60'>
              {lang === 'ar' ? 'شبكاتنا' : lang === 'en' ? 'Our networks' : 'Nos réseaux'}
            </div>
            <div className='relative h-[92px] overflow-hidden'>
              <LogoLoop
                logos={socialLogos}
                speed={90}
                direction='left'
                logoHeight={34}
                gap={14}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                fadeOutColor="#ffffff"
                ariaLabel="Réseaux sociaux"
              />
            </div>
          </div>
        </div>
    </div>
  )
}

export default Hero
