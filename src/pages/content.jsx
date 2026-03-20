import { useEffect, useState } from "react";
import roots from "../url/Imports";
import anime_images from "../anime_images.json"
const Content = () => {
    let [imageURL, setImageUrl] = useState(anime_images)
    let [animename,setanime] = useState([])
    let [isImage,setImage] = useState(true)
    useEffect(() => {
        const uniqueAnimeNames = [...new Set(anime_images.map(anime => anime.anime_name))];
        setanime(uniqueAnimeNames)  
    },[])
    const handleSwitch = () => {
        setImage(!isImage);
    }
    const handlefilter = (name) => {
        let filterArray = anime_images.filter(item => name == item.anime_name);
        setImageUrl(filterArray);
    }
    const clearfilter = () => {
        setImageUrl(anime_images);
    }
    return (
        <>
            <div className="text-white " >
                <section className="grid grid-cols-5" >
                    <roots.SideBar isImage={isImage} onSwitch={handleSwitch} />
                    <div className="col-span-4  bg-black " >
                        <section >
                            <div className="flex justify-between p-6 items-center " >
                                <div className="flex gap-4 text-gray-300" >
                                    <span className="flex gap-3" > <i className="ri-bard-line"></i> Anime</span>
                                    <span> / </span>
                                    <span>{ isImage ? "Image" : "Videos"  }</span>
                                </div>
                                <span><i className="ri-user-settings-line"></i></span>

                            </div>
                            <div className="grid grid-cols-5 " >
                                <div className="border-r-1 border-t-1 border-gray-700 " >
                                    <div className="flex justify-between p-2 items-center" >
                                        <p className="text-gray-500 p-4 " > Name </p>
                                        <div onClick={clearfilter} className="flex cursor-pointer text-gray-600 hover:bg-gray-600 hover:text-white rounded-3xl  pr-2 ">
                                            <i className= " ml-2 ri-filter-off-line"></i>
                                            <span className=" ml-1" > Clear </span>
                                        </div>
                                    </div>
                                    <ul className="list-none h-[82vh] pl-4 flex flex-col gap-3" >
                                        {
                                            animename && animename.map(item => 
                                                <li key={item} onClick={() => handlefilter(item)}  className="flex gap-4 pl-2 p-1 cursor-pointer hover:bg-gray-800 transition-all duration-300 rounded-3xl">{item}</li>     
                                    
                                            )
                                        }
                                    </ul>
                                </div>
                                <div className="  col-span-4 border-t-1 border-gray-700 ">
                                    <p className="m-5" > Get Inspired By The Anime </p>
                                    
                                    {
                                        isImage ? <roots.Images  imageURL={imageURL} /> : <roots.Videos />
                                    }

                                </div>
                            </div>
                        </section>

                    </div>
                </section>
            </div>
        </>
    );
}

export default Content;