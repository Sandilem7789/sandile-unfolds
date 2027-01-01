import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { closeAgent } from "@/hooks/use-portfolio-agent";
import { LIMIT_EVENT, watchAgentQuestions } from "@/lib/agent-limits";

// Closes the AI agent and opens the Contact page once a visitor has used up their questions.
const AgentLimit = () => {
  const navigate = useNavigate();

  useEffect(() => watchAgentQuestions(), []);

  useEffect(() => {
    const onLimit = () => {
      closeAgent();
      navigate("/contact", { state: { fromAgent: true } });
      window.scrollTo(0, 0);
    };
    window.addEventListener(LIMIT_EVENT, onLimit);
    return () => window.removeEventListener(LIMIT_EVENT, onLimit);
  }, [navigate]);

  return null;
};

export default AgentLimit;
