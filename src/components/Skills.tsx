import { useState } from 'react'

interface Skill {
    name: string
    level: string
}

interface skillCategories {
    title: string
    subtitle: string
    skills: Skill[]
}

const Skills = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
    const skillCategories: skillCategories[] = [
        {
            title: '01 Front-End Development',
            subtitle: 'Building modern, responsive interfaces',
            skills: [
                {name: "HTML & CSS", level: '90%'},
                {name: "JavaScript", level: '70%'},
                {name: "React", level: '60%'},
                {name: "TypeScript", level: '55%'},
            ]
        },
        {
            title: '02 CMS & Web Platforms',
            subtitle: '8 years of client delivery',
            skills: [
                {name: "WordPress & Elementor", level: '95%'},
                {name: "WooCommerce", level: '85%'},
                {name: "Shopify", level: '70%'},
                {name: "Squarespace & Wix", level: '80%'},
            ]
        },
        {
            title: '03 Design & Tooling',
            subtitle: 'From design to production',
            skills: [
                {name: "Tailwind CSS", level: '75%'},
                {name: "SASS & Bootstrap", level: '80%'},
                {name: "Photoshop & Illustrator", level: '80%'},
                {name: "Git & GitHub", level: '65%'},
            ]
        }
    ]
  return (
    <div id='skills' className='w-full max-w-5xl mx-auto px-8 md:px-16 py-20 relative z-10'>
        <div className='mb-16' data-aos='fade-up'>
            <span className='text-xs font-medium tracking-widest text-neutral-500 uppercase block mb-2'>
                What I Work With
            </span>
            <h2 className='text-3xl md:text-4xl font-light text-neutral-100'>
                Skills & <span className='font-medium text-white'>Technologies</span>
            </h2>
        </div>
        <div className='space-y-4' data-aos='fade-up'>
            {skillCategories.map((cat, index)=>{
                const isOpen = activeIndex === index;
                return(
                    <div key={index}
                    className={`border-b border-neutral-800/60 transition-all
                    duration-500 overflow-hidden ${
                        isOpen ? 'bg-neutral-900/20 backdrop-blur-md rounded-xl p-6 border-neutral-700/40' 
                        : 'py-6 px-2'
                    }`}>
                        <button className='w-full flex flex-col md:flex-row md:items-center
                        justify-between text-left group' onClick={()=> setActiveIndex(isOpen ? null : index)}>
                                <div>
                                    <h3 className='text-xl font-light text-neutral-100 group-hover:text-white
                                    transition-colors duration-200'>
                                        {cat.title}
                                    </h3>
                                    <p className='text-xs text-neutral-500 mt-1 font-light'>
                                        {cat.subtitle}
                                    </p>
                                </div>
                                <div className='mt-4 md:mt-0 flex items-center space-x-4'>
                                    <span className='text-xs font-mono text-neutral-500'>
                                        [0{index+1}]
                                    </span>
                                    <svg className={`w-4 h-4 text-neutral-400 transition-transform duration-300
                                    ${isOpen ? 'rotate-100' : ''}`}
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    stroke='currentColor'>
                                        <path strokeLinecap='round' strokeLinejoin='round' 
                                        strokeWidth={1.5} d='M19 9l-7 7-7-7' />

                                    </svg>
                                </div>
                        </button>
                        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-500
                            ease-in-out ${
                                isOpen ? 'max-h-125 opacity-100 mt-8' : 'max-h-0 opacity-0 pointer-events-none'
                            }`}>
                            {cat.skills.map((skill, skillIndex)=>(
                                <div key={skillIndex} className='space-y-2'>
                                    <div className='flex justify-between items-center text-sm'>
                                        <span className='text-neutral-300 font-light'>
                                            {skill.name}
                                        </span>
                                        <span className='text-neutral-300 font-mono text-xs'>
                                            {skill.level}
                                        </span>
                                    </div>
                                    <div className='h-0.5 w-full bg-neutral-950 rounded-full overflow-hidden'>
                                        <div
                                        className='h-full bg-neutral-200 transition-all duration-1000
                                        ease-out'
                                        style={{width: isOpen ? skill.level: '0%'}} />
                                    </div>
                                </div>
                            ))}                                   
                        </div>

                        </div>
                )
            })}
        </div>

    </div>
  )
}

export default Skills
