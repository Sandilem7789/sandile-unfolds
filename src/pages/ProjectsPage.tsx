import Header from "@/components/Header";
import PageBackground from "@/components/PageBackground";
import Projects from "@/components/Projects";

const ProjectsPage = () => {
  return (
    <div className="min-h-screen">
      <PageBackground frosted />
      <Header />
      <div className="pt-16">
        <Projects />
      </div>
    </div>
  );
};

export default ProjectsPage;
