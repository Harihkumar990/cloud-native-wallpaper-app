import anime_images from "../anime_images.json";
import gsap from "gsap";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const Images = ({ imageURL }) => {
  const [urlData, setUrlData] = useState(anime_images);
  const navigate = useNavigate();

  useEffect(() => {
    const shuffled = shuffleArray(anime_images);
    setUrlData(shuffled);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      "#img",
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );
  }, []);

  useEffect(() => {
    if (imageURL) {
      setUrlData(imageURL);
    }
  }, [imageURL]);

  return (
    <div className="hidden-container h-[81vh]">
      <div
        id="img"
        className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 m-10"
      >
        {urlData &&
          urlData.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/gallery/${item.id}`)}
              className="relative break-inside-avoid mb-4 overflow-hidden rounded-lg group cursor-pointer"
            >
              <img
                className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                src={item.url}
                alt={item.anime_name}
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-semibold text-center px-2">
                  {item.anime_name}
                </span>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Images;