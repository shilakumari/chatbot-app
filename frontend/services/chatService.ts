export interface ChatResponse {
  reply: string;
  conversationId: string;
}

export async function sendMessage(
  message: string,
  accessToken: string,
  conversationId?: string
): Promise<ChatResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured.");
  }

  const response = await fetch(
    `${baseUrl.replace(/\/+$/, "")}/api/chat`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ message, conversationId }),
    }
  );

  if (!response.ok) {
    throw new Error(`Chat request failed (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("reply" in data) ||
    typeof data.reply !== "string" ||
    !("conversationId" in data) ||
    typeof data.conversationId !== "string"
  ) {
    throw new Error("The server returned an invalid chat response.");
  }

  return {
    reply: data.reply,
    conversationId: data.conversationId,
  };
}