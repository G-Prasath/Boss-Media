import { Cross, X } from "lucide-react";
import React, { useState } from "react";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const tabs = ["all", "wedding", "flex", "banner", "frames"];

  const galleryData = [
    {
      id: 1,
      category: "wedding",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    },
    {
      id: 2,
      category: "flex",
      image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      id: 3,
      category: "banner",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 4,
      category: "frames",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: 5,
      category: "wedding",
      image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    },
    {
      id: 6,
      category: "banner",
      image: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4",
    },
  ];

  const filteredGallery =
    activeTab === "all"
      ? galleryData
      : galleryData.filter((item) => item.category === activeTab);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl font-bold text-slate-900 uppercase border-b-4 border-pink-500 py-3 mb-5">
          Our Works
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition
              ${
                activeTab === tab
                  ? "bg-pink-500 text-white"
                  : "bg-white text-gray-600 border hover:bg-pink-50"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg group cursor-pointer"
              onClick={() => setSelectedImage(item.image)}
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            {/* Close Button */}
            <button
              className="absolute top-3 bg-red-500 p-2 rounded-full right-15 text-white text-3xl"
              onClick={() => setSelectedImage(null)}
            >
                <X />
            </button>

            <img
              src={selectedImage}
              alt="Preview"
              className="w-full max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
