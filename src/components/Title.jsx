import React from 'react'

const Title = ({title, desc}) => {
  return (
    <>
     <h2 className='text-3xl sm:text-5xl font-meduim'>{title}</h2> 
     <p className='max-w-lg text-center text-gray-500  dark:textk-white/75 mb-6'>{desc}</p>
    </>
  )
}

export default Title
