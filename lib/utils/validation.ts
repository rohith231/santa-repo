// Address validation utilities
export function validateAddress(address: string): { valid: boolean; message?: string } {
  if (!address.trim()) {
    return { valid: false, message: "Street address is required" }
  }
  if (address.trim().length < 5) {
    return { valid: false, message: "Please enter a valid street address (minimum 5 characters)" }
  }
  return { valid: true }
}

export function validateCity(city: string): { valid: boolean; message?: string } {
  if (!city.trim()) {
    return { valid: false, message: "City is required" }
  }
  if (city.trim().length < 2) {
    return { valid: false, message: "City name must be at least 2 characters" }
  }
  return { valid: true }
}

export function validateState(state: string): { valid: boolean; message?: string } {
  if (!state) {
    return { valid: false, message: "State is required" }
  }
  return { valid: true }
}

export function validateWishItem(item: string): { valid: boolean; message?: string } {
  if (item.length > 100) {
    return { valid: false, message: "Wish item cannot exceed 100 characters" }
  }
  return { valid: true }
}

export function validateEmail(email: string): { valid: boolean; message?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { valid: false, message: "Invalid email format" }
  }
  return { valid: true }
}
