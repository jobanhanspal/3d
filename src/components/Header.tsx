import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if(window.innerWidth >= 767) setIsMenuOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const navLinks = [
        {name: 'Home', href: '#home'},
        {name: 'About', href: '#about'},
        {name: 'Certificate', href: '#certificate'},
        {name: 'Skills', href: '#skills'},
        {name: 'Contact', href: '#contact'}
    ]
  return (
    <>
      <header className='fixed top-0 left-0 w-full z-50 flex bg-black/15 justify-between items-center px-6 py-6 md:px-12'>
        <div className='flex items-center gap-2 text-xl font-bold tracking-wider'>
            <span>Jobanjit</span>
        </div>
        <nav className='hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest'>
            {navLinks.map((link) => <a key={link.name} href={link.href}
            className='relative group text-white'>{link.name}
                <span className='absolute bottom-0 text-white left-0
                w-0 h-0.5 transition-all duration-300 group-hover:w-full'></span>
            </a>)}
        </nav>
        <div className='flex items-center gap-4'>
            <div className='cursor-pointer text-white transition-all duration-300 hover:scale-110'>
                <ShoppingBag size={24} />
            </div>
            <button className='md:hidden text-white transition-all duration-300 hover:scale-110' onClick={()=> setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </header>
      <div className={`fixed inset-0 z-40 transition-all duration-500 ${isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <div className='absolute inset-0 bg-black/50 backdrop-blur-sm'
        onClick={()=> setIsMenuOpen(false)}></div>
            <div className={`absolute top-0 right-0 h-full w-64 bg-black/80 backdrop-blur-sm shadow-2xl transition-transform duration-500 ease-out
            ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <nav className='flex flex-col items-start gap-6 pt-24 px-8'>
                    {navLinks.map((link) => (
                        <a href={link.href} key={link.name} className='text-sm font-semibold text-white tracking-widest relative group'
                        onClick={()=> setIsMenuOpen(false)}>{link.name} <span className='absolute text-white -bottom-1 left-0 w-0 h-0.5
                        transition-all duration-300 group-hover:w-full'></span></a>
                    ))}

                </nav>
            </div>
        </div>

      <div className='h-20'></div>
    </>
  )
}

export default Header
