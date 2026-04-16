import logo from './logo.svg'

import group_profile from './group_profile.png'
import bgImage1 from './bgImage1.png'
import bgImage2 from './bgImage2.png'
import hero_img from './hero_img.png'

import microsoft_logo from './microsoft_logo.png'
import zoom_logo from './zoom_logo.png'
import google_logo from './google_logo.svg'

import marketing_icon from './marketing_icon.svg'
import social_icon from './social_icon.svg'

import menu_icon from './menu_icon.svg'
import menu_icon_dark from './menu_icon_dark.svg'
import close_icon from './close_icon.svg'

import email_icon from './email_icon.svg'
import person_icon from './person_icon.svg'

import facebook_icon from './facebook_icon.svg'
import twitter_icon from './twitter_icon.svg'
import instagram_icon from './instagram_icon.svg'
import linkedin_icon from './linkedin_icon.svg'

import logo_dark from './logo.svg' // ⚠️ you don’t have logo_dark.svg, so reuse logo.svg

import sun_icon from './sun_icon.svg'
import moon_icon from './moon_icon.svg'

// ✅ only existing logos
export const company_logos = [
  microsoft_logo,
  zoom_logo,
  google_logo,
]

const assets = {
  logo,
  group_profile,
  bgImage1,
  bgImage2,
  hero_img,

  marketing_icon,
  social_icon,

  menu_icon,
  menu_icon_dark,
  close_icon,

  email_icon,
  person_icon,

  facebook_icon,
  twitter_icon,
  instagram_icon,
  linkedin_icon,

  logo_dark,
  sun_icon,
  moon_icon
}

export default assets

// ✅ team data stays the same
export const teamData = [
  { name: 'Haley Carter', title: 'CEO & founder', image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200' },
  { name: 'James Walker', title: 'Ads manager', image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200' },
  { name: 'Jessica Morgan', title: 'Vice president', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop' },
  { name: 'Ashley Bennett', title: 'Marketing & sales', image: 'https://randomuser.me/api/portraits/women/10.jpg' },
  { name: 'Emily Parker', title: 'Content marketer', image: 'https://randomuser.me/api/portraits/women/11.jpg' },
  { name: 'Ryan Mitchell', title: 'Content writer', image: 'https://randomuser.me/api/portraits/men/9.jpg' },
  { name: 'Megan Brooks', title: 'Performance manager', image: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { name: 'Amber Foster', title: 'Senior writer', image: 'https://randomuser.me/api/portraits/women/14.jpg' },
]