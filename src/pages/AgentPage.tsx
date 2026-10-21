import Header from "@/components/Header";
import PageBackground from "@/components/PageBackground";
import AgentSection from "@/components/AgentSection";

const AgentPage = () => {
  return (
    <div className="min-h-screen [&_#agent]:bg-none">
      <PageBackground frosted />
      <Header />
      <AgentSection />
    </div>
  );
};

export default AgentPage;
