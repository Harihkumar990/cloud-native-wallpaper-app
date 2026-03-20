import { useState } from 'react';
import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const navigation = (e) =>{
        setIsMenuOpen(!isMenuOpen)
        const routes = {
        home: "/",
        about: "/about",
        wallpaper: "/wallpaper",
        signin: "/login",
        contact: "/contact",
    };

navigate(routes[e.currentTarget.id] || "/", { replace: true });

    }
    return (
        <>
            <nav className="text-white flex justify-between p-4 sm:p-5 items-center  sticky top-0 z-50">
                
                {/* Logo/Title */}
                <div className="flex items-center">
                    <span className="text-xl sm:text-2xl font-bold cursor-pointer">Free-Wallpapers</span>
                </div>

                {/* Desktop Navigation Links & Search (Hidden on Mobile) */}
                <div className="hidden lg:flex flex-1 items-center justify-between ml-10">
                    
                    {/* Navigation Links */}
                    <ul className="list-none flex justify-start gap-6 lg:gap-10 pt-1 text-base">
                        <li id='home' onClick={(e) => navigation(e)} className="cursor-pointer hover:text-gray-400 transition-colors"> Home </li>
                        <li id='about' onClick={(e) => navigation(e)} className="cursor-pointer hover:text-gray-400 transition-colors"> About </li>
                        <li id='wallpaper' onClick={(e) => navigation(e)} className="cursor-pointer hover:text-gray-400 transition-colors"> Walpapers </li>
                        <li id='contact' onClick={(e) => navigation(e)} className="cursor-pointer hover:text-gray-400 transition-colors"> Contact </li>
                    </ul>

                    {/* Desktop Search & Sign In */}
                    <div className="flex items-center gap-6 lg:gap-10">
                        <div className="bg-gray-700 rounded-full p-2 flex items-center">
                            <i className="ri-search-line pl-3 cursor-pointer text-gray-300"></i>
                            {/* W-full max-w-sm for responsiveness, small padding for small screens */}
                            <input 
                                className="outline-none bg-transparent w-64 lg:w-96 text-sm placeholder:text-gray-400 pl-3 pr-2" 
                                type="search" 
                                placeholder="Search assets or start creating" 
                            />
                        </div>
                        <span className='cursor-pointer hover:text-gray-400 transition-colors' onClick={(e) => navigation(e)} id='signin' >Sign in</span>
                    </div>
                </div>

                {/* Mobile/Tablet Search and Hamburger Button (Visible on Small Screens) */}
                <div className="flex items-center gap-4 lg:hidden">
                    
                    {/* Simplified Mobile Search Icon (optional) */}
                    <i className="ri-search-line text-2xl cursor-pointer hover:text-gray-400"></i>
                    
                    {/* Hamburger Menu Icon */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-2xl focus:outline-none">
                        <i className={`ri-${isMenuOpen ? 'close-line' : 'menu-line'}`}></i>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Dropdown (Conditionally Rendered) */}
            <div 
                className={`lg:hidden fixed top-16 left-0 w-full bg-gray-800 transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
            >
                <ul className="flex flex-col p-4 text-white text-lg">
                    <li id="home"  className="py-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700 px-2 transition-colors" onClick={(e) => navigation(e)}> Home </li>
                    <li id ="about"  className="py-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700 px-2 transition-colors" onClick={(e) => navigation(e)}> About </li>
                    <li id ="wallpaper" className="py-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700 px-2 transition-colors" onClick={(e) => navigation(e)}> Walpapers </li>
                    <li id ="contact" className="py-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700 px-2 transition-colors" onClick={(e) => navigation(e)}> Contact </li>
                    <li className="py-2 cursor-pointer hover:bg-gray-700 px-2 transition-colors" onClick={(e) => navigation(e)} id='signin'> Sign in </li>
                </ul>
            </div>
        </>
    );
}

export default memo(NavBar);