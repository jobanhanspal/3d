import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();
  return (
    <footer className='w-full border-t border-neutral-900/60 bg-transparent relative z-10'>
        <div className='w-full max-w-7xl mx-auto px-8 md:px-16 py-12'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
                <div className='flex flex-col items-center md:items-start justify-between gap-6'>
                    <div className='flex flex-col items-center md:items-start space-y-1'>
                        <span className='text-sm font-medium tracking-wider text-white'>
                            JOBANJIT <span className='font-light text-neutral-400'>SINGH</span>
                        </span>
                        <p className='text-xs text-neutral-500 font-light'>
                            Front-End Developer · React · TypeScript
                        </p>
                    </div>
                <div className='flex items-center space-x-6 text-sm font-light text-neutral-400'>
                    <a href="https://github.com/jobanhanspal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className='hover:text-white transition-colors duration-200'>
                        GitHub
                    </a>
                    <a href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className='hover:text-white transition-colors duration-200'>
                        Linkedin
                    </a>
                    <a href="mailto:joban.hanspal@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className='hover:text-white transition-colors duration-200'>
                        Contact
                    </a>

                </div>
                </div>
                <div className='mt-12 pt-6 border-t border-neutral-900/30 flex flex-col md:flex-row
                items-center justify-between gap-4'>
                    <p className='text-[11px] font-mono text-neutral-600'>
                        &copy; {currentYear} All rights reserved.
                    </p>
                    <p className='text-[11px] font-mono text-neutral-600 tracking-widest'>
                        BUILT WITH REACT, TYPESCRIPT & TAILWIND
                    </p>
                </div>

            </div>

        </div>
      
    </footer>
  )
}

export default Footer
