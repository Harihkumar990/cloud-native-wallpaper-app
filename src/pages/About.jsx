import { useRef} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import roots from "../url/Imports";
gsap.registerPlugin(ScrollTrigger);
const About = () => {
    const aboutImgRef = useRef(null);

  const handleImageLoad = () => {
    const tl = gsap.timeline();
    tl.from(aboutImgRef.current, { opacity: 0, y: 100, duration: 2, ease: "power3.out" });
    
  };
  

  return (
    <>
      <roots.NavBar />

      {/* About Us Section */}
      <div  className="text-white m-5 opacity-100 md:m-10">
        <h1  className="m-7 text-3xl md:text-4xl font-bold">
          🎌 About Us
        </h1>
        <section ref={aboutImgRef}
             onLoad={handleImageLoad}  className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div  className="p-5 md:p-10">
            <img 
             
              className=" rounded-2xl md:rounded-4xl w-full h-full object-cover"
              src="/about/aboutus.jpg"
              alt="about us"
            />
          </div>

          <div
            
            className="flex justify-center mt-5 md:mt-10 border-l-0 md:border-l-2 border-white"
          >
            <p className="p-5 md:p-10 text-lg md:text-xl leading-relaxed">
              Welcome to Free-Wallpaper, the ultimate destination for anime fans
              who love stunning visuals, creativity, and community. Our platform
              was built with one simple goal: to give anime lovers a space where
              they can download beautiful wallpapers, share their own creations,
              and connect with like-minded fans from around the world.
              <br />
              <br />
              Whether you’re looking for your next desktop background, seeking
              inspiration for your own art, or just want to be part of a friendly
              anime community, we’ve got you covered. Every wallpaper, idea, and
              comment on our site is part of a larger movement — celebrating the
              art, storytelling, and imagination that anime brings into our lives.
              <br />
              <br />
              At Free-Wallpaper, we believe anime is more than entertainment —
              it’s a way to express creativity, connect with others, and bring
              joy to everyday life. Our platform is designed to make that
              experience fun, easy, and interactive for everyone.
            </p>
          </div>
        </section>
      </div>

      {/* What We Offer Section */}
      <div id="offer" className="text-white m-5 md:m-10 pt-5">
        <h2 className="text-2xl md:text-3xl font-semibold mb-5">
          🌟 What We Offer
        </h2>
        <section id="offer-animation" className="flex flex-col gap-10">
          <div  className="h-64 md:h-100 w-full">
            <img
              className="rounded-2xl md:rounded-4xl w-full h-full "
              src="/about/whatweoffer.jpg"
              alt="what we offer"
            />
          </div>

          <div
          
            className="flex flex-col md:flex-row text-lg md:text-xl justify-around gap-5 border-t-2 border-white pt-5"
          >
            <p className="p-3 md:p-10">✅ Free High-Quality Anime Wallpapers</p>
            <p className="p-3 md:p-10">✅ Upload Your Own Creations</p>
            <p className="p-3 md:p-10">✅ Like, Comment & Connect</p>
            <p className="p-3 md:p-10">✅ Safe & Friendly Community</p>
          </div>
        </section>
      </div>

      {/* Our Mission Section */}
      <div className="text-white m-5 md:m-10 pt-5">
        <h2  className="text-2xl md:text-3xl font-semibold mb-5">
          🚀 Our Mission
        </h2>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-64 md:h-96 w-full">
            <img
              className="rounded-2xl md:rounded-4xl w-full h-full object-cover"
              src="/about/outmission.jpg"
              alt="our mission"
            />
          </div>
          <div
            
            className="border-l-0 md:border-l-2 border-white p-5 md:p-10 flex items-center"
          >
            <p className="text-lg md:text-xl leading-relaxed">
              At Free-Wallpaper, our mission is to create a vibrant global hub
              where anime fans can find inspiration, express their creativity, and
              celebrate their passion. We want to go beyond just providing
              wallpapers — we aim to connect artists and fans, giving them a
              platform to share ideas, receive feedback, and build a supportive
              community.
              <br />
              <br />
              We believe that every anime lover has a unique perspective and
              artistic vision. By empowering users to upload their own creations
              and interact with others, we hope to foster creativity, collaboration,
              and positivity in the anime community.
              <br />
              <br />
              Ultimately, our goal is to bring the beauty of anime to life, one
              wallpaper and one shared idea at a time, making the experience more
              personal, engaging, and enjoyable for every fan who visits our site.
            </p>
          </div>
        </section>
      </div>

      {/* Join the Community */}
      <div className="text-white text-lg p-5 md:p-10">
        <h1 className="text-2xl md:text-3xl font-semibold mb-5">
          🤝 Join the Community
        </h1>
        <p className="pt-5 md:pt-10 text-lg md:text-xl">
          Whether you love downloading aesthetic wallpapers or designing your
          own anime artwork, you are welcome here. Create. Share. Inspire.
        </p>
        <p className="pt-2 md:pt-5 text-lg md:text-xl">
          Let’s make the world more anime together! 🌸
        </p>
      </div>

      <roots.Footer />
    </>
  );
};

export default About;
