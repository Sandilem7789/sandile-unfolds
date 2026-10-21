import Header from "@/components/Header";
import PageBackground from "@/components/PageBackground";
import About from "@/components/About";

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <PageBackground frosted />
      <Header />
      <div className="pt-16">
        <About />
      </div>
    </div>
  );
};

export default AboutPage;
