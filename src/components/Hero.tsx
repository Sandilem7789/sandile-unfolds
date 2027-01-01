import { ArrowRight, ChevronDown, Mail, Sparkles } from "lucide-react";
import { usePortfolioAgent } from "@/hooks/use-portfolio-agent";
import PageBackground from "./PageBackground";

const Hero = () => {
  const { status, openAgent } = usePortfolioAgent();

  const scrollToNext = () => {
    window.location.href = "/projects";
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <PageBackground />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 flex-1 flex flex-col justify-center items-center">
        <span className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-medium text-white">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          Available for remote work
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 animate-fade-in text-center">
          Sandile Mathenjwa
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 max-w-2xl text-center">
          Full Stack Developer • Digital Facilitator • Content Creator
        </p>
        <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-xl mb-8 sm:mb-12 text-center">
          Building digital solutions and creating content from KwaZulu-Natal, South Africa
        </p>

        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-full transition-all hover:scale-105 shadow-strong"
            >
              View My Work <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white font-semibold rounded-full transition-all hover:scale-105"
            >
              <Mail className="w-5 h-5" /> Get in Touch
            </a>
          </div>
          <button
            onClick={openAgent}
            disabled={status === "loading"}
            className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white underline-offset-4 hover:underline transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            {status === "loading" ? "opening my AI agent..." : "or ask my AI agent about me"}
          </button>
          {status === "error" && (
            <p role="alert" className="text-sm text-white text-center">
              The agent could not load. Check your connection and try again.
            </p>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="relative z-10 mb-20 sm:mb-8 text-white/80 hover:text-white transition-colors animate-bounce cursor-pointer group"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-8 h-8 sm:w-10 sm:h-10" />
      </button>
    </section>
  );
};

export default Hero;
