import TitleHeader from "../components/TitleHeader";
import GradientSpheres from "../components/GradientSpheres";

const TechStack = () => {
  const stacks = [
    {
      category: "Frontend Engineering",
      items: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Responsive UI", "Performance Optimization"],
    },
    {
      category: "Backend Architecture",
      items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Authentication & Authorization"],
    },
    {
      category: "Database Management",
      items: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
    },
    {
      category: "Deployment & Tools",
      items: ["Vercel", "Netlify", "Render", "Environment Configuration", "Production Deployment"],
    },
    {
      category: "Programming Languages",
      items: ["Java", "Python", "C++", "C", "SQL"],
    },
    {
      category: "Data Visualization & Data Processing",
      items: ["Tableau", "Power BI", "Matplotlib", "Seaborn", "Plotly", "Pandas", "NumPy", "Scikit-learn"],
    },    
    {
      category: "Version Control & Additional Tools",
      items: ["Git & GitHub", "Excel", "Google Sheets", "Jupyter Notebook","Aurdino IDE", "Raspberry Pi OS"],
    },    
    {
      category: "UI/UX & Design",
      items: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "User-Centered Design", "Wireframing & Prototyping"],
    },
    {
      category: "Core Areas",
      items: ["Full Stack Development", "REST APIs", "Embedded Systems", "Machine Learning", "Data Analysis"],
    },
  ];

  return (
    <section id="tech-stack" className="relative py-24 px-5">
      <GradientSpheres
        sphere1Class="projects-gradient-sphere projects-sphere-1"
        sphere2Class="projects-gradient-sphere projects-sphere-2"
      />

      <div className="container mx-auto relative z-10">
        <TitleHeader
          title="Core Technologies"
          number="06"
          text="Modern full-stack technologies used to build scalable and production-ready applications."
        />

        <div className="mt-20 grid md:grid-cols-3 gap-10">
          {stacks.map((stack, index) => (
            <div
              key={index}
              className="bg-black-300 rounded-2xl p-8 border border-white/10 hover:border-white/20 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-400">
                {stack.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {stack.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Closing Statement */}
        <div className="mt-20 text-center text-gray-400 text-sm leading-relaxed">
          Focused on clean architecture, scalable systems, and long-term maintainability.
        </div>
      </div>
    </section>
  );
};

export default TechStack;