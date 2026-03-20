import { useParams, useNavigate } from "react-router-dom";
import anime_images from "../anime_images.json";

const Gallery = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const selectedImg = anime_images.find(
    (item) => item.id === Number(id)
  );

  if (!selectedImg) return <div>Image not found</div>;

  // 🔥 Only related images (same anime_name)
  const relatedImages = anime_images.filter(
    (item) =>
      item.anime_name === selectedImg.anime_name &&
      item.id !== selectedImg.id
  );

  return (
    <div className="bg-[#121212] text-white min-h-screen p-6">

      {/* Main Section */}
      <div className="flex flex-col lg:flex-row gap-10">

        {/* Large Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={selectedImg.url}
            alt={selectedImg.anime_name}
            className="rounded-2xl max-h-[80vh] object-contain"
          />
        </div>

        {/* Right Info Panel */}
        <div className="w-full lg:w-96 space-y-6">
          <h1 className="text-2xl font-bold">
            {selectedImg.anime_name}
          </h1>

          <button className="w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold">
            Download
          </button>
        </div>
      </div>

      {/* Related Images Section */}
      {relatedImages.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-semibold mb-6">
            More from "{selectedImg.anime_name}"
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedImages.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/gallery/${item.id}`)}
                className="cursor-pointer rounded-xl overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={item.url}
                  alt={item.anime_name}
                  className="w-full  object-cover "
                />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default Gallery;