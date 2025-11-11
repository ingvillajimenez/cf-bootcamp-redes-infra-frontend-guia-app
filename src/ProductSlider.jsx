import { useEffect, useState } from "react";

const photos = [
  "https://images.unsplash.com/photo-1743278953033-d9f4e2ba6b7c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
  "https://images.unsplash.com/photo-1748228885250-49564b614db9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670",
  "https://images.unsplash.com/photo-1748025476920-7b79e80a0a7e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2672",
];

function ProductSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="overflow-hidden aspect-video">
      <div
        className="flex flex-nowrap transition-all duration-500"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Product image ${index + 1}`}
            className="w-full h-full object-cover rounded-lg shadow-lg grow shrink-0 basis-full"
          />
        ))}
      </div>
    </div>
  );
}

export default ProductSlider;
