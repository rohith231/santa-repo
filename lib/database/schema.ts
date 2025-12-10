// Database table types and schemas
export interface DeliveryCustomer {
  id: string
  email: string
  street_address: string
  city: string
  state: string
  created_at: string
  updated_at: string
}

export interface Wishlist {
  id: string
  customer_id: string
  item_1: string
  item_2: string
  item_3: string
  created_at: string
  updated_at: string
}

export interface GiftForSanta {
  id: string
  customer_id: string
  gift_type: "milk" | "cookies"
  created_at: string
  updated_at: string
}

export interface TwoFactorAuth {
  id: string
  customer_id: string
  code: string
  expires_at: string
  verified: boolean
  created_at: string
}

export interface SantaLocation {
  id: string
  customer_id: string
  current_city: string
  destination_city: string
  latitude: number
  longitude: number
  destination_latitude: number
  destination_longitude: number
  progress_percentage: number
  status: "en_route" | "delivered" | "waiting"
  estimated_delivery_time: string
  created_at: string
  updated_at: string
}
