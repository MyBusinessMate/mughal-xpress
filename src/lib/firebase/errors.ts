export function getFirebaseErrorMessage(err: unknown): string {
  if (!err || typeof err !== "object") {
    return "An unexpected error occurred. Please try again.";
  }

  const code = "code" in err ? String(err.code) : "";
  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "permission-denied":
      return "You do not have permission to perform this action.";
    case "unavailable":
      return "Firebase is temporarily unavailable. Check your internet connection.";
    default:
      return err instanceof Error ? err.message : "Operation failed. Please try again.";
  }
}
