// Generate unique IDs for messages and conversations
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

// Format dates for chat history
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Handle application errors
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

// Generate chat title from the first message
export function generateChatTitle(message: string): string {
  return message.length > 35
    ? message.substring(0, 35) + "..."
    : message;
}