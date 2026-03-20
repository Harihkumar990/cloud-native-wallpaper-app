import "remixicon/fonts/remixicon.css";
import { useEffect} from "react";
import gsap from "gsap";
import roots from "../url/Imports";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger)
const FirstPage = () => {
   
    
    const handleclick = () => {
        console.log("true");
    }
    useEffect(() => {

        gsap.to("#first",{
            x: "-110px",
            duration: 1,
            scrollTrigger: {
                trigger: "#gallery",
                start: "top 45%",
                end: "top -30%",
                scrub: true,
             
                
            }
        })
        gsap.to("#fourth",{
            x: "-120px",
            duration: 1,
            scrollTrigger: {
                trigger: "#gallery",
                start: "top 45%",
                end: "top -30%",
                scrub: true,
               
                
            }
        })
        gsap.to("#third",{
            scale: 1.4,
            duration: 4,
            scrollTrigger: {
                trigger: "#gallery",
                start: "top 45%",
                end: "top 10%",
                scrub: true,
                
                
            }
        })
        gsap.to("#second",{
            x: "20px",
            duration: 1,
            scrollTrigger: {
                trigger: "#gallery",
                start: "top 45%",
                end: "top -30%",
                scrub: true,
               
                
            }
        })
        gsap.to("#fifth",{
            opacity: 1,
            duration: 2,
            scrollTrigger: {
                trigger: "#genre",
                start: "top 60%",
                end: "top 20%",
                scrub: true,
    
            
                
            }
        })
        
    },[])
    
    
    return (
        <>
            <div className="bg-black " >
                <roots.NavBar/>
                <div className="mt-20 flex flex-col justify-center items-center " >
                    <span className="text-5xl text-white" > Creative work, reimagined </span>
                    <span className="text-gray-500 m-8  text-lg" > One suite: top AI models, pro editing tools, and stock assets—trusted by 700,000+ creatives. </span>
                    <button onClick={handleclick} type="button" className=" cursor-pointer m-3 p-1 pl-3 pr-3 rounded-4xl border bg-white" > Get started for free <i class="ri-arrow-right-line"></i> </button>
                </div>
                <div id="gallery" className=" flex flex-col justify-center  w-full  items-center" >
                    <div className="flex justify-between  w-[90%]  " >
                         <img id="first"  className="w-[20vw] h-[35vh] relative left-6 bottom-4 rounded-4xl z-10 " src="/second.jpg" />
                         <img id="second" className="w-[20vw] relative left-10 rounded-4xl top-[8rem]    " src="/third.jpg" />
                    </div>
                    
                    <video id="third" className="w-[50vw] z-20  absolute top-[30rem] rounded-4xl border" autoPlay loop muted >
                        <source src="/video/video.mp4" type="video/mp4" />
                        Your Browser does not support the video tag.
                    </video>
                    <img id="fourth" src="/first.jpg" className="z-10 w-[20vw] h-[30vh] relative right-[30rem] bottom-[10rem]  rounded-3xl "  />
                  
                </div>
                <div id="genre" className=" text-white text-3xl w-[95%] pl-[10rem] " >
                    <span className="" >
                        You bring the vision. We help you go further. 
                    </span>
                    <span className="text-gray-400" >
                        Join 700,000 creative teams, marketers, and designers worldwide.
                    </span>
                </div>
                <div className="text-gray-400 text-2xl h-[15rem] m-10  pt-10 pl-[10rem]  grid-cols-4 w-[95%]  grid " >
                    <span id="fifth" className="flex gap-5 opacity-0  flex-col items-center w-fit h-fit" ><img  className="w-[10rem] h-[8rem] transition-all hover:scale-105 duration-[0.5s] cursor-pointer shadow-2xl hover:shadow-white rounded-2xl " src="/action.jpg" />  Action  </span>
                    <span id="fifth" className="flex gap-5 opacity-0  flex-col items-center w-fit h-fit" ><img  className="w-[10rem] h-[8rem] transition-all hover:scale-105 duration-[0.5s] cursor-pointer shadow-2xl hover:shadow-white rounded-2xl " src="/fantasy.jpg" />  Fantasy  </span>
                    <span id="fifth" className="flex gap-5 opacity-0  flex-col items-center w-fit h-fit" ><img  className="w-[10rem] h-[8rem] transition-all hover:scale-105 duration-[0.5s] cursor-pointer shadow-2xl hover:shadow-white rounded-2xl " src="/horror.jpg" />  Horror  </span>
                    <span id="fifth" className="flex gap-5 opacity-0  flex-col items-center w-fit h-fit" ><img  className="w-[10rem] h-[8rem] transition-all hover:scale-105 duration-[0.5s] cursor-pointer shadow-2xl hover:shadow-white rounded-2xl " src="/sci-fi.jpg" />  Sci-Fi  </span>
                </div>
                <roots.ImageAnimation/>
                <roots.VideoAnimation/>
                <roots.Sample/>
                <roots.Footer/>
            </div>

        </>
    );
    
}

export default FirstPage;