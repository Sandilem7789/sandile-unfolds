// How many questions a visitor can ask the AI agent before being sent to the Contact page.
const LIMITS = { voice: 5, text: 7 } as const;

type Mode = keyof typeof LIMITS;

export const LIMIT_EVENT = "portfolio-agent:limit";
const CALL_EVENT = "elevenlabs-convai:call";
const REPLY_TIMEOUT_MS = 20_000;

const storageKey = (mode: Mode) => `portfolio_agent_${mode}_questions`;
const counts: Record<Mode, number> = { voice: 0, text: 0 };

// Kept for the browser session so that reloading or reopening the agent does not reset the count
const getCount = (mode: Mode) => {
  try {
    return Math.max(counts[mode], Number(sessionStorage.getItem(storageKey(mode))) || 0);
  } catch {
    return counts[mode];
  }
};

const addQuestion = (mode: Mode) => {
  counts[mode] = getCount(mode) + 1;
  try {
    sessionStorage.setItem(storageKey(mode), String(counts[mode]));
  } catch {
    // Storage is blocked, so the count only lasts until the page reloads
  }
  return counts[mode];
};

export const isAgentLimitReached = () =>
  getCount("voice") >= LIMITS.voice || getCount("text") >= LIMITS.text;

export const announceAgentLimit = () => window.dispatchEvent(new Event(LIMIT_EVENT));

// Roughly how long the last answer takes to read or to be spoken
const answerTime = (mode: Mode, answer: string) => {
  const words = answer.trim().split(/\s+/).length;
  return mode === "voice" ? 2_000 + words * 420 : 4_000 + words * 200;
};

interface AgentEvent {
  type?: string;
  user_transcription_event?: { user_transcript?: string };
  agent_response_event?: { agent_response?: string };
}

interface CallConfig {
  textOnly?: boolean;
  onIncomingEvent?: (event: AgentEvent) => void;
  onOutgoingEvent?: (event: AgentEvent) => void;
}

// Counts the questions in every conversation the widget starts. Returns a cleanup function.
export const watchAgentQuestions = () => {
  let timer: number | undefined;

  const finishIn = (ms: number) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(announceAgentLimit, ms);
  };

  const onCall = (event: Event) => {
    const config = (event as CustomEvent<{ config: CallConfig }>).detail.config;
    const mode: Mode = config.textOnly ? "text" : "voice";

    const onQuestion = () => {
      const count = addQuestion(mode);
      if (count > LIMITS[mode]) finishIn(0);
      else if (count === LIMITS[mode]) finishIn(REPLY_TIMEOUT_MS);
    };

    config.onOutgoingEvent = (e) => {
      if (e.type === "user_message" || e.type === "multimodal_message") onQuestion();
    };

    config.onIncomingEvent = (e) => {
      if (e.type === "user_transcript") {
        // Silence is transcribed as "...", which is not a question
        if (/[\p{L}\p{N}]/u.test(e.user_transcription_event?.user_transcript ?? "")) onQuestion();
      } else if (e.type === "agent_response" && getCount(mode) >= LIMITS[mode]) {
        finishIn(answerTime(mode, e.agent_response_event?.agent_response ?? ""));
      }
    };
  };

  document.addEventListener(CALL_EVENT, onCall);
  return () => {
    document.removeEventListener(CALL_EVENT, onCall);
    window.clearTimeout(timer);
  };
};
