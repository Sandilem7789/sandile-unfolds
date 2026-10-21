import Header from "@/components/Header";
import PageBackground from "@/components/PageBackground";
import Contact from "@/components/Contact";

const ContactPage = () => {
  return (
    <div className="min-h-screen">
      <PageBackground frosted />
      <Header />
      <div className="pt-16">
        <Contact />
      </div>
    </div>
  );
};

export default ContactPage;
