import { MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolioAgent } from "@/hooks/use-portfolio-agent";
import { useState } from "react";

const AgentSection = () => {
  const [iconLoaded, setIconLoaded] = useState(false);
  const { status, openAgent } = usePortfolioAgent();

  return (
    <section
      id="agent"
      className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-background to-secondary/30"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <MessageSquare className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">AI Agent</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ask Me Anything
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Curious about my professional journey, technical skills, or the
            projects I've built? Open my AI agent, then type your question or
            talk to it.
          </p>

          {/* CTA Button */}
          <Button
            onClick={openAgent}
            disabled={status === "loading"}
            size="lg"
            className="gap-2 px-8 py-6 text-base sm:text-lg font-semibold rounded-full shadow-strong hover:scale-105 transition-transform animate-pulse-soft"
          >
            <Phone className="w-5 h-5" />
            {status === "loading" ? "Opening..." : "Talk to My AI Agent"}
          </Button>
          {status === "error" && (
            <p role="alert" className="mt-4 text-sm text-foreground">
              The agent could not load. Check your connection and try again, or{" "}
              <a href="/contact" className="underline">contact me directly</a>.
            </p>
          )}
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground mb-4">
            The AI agent is designed to answer questions about my background,
            expertise in full stack development, and the platforms I've created.
          </p>

          {/* AI Agent Icon with fade-in */}
          <div className="flex items-center justify-center">
            <img
              src="/ai-agent-icon.png"
              alt="AI Agent"
              onLoad={() => setIconLoaded(true)}
              className={`w-64 h-64 opacity-70 transition-opacity duration-1000 ${
                iconLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentSection;
