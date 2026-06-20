// App configuration. Secrets are loaded from the environment, never committed.
export const STRIPE_KEY = process.env.STRIPE_KEY ?? "";
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID ?? "";

// An http:// endpoint: an in-transit encryption SIGNAL (not a verdict). The
// deterministic encryption leg flags this without any external scanner.
export const API_BASE_URL = "http://api.clinic.example/v1";
