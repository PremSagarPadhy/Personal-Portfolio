import { useState } from "react";
import { useEffect } from "react";
import { navItems } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSideBar = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useGSAP(() => {
    const tl = gsap.timeline();

    if (isOpen) {
      tl.to(".side-bar-bg", {
        x: 0,
        opacity: 1,
        ease: "power2.inOut",
      });
      tl.to(
        ".side-bar-item",
        {
          opacity: 1,
          stagger: 0.05,
          ease: "power2.inOut",
        },
        "<"
      );
    } else {
      tl.to(".side-bar-bg", {
        x: "100%",
        opacity: 0,
        ease: "power2.inOut",
      });
      tl.to(".side-bar-item", {
        opacity: 0,
      });
    }
  }, [isOpen]);

  return (
    <div className="md:hidden block">
      <button
        type="button"
        aria-label="Open menu"
        className="fixed z-[100] top-[max(1.25rem,env(safe-area-inset-top))] right-5"
        onClick={toggleSideBar}
      >
        <img src="images/menu-icon.png" alt="menu" />
      </button>
      <div className="fixed z-[100] -translate-x-[100%] w-screen h-dvh side-bar-bg pt-[max(1rem,env(safe-area-inset-top))]">
        <button
          type="button"
          aria-label="Close menu"
          className="flex justify-end m-5 w-full"
          onClick={toggleSideBar}
        >
          <img src="images/x.png" alt="close" />
        </button>
        <div className="mt-20 px-10">
          <div className="flex flex-col items-center gap-20">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="side-bar-item opacity-0 cursor-pointer hover:underline transition-all duration-700"
              >
                <a
                  className="gradient-title text-2xl font-bold"
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
