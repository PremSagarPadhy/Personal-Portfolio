import TitleHeader from "../components/TitleHeader";
import GradientSpheres from "../components/GradientSpheres";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Experience = () => {
  const experiences = [
    {
      role: "Academic Team Collaborator",
      company: "Academic and Collaborative Projects",
      period: "Ongoing",
      summary:
        "Worked with peers on project planning, implementation, and testing while improving communication, version control, and problem-solving practices.",
      skills: ["JavaScript", "Python", "Git", "Responsive Design", "Team Collaboration"],
    },
  ];

  useGSAP(() => {
    gsap.from(".exp-card", {
      opacity: 0,
      y: 60,
      duration: 1,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#experience",
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section id="experience" className="flex-center mt-0 pt-0 relative md:p-0 px-5">
      <GradientSpheres
        sphere1Class="projects-gradient-sphere projects-sphere-1"
        sphere2Class="projects-gradient-sphere projects-sphere-2"
      />

      <div className="container w-full h-full md:my-5 my-10  relative z-5">

        <TitleHeader
          title="Experience"
          number="05"
          text="Hands-on learning through personal builds and academic collaboration."
        />

        <div className="md:mt-20 mt-10 space-y-12">
          {experiences.map((item, index) => (
            <div key={index} className="exp-card bg-black-300 rounded-2xl p-8 backdrop-blur-md border border-white/10">
              <div className="flex justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-semibold">{item.role}</h2>
                  <p className="text-cyan-400">{item.company}</p>
                </div>

                <span className="text-sm opacity-60">{item.period}</span>
              </div>

              <p className="mt-6 text-blue-50 leading-relaxed">{item.summary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {item.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="px-4 py-1 bg-white/10 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;