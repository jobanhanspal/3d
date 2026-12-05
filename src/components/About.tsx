import React from 'react'

const About = () => {
    const stats = [
        {number: '8+', label: 'Years Experience'},
        {number: '100+', label: 'Websites Delivered'},
        {number: '5+', label: 'Countries Served'},
        {number: '2', label: 'Degrees & Diplomas'}
    ]
  return (
    <div id='about' className='w-full max-w-7xl mx-auto px-8 md:px-16 py-24 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-start'>
            <div className='lg:col-span-4 sticky top-24' data-aos='fade-right'>
                <span className='text-xs font-medium trackin-widest text-neutral-500 uppercase block mb-2'>
                    Who I Am
                </span>
                <h2 className='text-4xl md:text-5xl font-light tracking-tight text-neutral-100 leading-tight'>
                    About <br />
                    <span className='font-medium text-white'>My Journey</span>
                </h2>

            </div>
            <div className='lg:col-span-8 space-y-12'>
                <div className='space-y-6 text-neutral-400 font-light text-base md:text-lg leading-relaxed'
                data-aos='fade-up'>
                    <p>
                        I started my career in 2018 as a web designer and WordPress developer at <span className='text-neutral-200 font-medium'>Inqsys Technologies</span> in Mohali, where I've spent eight years building and launching websites for clients in the <span className='text-neutral-200 font-medium'>US, Canada, UK, Australia</span> and <span className='text-neutral-200 font-medium'>Europe</span>.
                    </p>
                    <p>
                        That work taught me how to turn client requirements into polished, working products. Now I'm going deeper into modern front-end engineering with React, TypeScript and Next.js, building projects like this one to sharpen my fundamentals.</p>
                </div>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-neutral-900'
                data-aos='fade-up' data-aos-delay="200">
                        {stats.map((stat, index)=>(
                            <div key='index' className='group p-4 rounded-xl hover:bg-neutral-900/30 border border-transparent
                            hover:border-neutral-800/50 transition-all duration-300'>
                                <div className='text-3xl md:text-4xl font-light text-white mb-1 tracking-tight
                                group-hover:text-neutral-200 transition-colors'>
                                        {stat.number}
                                </div>
                                <div className='text-xs text-neutral-500 tracking-widest font-medium uppercase'>
                                    {stat.label}
                                </div>
                                </div>
                        ))}
                </div>

            </div>

        </div>
      
    </div>
  )
}

export default About
