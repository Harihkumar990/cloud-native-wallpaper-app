import { useNavigate } from "react-router-dom";
const SideBar = ({onSwitch,isImage}) => {
    const navigate = useNavigate();
    const navigation = (e) =>{
        navigate(e.currentTarget.id == "home" ? "/" : e.currentTarget.id == "about" ? "/about" : e.currentTarget.id == "wallpaper" ? "/wallpaper" : "/contact"  );
    }
    return(

        <>
            <div className=" bg-gray-900 p-4 text-white h-screen" >
                        <div className=" justify-between items-center font-bold mb-6 flex  gap-1" >
                            <div className="flex gap-2" >
                                <span className="text-4xl" >Free</span>
                                <span className="mt-4" >Wallpaper</span>
                            </div>
                        </div>
                        <nav className="flex ml-3  flex-col gap-3" >
                            <span id="home" onClick={(e) => navigation(e)} className="flex gap-6 cursor-pointer hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 "> <i className="ri-home-3-line"></i> Home</span>
                            <span id="about"  onClick={(e) => navigation(e)} className="flex gap-6 cursor-pointer hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 "> <i className="ri-user-line"></i> About</span>
                            <span id="wallpaper" onClick={(e) => navigation(e)} className="flex gap-6 cursor-pointer hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 "> <i className="ri-image-line"></i> Wallpapers</span>
                            <span id="contact" onClick={(e) => navigation(e)} className="flex gap-6 cursor-pointer hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 "> <i className="ri-contacts-line"></i> Contact</span>
                        </nav>
                        <div className="border mb-8 border-white opacity-20 mt-6 " ></div>
                        <span className="opacity-50  w-full h-full " >content</span>
                        <div className="flex ml-5 flex-col gap-3 mt-5">
                            <span className={`flex gap-6 cursor-pointer ${isImage ? "bg-gray-800" : "" } hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 `} onClick={onSwitch} > <i className="ri-image-ai-line"></i> Images</span>
                            <span className={`flex gap-6 cursor-pointer ${!isImage ? "bg-gray-800" : "" } hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 `} onClick={onSwitch} > <i className="ri-video-on-ai-line"></i> Video</span>
                            <span className="flex gap-6 cursor-pointer hover:bg-gray-800 rounded-3xl p-1 pl-2 pr-2 transition-all duration-300 "> <i className="ri-music-ai-line"></i> Audio</span>
                        </div>
                        <div className="border mb-8 border-white opacity-20 mt-6 " ></div>
                        <div className="hover:bg-gray-800 rounded-3xl p-1 pr-2 transition-all duration-300" >
                            <span className="ml-6  cursor-pointer " ><i className="ri-folders-line"></i> My creation</span>
                        </div>
            </div>
        </>
    );
}

export default SideBar;