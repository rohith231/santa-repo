// Generate a 6-digit verification code
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Simulate sending email and log the code
export function simulateEmailSend(email: string, code: string): void {
  const timestamp = new Date().toLocaleTimeString()
  console.log(
    `%c[SIMULATED EMAIL] %cTo: ${email} | Code: ${code} | Time: ${timestamp}`,
    "color: #FF6B6B; font-weight: bold;",
    "color: #4ECDC4; font-weight: bold;",
  )
}
