import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "thenga (Hustle Economy)",
      description:
        "A marketplace and business-management platform for informal-economy hustlers in rural KwaZulu-Natal, currently in active development. Facilitators verify and onboard hustlers, who then track income, list products, sell in-store through a barcode point-of-sale, and fulfil marketplace orders dispatched to drivers on a live map. Role-based auth across five user types, PWA, and CI/CD to a VPS behind Traefik.",
      githubUrl: "https://github.com/Sandilem7789/hustle",
      liveUrl: "",
      image: "/images/thenga-preview.svg",
      status: "In active development",
      tags: ["Java 21", "Spring Boot 3", "Angular 18", "PostgreSQL", "Docker", "GitHub Actions"],
    },
    {
      title: "Furniverse",
      description:
        "A mobile-first furniture e-commerce platform built for a client. Product catalogue with categories, authentication with protected routes, cart and checkout flows, and PayFast payment integration, backed by a Django REST API.",
      githubUrl: "https://github.com/Sandilem7789/furniverse-soul-cyber",
      liveUrl: "https://furniverse-soul-cyber.onrender.com",
      image: "/images/furniverse-preview.webp",
      tags: ["React", "TypeScript", "Django REST", "PostgreSQL", "PayFast"],
      note: "Hosted on a free tier, so the live site can take ~30 seconds to wake up.",
    },
    {
      title: "GardenLink",
      description:
        "Built solo during the #FNBAppOfTheYear Hackathon as a climate resilience solution. A mobile-first platform connecting local vendors with nearby gardens to source fresh produce, with proximity-based ordering to support rural commerce.",
      githubUrl: "https://github.com/Sandilem7789/FNBAOTYHackathon",
      liveUrl: "",
      image: "/images/gardenlink-preview.webp",
      tags: ["Django", "Django REST", "Mobile-first"],
    },
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore some of the platforms and applications I've built, showcasing full stack development
            and user-centered design.
          </p>
        </div>

        {/* Responsive Grid - Mobile First with Stagger Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`animate-fade-in-up stagger-${index + 1}`}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
