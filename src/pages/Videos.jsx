import { useState,useEffect } from "react";
const ArraysVideo = ["vanime1.mp4","vanime2.mp4","vanime3.mp4","vanime4.mp4","vanime5.mp4","vanime6.mp4"]
const shuffleArray = (array) => {
    const newArray = [...array]; 

    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};
const Videos = () => {
    let [urlData, setUrlData] = useState(ArraysVideo);

    useEffect(() => {
        const shuffled = shuffleArray(urlData);
        setUrlData(shuffled);
    },[])
    return(
        <>
            <div className="hidden-container  h-[81vh]   " >
                <div className=" columns-1 sm:columns-1 md:columns-2 lg:columns-3  gap-4 space-y-4 m-10 " >
                    {
                        urlData.map(vid => 
                                                        
                                    <video  className=" w-full break-inside-avoid mb-4 overflow-hidden rounded-lg group  object-cover transition-transform duration-300 group-hover:scale-105" autoPlay loop muted >
                                        <source src={`/video/${vid}`}/>
                                    </video>
                                    
                
                    )
                    }
                </div>
            </div>
        </>
    );
}

export default Videos