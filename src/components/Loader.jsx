// src/components/Loader.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import GradientSpheres from "./GradientSpheres";

const Loader = ({ isLoaded, onComplete }) => {
  const containerRef = useRef(null);
  const logoNameRef = useRef(null);
  const logoPathRef = useRef(null);
  const idleTweenRef = useRef(null);
  const hasExitedRef = useRef(false);
  const isLoadedRef = useRef(isLoaded);
  const hasCompletedIntroRef = useRef(false);

  const fadeOutLoader = () => {
    if (hasExitedRef.current || !containerRef.current) return;
    hasExitedRef.current = true;

    if (idleTweenRef.current) {
      idleTweenRef.current.kill();
    }

    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      onComplete,
    });
  };

  useEffect(() => {
    isLoadedRef.current = isLoaded;

    if (isLoaded && hasCompletedIntroRef.current) {
      fadeOutLoader();
    }
  }, [isLoaded]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Calculate the actual path length for accurate stroke animation
      const pathElement = logoPathRef.current;
      const pathLength = pathElement ? pathElement.getTotalLength() : 4500;

      gsap.set(logoNameRef.current, { y: 50, opacity: 0 });
      gsap.set(logoPathRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        fillOpacity: 0,
      });

      const introTimeline = gsap.timeline({
        onComplete: () => {
          hasCompletedIntroRef.current = true;

          idleTweenRef.current = gsap.to(logoNameRef.current, {
            opacity: 0.65,
            duration: 0.9,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });

          if (isLoadedRef.current) {
            gsap.delayedCall(0.25, fadeOutLoader);
          }
        },
      });

      introTimeline
        .fromTo(
          logoPathRef.current,
          { strokeDashoffset: pathLength },
          {
            strokeDashoffset: 0,
            duration: 2.8,
            ease: "power2.inOut",
          }
        )
        .to(logoPathRef.current, {
          fillOpacity: 1,
          duration: 0.8,
          ease: "power2.out",
        }, "-=0.6")
        .fromTo(
          logoNameRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=1.4"
        )
        .to(
          logoPathRef.current,
          {
            opacity: 0.96,
            duration: 0.5,
            ease: "sine.inOut",
          },
          "-=0.2"
        );
    });

    return () => {
      ctx.revert();
      if (idleTweenRef.current) {
        idleTweenRef.current.kill();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0f001a] transition-opacity duration-700"
    >
      <GradientSpheres
        sphere1Class={"gradient-sphere sphere-1"}
        sphere2Class={"gradient-sphere sphere-2"}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2c5364]/45 via-[#203a43]/45 to-[#0f2027]/55" />

      <div className="relative z-20 flex flex-col items-center justify-center gap-1 text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-102 0 512 400" 
          /* 1. MANUAL LOGO CONTROLS HERE: Adjust the translate values to nudge the P */
          className="h-[120px] w-[120px] md:h-[150px] md:w-[150px] -translate-x-[25px] translate-y-[0px]"
        >
          <path
            ref={logoPathRef}
            d="M120 370V42h178c66 0 106 38 106 96s-40 96-106 96H188v136h-68zm68-200h106c33 0 52-12 52-32s-19-32-52-32H188v64z"
            className="fill-white stroke-white"
            style={{ fillOpacity: 0, strokeWidth: "3px" }}
          />
        </svg>

        {/* 2. MANUAL TEXT CONTROLS HERE: Adjust the translate values to nudge the text block */}
        <div className="h-[30px] overflow-hidden -translate-x-[10px] -translate-y-[10px]">
          <div
            ref={logoNameRef}
            /* Fixed optical centering: pl-[0.20em] now correctly matches tracking-[0.20em] */
            className="flex gap-3 text-[20px] font-extrabold uppercase tracking-[0.45em] text-white pl-[0.20em]"
          >
            <span>PREM</span>
            <span>SAGAR</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;
