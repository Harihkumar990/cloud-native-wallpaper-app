import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

// Define a fixed card width for the GSAP scroll logic (in pixels)
const CARD_WIDTH = 480; 

const VideoAnimation = () => {
    
    const scrollRef = useRef(null);
    const ArraysVideo = ["vanime1.mp4","vanime2.mp4","vanime3.mp4","vanime4.mp4","vanime5.mp4","vanime6.mp4"]
    
    const scrollleft = () => {
        const scroller = scrollRef.current;
        const lastItem = scroller.children[scroller.children.length - 1];

        scroller.prepend(lastItem); // move last → first
        gsap.set(scroller, { x: -CARD_WIDTH }); // offset before animation

        // Animate right scroll
        gsap.to(scroller, {
        x: 0,
        duration: 0.5,
        ease: "power2.inOut",
        })
    }

    const scrollright = () => {
        const scroller = scrollRef.current;
        const firstItem = scroller.children[0];

        // Animate left scroll
        gsap.to(scroller, {
        x: `-=${CARD_WIDTH}`, // move left by the card width
        duration: 0.5,
        ease: "power2.inOut",
        onComplete: () => {
            scroller.appendChild(firstItem); // move first → last
            gsap.set(scroller, { x: 0 }); // reset position
        },
        });
    }

    return (
        <>
            <div className="flex items-center mx-4 sm:mx-8 pt-10 justify-between text-gray-500" >       
                <span className="pl-2 sm:pl-10 text-3xl sm:text-5xl lg:text-6xl text-gray-500" > Anime Videos list </span>
                <div className="flex gap-4 sm:gap-10 text-2xl sm:text-3xl pt-10 pr-2 sm:pr-10" >    
                    <button onClick={scrollleft} ><i className="cursor-pointer ri-arrow-left-circle-fill"></i></button>
                    <button onClick={scrollright}><i className="cursor-pointer ri-arrow-right-circle-fill"></i></button>
                </div>
            </div>
            {/* The main scroll container: must use overflow-x-hidden on the parent to contain the wide scrollable element */}
            <div className="overflow-x-hidden m-4 sm:m-8 h-auto" >
                <ul ref={scrollRef} className="list-none flex mt-10 gap-4 sm:gap-6 text-gray-400 w-full" > {/* Width is not fixed, but determined by children */}
                    {
                        ArraysVideo.map((vid,index) => (
                           <li key={index} 
                               style={{ minWidth: `${CARD_WIDTH}px` }} 
                               className="h-[25rem] sm:h-[30rem] lg:h-[35rem] overflow-hidden rounded-xl lg:rounded-4xl cursor-pointer flex-shrink-0" > {/* Use minWidth for GSAP scrolling */}
                               <video className="w-full h-full rounded-xl lg:rounded-4xl object-cover hover:scale-110 transition-transform duration-500" autoPlay loop muted playsInline >
                                   <source src={`/video/${vid}`} type="video/mp4" />
                               </video>
                           </li>
                        ))
                    }
                </ul>
            </div>
        </>
    );
};
export default VideoAnimation;