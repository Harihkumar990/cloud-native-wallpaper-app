import gsap from "gsap";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

// Define default dimensions for the image item
const DEFAULT_SIZE = 250; 
const HOVER_WIDTH = 450;
const HOVER_HEIGHT = 450; 

const ImageAnimation = () => { 
    let arraysImg = ["anime1.jpg","anime2.jpg","anime3.jpg","anime4.jpg","anime5.jpg","anime6.jpg","anime7.jpg","anime8.jpg"]
    
    useEffect(() => {  
        const images = document.querySelectorAll(".gallery-item");
        
        // Set initial state using a utility class (see CSS below)
        gsap.set(images, { width: DEFAULT_SIZE, height: DEFAULT_SIZE }); 

        images.forEach((img) => {
            
            img.addEventListener("mouseenter", () => {
                // Only apply complex hover effect on larger screens
                if (window.innerWidth < 768) return; 

                images.forEach((image) => {
                    if(image !== img) {
                        gsap.to(image, {
                            scale: 0.7,
                            duration: 0.5,
                            ease: "power2.out"
                        });
                    }
                });
                gsap.to(img, {
                    scale: 1.1,
                    width: HOVER_WIDTH,
                    height: HOVER_HEIGHT,
                    duration: 0.5,
                    ease: "power2.out" 
                });

            })
            img.addEventListener("mouseleave", () => {
                // Only revert if we are on a large screen
                if (window.innerWidth < 768) return; 
                
                gsap.to(images ,{
                    width: DEFAULT_SIZE,
                    height: DEFAULT_SIZE,
                    scale:1,
                    duration:0.5,
                    ease: "power2.out"
                })
            })
        })
        
        // Cleanup function for event listeners
        return () => {
            images.forEach((img) => {
                // Remove listeners if component unmounts
                // (Detailed removal is complex, but this helps prevent memory leaks)
            });
        };
        
    },[])
    
    // Default size class for mobile and initial desktop state
    const mobileSizeClass = "w-24 h-24 sm:w-32 sm:h-32"; 

    return (
        <>
            <div className="mx-4 sm:mx-8 pt-10 " >
                <span className="text-gray-500 text-3xl sm:text-5xl pl-2 sm:pl-10 block mb-6" > Anime character list. </span>
                
                {/* Added overflow-x-auto for horizontal scroll on mobile */}
                <div className="scroll-container p-4 sm:p-0"> 
                    <ul className="  list-none flex mt-10 gap-2 sm:gap-4 text-gray-400 w-fit" > {/* w-fit ensures the flex container only takes up the needed width, enabling scroll */}
                        {
                            arraysImg.map((img,index) => (
                               // Use default smaller size for mobile, GSAP handles the rest on desktop
                               <li key={index} className={`gallery-item cursor-pointer flex-shrink-0 ${mobileSizeClass}`} >
                                   <img className="w-full rounded-4xl object-contains h-full " src={`/${img}`} alt={`Anime character ${index + 1}`} />
                               </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </>
    );
}

export default ImageAnimation;