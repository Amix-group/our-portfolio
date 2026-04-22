import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

const Services = () => {

    const servicesData =[
        
       {
          title: 'Développement Web',
          description: 'Création de sites et applications web modernes, rapides et sécurisés pour développer votre présence digitale.',
         
        },
        {
          title: 'Applications Desktop',
          description: 'Développement de logiciels desktop sur mesure pour automatiser et améliorer la gestion de votre entreprise.',
          
        },
        {
          title: 'Réseaux & Cybersécurité',
          description: 'Installation, configuration et sécurisation des réseaux pour garantir performance, stabilité et protection des données.',
         
        },
        {
          title: 'Formations Professionnelles',
          description: 'Nous proposons des formations dans plusieurs domaines : développement, IT, outils numériques et compétences professionnelles.',
         
        }

    ]
  return (
    <div id='services' className='relative flex flex-col items-center gap-7 px-4
     sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

        <img src={assets.bgImage2} alt=""  className='absolute -top-110 -left-70 
        -z-1 dark:hidden'/>

      <Title title='Nos services' desc='De la stratégie à l execution ,nouks concervons des solutions numeriques qui font progresser les entreprises ' />
      
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {servicesData.map((service, index)=>(
            <ServiceCard key={index} service={service} index={index}/>
        ))}
      </div>
    </div>
  )
}

export default Services
