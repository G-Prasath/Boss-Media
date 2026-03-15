import React, { useState } from "react";
import { Link } from "react-scroll";
import {
  Menu,
  X,
  Home,
  Settings,
  Info,
  Phone,
  Images,
  FileCog,
} from "lucide-react";

const Navbar = () => {
  const [isToggleOpen, setIsToggleOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const menuItems = [
    { name: "Home", icon: Home, link: "home" },
    { name: "About", icon: Info, link: "about" },
    { name: "Services", icon: FileCog, link: "services" },
    { name: "Gallery", icon: Images, link: "gallery" },

    { name: "Contact", icon: Phone, link: "contact" },
  ];

  return (
    <header className="w-full border-b border-pink-100 bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b-pink-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Boss Media"
              className="h-12 w-auto object-contain"
            />
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsToggleOpen(!isToggleOpen)}
            className="lg:hidden relative h-10 w-10"
          >
            <div className="absolute left-1/2 top-1/2 w-6 -translate-x-1/2 -translate-y-1/2">
              {/* Top Line */}
              <span
                className={`block h-0.5 w-6 bg-black transition
        ${isToggleOpen ? "rotate-45 translate-y-1.5" : "-translate-y-2"}
      `}
              ></span>

              {/* Middle Line */}
              <span
                className={`block h-0.5 w-6 bg-black transition
        ${isToggleOpen ? "opacity-0" : ""}
      `}
              ></span>

              {/* Bottom Line */}
              <span
                className={`block h-0.5 w-6 bg-black transition
        ${isToggleOpen ? "-rotate-45 -translate-y-1.5" : "translate-y-2"}
      `}
              ></span>
            </div>
          </button>

          {/* Menu */}
          <ul
            className={`absolute left-0 top-20 w-full bg-white shadow-lg transition lg:shadow-none
            lg:static lg:flex lg:w-auto lg:items-center lg:gap-3
            ${isToggleOpen ? "block" : "hidden"} lg:block`}
          >
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <li key={index}>
                  <Link
                    to={item.link}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    spy={true}
                    onClick={() => {
                      setActive(item.name);
                      setIsToggleOpen(false);
                    }}
                    className={`text-sm flex cursor-pointer items-center gap-2 px-4 py-2 rounded-md transition-all duration-200
                      
                      ${
                        active === item.name
                          ? "bg-pink-100 text-pink-600 font-semibold"
                          : "text-gray-700"
                      }

                      hover:text-pink-500
                    `}
                  >
                    <Icon size={16} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
