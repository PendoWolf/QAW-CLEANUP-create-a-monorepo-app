// Pendo Track Agent API, available once the Pendo agent is installed on the page.
type PendoTrackAgentEventType = "prompt" | "agent_response" | "user_reaction";

interface PendoTrackAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent?: (eventType: PendoTrackAgentEventType, metadata: PendoTrackAgentMetadata) => void;
  };
}
