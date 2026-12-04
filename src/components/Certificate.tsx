import React from 'react'
import TechGridPattern from './TechGridPattern'

const Certificate = () => {
    const certificates = [
        {
            id:1, title: "Lorem ipsum dolor", issuer: 'Lorem/ipsum',
            date: '2025',
            desc: 'sit amet consecteture, adipisicing elite. Ullam facere atque Lorem ipsum text here', 
            skills: ['React', 'Next.js', 'Tailwind CSS']
        },
        {
            id:2,  title: "Lorem ipsum dolor", issuer: 'Lorem/ipsum',
            date: '2025',
            desc: 'sit amet consecteture, adipisicing elite. Ullam facere atque Lorem ipsum text here', 
            skills: ['React', 'Next.js', 'Tailwind CSS']
        },
        {
            id:3, title: "Lorem ipsum dolor", issuer: 'Lorem/ipsum',
            date: '2025',
            desc: 'sit amet consecteture, adipisicing elite. Ullam facere atque Lorem ipsum text here', 
            skills: ['React', 'Next.js', 'Tailwind CSS']
        }
    ]
  return (
    <div className='w-full max-w-7xl mx-auto px-8 md:px-16 py-20'>
        <div className='text-center mb-16' data-aos='face-up'>
            <span className='text-xs font-medium tracking-widest text-neutral-500 uppercase block mb-2'>
                Archieved Milestones
            </span>
            <h2 className='text-3xl md:text-4xl font-light tracking-tight text-neutral-100'>
                My <span className='font-medium text-white'>Certificates</span>

            </h2>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {certificates.map((cert, index)=>(
                <div key={cert.id}
                data-aos='fade-up'
                data-aos-delay={index * 150}
                className='group relative backdrop-blur-md
                bg-neutral-900/40 border border-neutral-800/60
                hover:border-neutral-700/80 rounded-2xl
                p-6 transition-all duration-300 hover:-translate-y-1
                flex flex-col justify-between overflow-hidden shadow-xl'>
                    <div className='absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100
                    transition-opacity duraiton-500 pointer-events-none'></div>
                    <div>
                        <div className='flex justify-between items-start mb-6'>
                            <span className='text-xs font-medium text-neutral-500 tracking-wider'>
                                {cert.date}
                            </span>
                            <span className='px-2.5 py-0.5 bg-neutral-800 text-neutral-400 text-[10px] uppercase
                            font-semibold rounded-full border border-neutral-700/50'>Vertified</span>
                    </div>
                    <h3 className='text-xl font-medium text-neutral-100 mb-2 group-hover:text-white transition-colors
                    duration-200'>
                        {cert.title}
                    </h3>
                    <p className='text-xl font-medium text-neutral-400 mb-4'>
                        {cert.issuer}
                    </p>
                    <p className='text-sm text-neutral-400'>
                        {cert.desc}
                    </p>
                    </div>
                    <div className='flex flex-wrap gap-2 pt-4 border-t border-neutral-800/50'>
                        {cert.skills.map((skill, i)=>(
                            <span key={i}
                                className='text-[11px] font-medium px-2 py-1 bg-neutral-950/60
                                text-neutral-400 rounded-md border border-neutral-800'>
                                    {skill}
                            </span>
                        ))}
                    </div>
                    </div>
            ))}
        </div>
      
    </div>
  )
}

export default Certificate
