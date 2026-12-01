const AUTH_ERROR_MESSAGES = {
  invalidCredentials: "Invalid email or password. Please try again." as const,
  confirmPasswordMismatch: "Passwords do not match." as const,
  userAlreadyExists: "An account with this email already exists." as const,
  failedToSendEmail:
    "We couldn't send the email right now. Please try again later." as const,
  actionExpired:
    "This link has expired or is invalid. Please request a new one." as const,
  invalidEmail: "Please, provide valid email address."
};

export { AUTH_ERROR_MESSAGES };
