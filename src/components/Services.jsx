import { Heart } from "lucide-react";
import React from "react";

const Services = () => {

  const blogs = [
    {
      id: 1,
      image: "https://readymadeui.com/images/food22.webp",
      title: "The Future of Food and Tech",
      desc: "Explore how robotics and AI are revolutionizing fast food.",
      date: "August 16, 2023",
    },
    {
      id: 2,
      image: "https://readymadeui.com/images/food11.webp",
      title: "Eating Clean, Feeling Great",
      desc: "Healthy eating doesn’t have to be boring. Discover delicious meals that boost your mood.",
      date: "August 16, 2023",
    },
    {
      id: 3,
      image: "https://readymadeui.com/images/food.webp",
      title: "Pasta That Tells a Story",
      desc: "Dive into the world of bold flavors and cultural traditions.",
      date: "August 16, 2023",
    },
    {
      id: 4,
      image: "https://readymadeui.com/images/food33.webp",
      title: "Food That Inspires",
      desc: "Bright meals, bold ideas—see how vibrant food presentation can spark imagination and joy.",
      date: "June 10, 2023",
    },
    {
      id: 5,
      image: "https://readymadeui.com/images/food44.webp",
      title: "Energize Your Routine",
      desc: "Power your day with nourishing bowls packed with flavor and crunch.",
      date: "April 20, 2023",
    },
    {
      id: 6,
      image: "https://readymadeui.com/images/food55.webp",
      title: "Sweet Trends to Watch",
      desc: "From aesthetic plating to bite-sized delights, uncover what’s trending in desserts and snacks.",
      date: "August 16, 2023",
    },
  ];

  return (
    <div className="bg-white p-4">
      <div className="max-w-7xl max-lg:max-w-3xl max-md:max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 uppercase border-b-3 border-pink-500 py-3">Our Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          {blogs.map((blog) => (
            <div key={blog.id} className="bg-pink-100 rounded-lg overflow-hidden group">

              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-60 object-cover group-hover:scale-125 transition-all duration-300"
                />

                <div className="rounded-tl-lg px-4 py-2.5 text-white text-sm font-medium tracking-wider bg-pink-100 absolute bottom-0 right-0">
                  <Heart size={18} className="inline-block mr-1 text-pink-900" />
                </div>
              </div>

              <a href="#" className="block p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {blog.title}
                </h3>

                <p className="text-[15px] text-slate-600 leading-relaxed line-clamp-2">
                  {blog.desc}
                </p>
              </a>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Services;