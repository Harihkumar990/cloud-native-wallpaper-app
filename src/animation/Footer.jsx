const Footer = () => {  
    return (
        /* footer */ 
                    <footer className="bg-gray-800 text-gray-200 py-8">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col md:flex-row justify-between items-center">
                            {/* Logo or Project Name */}
                            <div className="mb-4 md:mb-0">
                                <h1 className="text-xl font-bold">Free-Wallpaper</h1>
                            </div>

                            {/* Navigation Links */}
                            <div className="flex space-x-6 mb-4 md:mb-0">
                                <a href="/" className="hover:text-white transition">Home</a>
                                <a href="/about" className="hover:text-white transition">About</a>
                                <a href="/contact" className="hover:text-white transition">Contact</a>
                                <a href="/wallpaper" className="hover:text-white transition">Wallpaper</a>
                            </div>

                            {/* Social Media Icons (optional) */}
                            <div className="flex space-x-4">
                                <a href="#" className="hover:text-white transition">
                                <i className="ri-facebook-line text-xl"></i>
                                </a>
                                <a href="#" className="hover:text-white transition">
                                <i className="ri-twitter-line text-xl"></i>
                                </a>
                                <a href="#" className="hover:text-white transition">
                                <i className="ri-instagram-line text-xl"></i>
                                </a>
                            </div>
                            </div>

                            {/* Bottom text */}
                            <div className="mt-6 text-center text-gray-400 text-sm">
                            &copy; {new Date().getFullYear()} FreeWallpaper. All rights reserved.
                            </div>
                        </div>
                    </footer>
    );
}   
export default Footer;