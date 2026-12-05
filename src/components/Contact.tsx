import { useState, type FormEvent } from 'react'

interface FormData {
    name: string
    email: string
    message: string
}

const Contact = () => {
    const [formData, setFormData] = useState<FormData>({name: '', email: '', message: ''});

    const handleSubmit = (e: Parameters<NonNullable<React.ComponentProps<'form'>['onSubmit']>
>[0]) => {
    e.preventDefault()
}
  return (
    <div id='contact' className='w-full max-w-7xl mx-auto px-8 md:px-16 py-24 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-16 items-start'>
            <div className='lg:col-span-5 space-y-6' data-aos='fade-right'>
                <div>
                    <span className='text-xs font-medium tracking-widest text-neutral-500 uppercase block mb-2'>
                        Get In Touch
                    </span>
                    <h2 className='text-4xl md:text-5xl font-light text-neutral-100 leading-tight'>
                        Let's Create <br />
                        <span className='font-medium text-white'>Something New</span>
                    </h2>
                </div>
                <p className='text-sm md:text-base text-neutral-400 font-light leading-relaxed max-w-sm'>
                    I'm open to front-end and software engineering opportunities. If you have a role, a project or just a question, send me a message and I'll get back to you.</p>
                <div className='pt-6 space-y-4 text-sm font-light text-neutral-400'>
                    <div className='flex items-center space-x-3'>
                        <span className='text-neutral-600 font-mono'>[email]</span>
                        <a href="mailto:joban.hanspal@gmail.com" className='hover:text-white transition-colors'>joban.hanspal@gmail.com</a>
                    </div>
                    <div className='flex items-center space-x-3'>
                        <span className='text-neutral-600 font-mono'>[location]</span>
                        <span className='text-neutral-600 font-mono'>Remote / Worldwide</span>
                    </div>
                </div>
            </div>

            <div className='lg:col-span-7' data-aos='fade-up' data-aos-delay='200'>
                <form onSubmit={handleSubmit} className='space-y-6'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='space-y-2'>
                            <label htmlFor="name" className='text-xs font-mono text-neutral-500 uppercase'>Name</label>
                            <input type="text" required value={formData.name}
                            onChange={(e)=> setFormData({...formData, name:e.target.value})}
                            className='w-full bg-neutral-900/30 backdrop-blur-md border border-neutral-800/80
                            rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder-neuttal-600 focus:outline-none
                            focus:border-neutral-600 transition-colors' placeholder='John Doe'
                            />
                        </div>
                        <div className='space-y-2'>
                            <label htmlFor="email" className='text-xs font-mono text-neutral-500 uppercase'>Email Address</label>
                            <input type="email" required value={formData.email}
                            onChange={(e)=> setFormData({...formData, email:e.target.value})}
                            className='w-full bg-neutral-900/30 backdrop-blur-md border border-neutral-800/80
                            rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none
                            focus:border-neutral-600 transition-colors' placeholder='John@example.com'
                            />
                        </div>
                        </div>
                        <div className='space-y-2'>
                            <label htmlFor="message" className='text-xs font-mono text-neutral-500 uppercase'>Message</label>
                            <textarea rows={5} required value={formData.message}
                            onChange={(e)=> setFormData({...formData, message:e.target.value})}
                            className='w-full bg-neutral-900/30 backdrop-blur-md border border-neutral-800/80
                            rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none
                            focus:border-neutral-600 transition-colors' placeholder='Tell me about your project...'
                            />
                        </div>
                        <button
                        type='submit' className='px-6 py-3 bg-neutral-100 hover:bg-white text-neutral-950 text-sm
                        font-medium rounded-xl transition-all duration-200 shadow-sm flex items-center justify-center space-x-2
                        group'>
                            <span>Send Message</span>
                            <svg className='w-4 h-4 transform group-hover:translate-x-1 transition-transform'
                            fill='none' viewBox='0 0 24 24'
                            stroke='currentColor'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2}
                                d='M14 5l7 7m0 0l-7 7m7-7H3'></path>
                            </svg>
                        </button>

                </form>

            </div>

        </div>
    </div>
  )
}

export default Contact
