import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect,useState, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
const Sample = () => { 
    const col2Ref = useRef(null);
    let [active,setActive] = useState("image");
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Apply ScrollTrigger Pinning only on larger screens where space is available
            // Note: In a real project, you'd use a matchMedia to control ScrollTrigger conditionally
            ScrollTrigger.create({
                trigger: "#media-list",
                start: "top top",
                // Dynamically calculating end for pinning
                end: () => `+=${document.querySelector("#media-list").offsetHeight}`, 
                pin: true,
                scrub: true,
                pinSpacing: false
            });
        });
        return () => ctx.revert();
    }, []);
    useEffect(() => {
        if (!col2Ref.current) return;
        const tl = gsap.timeline();
        tl.to(col2Ref.current.children,{
            opacity: 0,
            y: 20,
            stagger: 0.05,
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => {
                // Wait a tick for React to update content
            },
        })
         tl.fromTo(
      col2Ref.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.5, ease: "power2.out" }
    );
    },[active])
    const arraysImg = ["sample1.jpeg","sample2.jpeg","sample3.jpeg","sample4.jpeg","sample5.jpeg","sample6.jpeg"]
    const arraysVid = ["sampleV1.mp4","sampleV2.mp4","sampleV3.mp4","sampleV4.mp4","sampleV5.mp4","sampleV6.mp4"]
    return (
        <>
            <div className="mx-4 sm:mx-10 md:mx-20 py-10" > {/* Adjusted margin for mobile */}
                <span className="text-3xl sm:text-4xl lg:text-5xl text-white block mb-8" >The features you need, the simplicity you want</span>
                
                {/* Responsive Flex/Direction: Stack on mobile (flex-col) side-by-side on desktop (md:flex-row) */}
                <section className="flex flex-col md:flex-row w-full mt-12 text-gray-500 " >
                    
                    {/* Column 1: Navigation. Use full width on mobile, 1/3 on desktop */}
                    <div className="w-full md:w-1/3 h-full mb-10 md:mb-0" >
                        <ul id="media-list" className=" list-none text-xl sm:text-2xl flex flex-row md:flex-col gap-4 md:gap-10 p-0 md:p-10 overflow-x-auto" > {/* Added overflow-x-auto for horizontal scroll on mobile */}
                            <li onClick={()=>setActive("image")} className={` ${active === "image" ? "bg-gray-700 text-white" : "text-gray-500"} flex-shrink-0 w-fit pl-9 pr-9 pt-1 rounded-3xl hover:bg-gray-700 hover:text-white pb-1 cursor-pointer transition-colors`} >Image</li>
                            <li onClick={()=>setActive("video")} className={` ${active === "video" ? "bg-gray-700 text-white" : "text-gray-500"} flex-shrink-0 w-fit pl-9 pr-9 pt-1 rounded-3xl hover:bg-gray-700 hover:text-white pb-1 cursor-pointer transition-colors`} >Video</li>
                            <li onClick={()=>setActive("audio")} className={` ${active === "audio" ? "bg-gray-700 text-white" : "text-gray-500"} flex-shrink-0 w-fit pl-9 pr-9 pt-1 rounded-3xl hover:bg-gray-700 hover:text-white pb-1 cursor-pointer transition-colors`} >Audio</li>
                        </ul>
                    </div>
                    
                    {/* Column 2: Content Grid. Use full width on all screens where content is flexible. */}
                    <div className="w-full md:w-2/3 h-full ">
                        <div ref={col2Ref} id="media-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" > {/* Changed to 1 column on small screens, 2 on medium, 3 on large */}
                            {
                                active === "image" ? (
                                    arraysImg.map((img,index) => (
                                    <div key={index} className="h-64 sm:h-80 lg:h-[25rem]" > {/* Adjusted height for responsiveness */}
                                        <img className="object-cover w-full h-full rounded-xl lg:rounded-4xl"  src={`/sample/${img}`} alt={`Sample image ${index + 1}`} />
                                    </div>
                                ))
                                ) : active === "video" ? (
                                    arraysVid.map((vid,index) => (
                                        <div key={index} className="h-64 sm:h-80 lg:h-[25rem] overflow-hidden rounded-xl lg:rounded-4xl" > 
                                            <video className="w-full h-full object-cover rounded-xl lg:rounded-4xl hover:scale-110 transition-transform duration-500" autoPlay loop muted playsInline > {/* Added playsInline for better mobile compatibility */}
                                                <source src={`/sample/video/${vid}`} type="video/mp4" />
                                            </video>
                                        </div>
                                    ))
                                ) : (<div className="col-span-full p-8 text-center" >
                                        <span className="text-xl text-gray-400">Sorry, Audio Not Available</span>
                                </div>)
                            }
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}

export default Sample;