import GradientSpheres from "../components/GradientSpheres";
import TitleHeader from "../components/TitleHeader";

const Testimonials = () => {
  const testimonials = [
    {
      type: "Project Collaboration",
      feedback:
        "Demonstrates ownership and consistency while building end-to-end projects, from planning and UI development to API integration and final deployment.",
      name: "Project Review",
      company: "Personal Development Work",
      location: "Portfolio Projects",
      status: "Self-initiated project feedback",
    },
    {
      type: "Academic and Team Projects",
      feedback:
        "Contributed actively in team projects with strong communication, timely task delivery, and clean code practices.",
      name: "Peers and Mentors",
      company: "Engineering Projects",
      location: "India",
      status: "Reference available on request",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative py-0 px-5"
    >
      <GradientSpheres
        sphere1Class="testimonial-gradient-sphere testimonial-sphere-1"
        sphere2Class="testimonial-gradient-sphere testimonial-sphere-2"
      />

      <div className="container mx-auto relative z-10">
        <TitleHeader
          title="Testimonials"
          number="07"
          text="Feedback from project-based learning and team collaboration."
        />

        <div className="mt-20 grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="w-full bg-black-300 border border-white/10 rounded-3xl p-8 backdrop-blur-md shadow-lg hover:shadow-xl transition duration-300"
            >
              <p className="text-xs uppercase tracking-wider text-blue-400">{testimonial.type}</p>

              <p className="mt-4 text-gray-300 text-lg leading-relaxed italic">
                "{testimonial.feedback}"
              </p>

              <div className="mt-6 h-px bg-white/10 w-full"></div>

              <div className="mt-5">
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <p className="text-blue-400 text-sm">{testimonial.company}</p>
                <p className="text-gray-400 text-sm">{testimonial.location}</p>
                <p className="mt-2 text-xs text-gray-500">{testimonial.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;