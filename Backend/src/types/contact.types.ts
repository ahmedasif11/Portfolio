export interface ContactRequestBody {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
