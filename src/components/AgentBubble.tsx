import { Loader2, MessageCircle } from "lucide-react";
import { usePortfolioAgent } from "@/hooks/use-portfolio-agent";

// Floating button on every page. The heavy ElevenLabs widget only downloads when it is tapped,
// then takes over this corner with its own bubble.
const AgentBubble = () => {
  const { status, openAgent } = usePortfolioAgent();
  if (status === "ready") return null;

  const loading = status === "loading";

  return (
    <button
      onClick={openAgent}
      disabled={loading}
      aria-label="Ask my AI agent"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-strong ring-2 ring-white/70 transition-transform hover:scale-105"
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <MessageCircle className="h-5 w-5" />
      )}
      {loading ? "Opening..." : status === "error" ? "Try again" : "Ask my AI agent"}
    </button>
  );
};

export default AgentBubble;
