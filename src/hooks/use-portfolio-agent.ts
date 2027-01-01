import { useState } from "react";
import { announceAgentLimit, isAgentLimitReached } from "@/lib/agent-limits";

const WIDGET_TAG = "elevenlabs-convai";
const WIDGET_SRC = "https://unpkg.com/@elevenlabs/convai-widget-embed@0.35.0";
const AGENT_ID =
  import.meta.env.VITE_ELEVENLABS_AGENT_ID || "agent_9101k924sh7hem6ayjrytn9yq3dk";

export type AgentStatus = "idle" | "loading" | "ready" | "error";

// The widget script is about 1.7 MB, so it is only downloaded when a visitor asks for the agent.
const loadWidget = () =>
  new Promise<void>((resolve, reject) => {
    if (customElements.get(WIDGET_TAG)) return resolve();

    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the ElevenLabs widget"));
    };
    document.body.appendChild(script);
  });

// The widget remembers being minimized for the whole session, which overrides default-expanded.
const forgetMinimized = () => {
  try {
    sessionStorage.removeItem(`elevenlabs_convai_minimized_${AGENT_ID}`);
  } catch {
    // Storage is blocked, so there is nothing to forget
  }
};

export const usePortfolioAgent = () => {
  const [status, setStatus] = useState<AgentStatus>("idle");

  const openAgent = async () => {
    if (status === "loading") return;
    if (isAgentLimitReached()) return announceAgentLimit();

    // Already on the page: reopen it if the visitor collapsed or dismissed it
    if (document.querySelector(WIDGET_TAG)) {
      document.dispatchEvent(
        new CustomEvent("elevenlabs-agent:expand", { detail: { action: "expand" } })
      );
      return;
    }

    setStatus("loading");
    try {
      await loadWidget();
      forgetMinimized();
      const widget = document.createElement(WIDGET_TAG);
      widget.setAttribute("agent-id", AGENT_ID);
      widget.setAttribute("variant", "full");
      widget.setAttribute("placement", "bottom-right");
      widget.setAttribute("default-expanded", "true");
      widget.setAttribute("dismissible", "true");
      document.body.appendChild(widget);
      setStatus("ready");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return { status, openAgent };
};
