import React from 'react'

const About = () => {
    const stats = [
        {number: '3+', label: 'Years Experience'},
        {number: '20+', label: 'Projects Completed'},
        {number: '10+', label: 'Happy Clients'},
        {number: '5+', label: 'Certificates Earned'}
    ]
  return (
    <div className='w-full max-w-7xl mx-auto px-8 md:px-16 py-24 relative z-10'>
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
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quod aliquam vitae corrupti, <span className='text-neutral-200 font-medium'>dignissimos dolore deleniti</span> sapiente earum ratione <span className='text-neutral-200 font-medium'>Quaerat earum</span> dolorem molestiae in officiis obcaecati eum eius.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit sapiente amet pariatur dicta laborum quo possimus, mollitia doloribus reiciendis doloremque! Magni rem facere blanditiis libero cupiditate illum ad eligendi voluptas.
                    </p>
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
