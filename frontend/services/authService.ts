export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}

function isAuthResponse(value: unknown): value is AuthResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "accessToken" in value &&
    typeof value.accessToken === "string" &&
    "tokenType" in value &&
    typeof value.tokenType === "string" &&
    "expiresIn" in value &&
    typeof value.expiresIn === "number"
  );
}

async function sendAuthRequest(
  endpoint: "login" | "register",
  email: string,
  password: string
): Promise<AuthResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured.");
  }

  const response = await fetch(
    `${baseUrl.replace(/\/+$/, "")}/api/auth/${endpoint}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    }
  );

  if (!response.ok) {
    throw new Error(
      `${endpoint === "login" ? "Login" : "Registration"} failed (HTTP ${response.status}).`
    );
  }

  const data: unknown = await response.json();

  if (!isAuthResponse(data)) {
    throw new Error(`The server returned an invalid ${endpoint} response.`);
  }

  return data;
}

export function login(email: string, password: string): Promise<AuthResponse> {
  return sendAuthRequest("login", email, password);
}

export function register(
  email: string, password: string
): Promise<AuthResponse> {
  return sendAuthRequest("register", email, password);
}
