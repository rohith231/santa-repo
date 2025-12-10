# Santa4You Architecture

## System Overview

Santa4You is a full-stack Next.js application with a Supabase backend. The system follows a client-server architecture with clear separation of concerns.

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React/Next.js)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   HomePage   │  │  Wishlist    │  │  Tracking    │      │
│  │   Component  │  │  Component   │  │  Component   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                 │                  │               │
│         └─────────────────┼──────────────────┘               │
│                           │                                 │
│                    API Client Calls                         │
│                   (Fetch API, JSON)                         │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                    HTTP Requests/Responses
                            │
┌───────────────────────────┼─────────────────────────────────┐
│              Backend (Next.js API Routes)                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Customer    │  │  Wishlist    │  │  2FA         │      │
│  │  APIs        │  │  APIs        │  │  APIs        │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Gift        │  │  Santa       │  │  Validation  │      │
│  │  APIs        │  │  APIs        │  │  & Auth      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                 │                  │               │
│         └─────────────────┼──────────────────┘               │
│                           │                                 │
│                   Supabase Client Calls                     │
│                  (Server-side SSR Client)                   │
│                           │                                 │
└───────────────────────────┼─────────────────────────────────┘
                            │
                    SQL Queries/Results
                            │
┌───────────────────────────┼─────────────────────────────────┐
│         Database (Supabase PostgreSQL)                      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  delivery_customers | wishlists | gifts_for_santa   │  │
│  │  two_factor_codes | santa_locations                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
\`\`\`

## Data Flow

### User Registration Flow
\`\`\`
1. User enters address → Frontend validates
2. Frontend sends POST /api/customers/create
3. Backend validates input
4. Backend creates customer in DB
5. Backend creates empty wishlist record
6. Backend creates santa_locations record
7. Backend returns customer ID
8. Frontend stores email in localStorage
9. Frontend navigates to wishlist page
\`\`\`

### Wishlist Edit Flow (with 2FA)
\`\`\`
1. User modifies wishlist → Frontend validates
2. User clicks "Update Wishlist"
3. Frontend shows 2FA component
4. User clicks "Send Verification Code"
5. Frontend sends POST /api/2fa/request
6. Backend generates 6-digit code
7. Backend saves code to DB (15-min expiration)
8. Backend logs to console (simulated email)
9. User enters code
10. Frontend sends POST /api/2fa/verify
11. Backend verifies code validity
12. If valid: Frontend sends POST /api/wishlists/update
13. Backend verifies code again (double-check security)
14. Backend updates wishlist in DB
15. Backend marks code as verified
16. Frontend shows success message
17. Frontend navigates to tracking page
\`\`\`

### Santa Tracking Flow
\`\`\`
1. Frontend sends GET /api/santa/track?customer_id=<id>
2. Backend fetches santa_locations record
3. Backend returns current position and progress
4. Frontend displays on map/progress bar
5. User clicks "Start Tracking"
6. Frontend starts 2-second interval
7. Interval sends POST /api/santa/advance
8. Backend updates position:
   - Increases progress_percentage by 15%
   - Interpolates latitude/longitude
   - Updates current_city based on progress
   - Sets status to "delivered" when progress >= 100
9. Frontend animates to new position
10. Repeat until delivered or user stops tracking
\`\`\`

## API Response Formats

### Success Response
\`\`\`json
{
  "customer": {
    "id": "uuid",
    "email": "user@example.com",
    "street_address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "created_at": "2024-12-08T...",
    "updated_at": "2024-12-08T..."
  },
  "message": "Customer created successfully"
}
\`\`\`

### Error Response
\`\`\`json
{
  "error": "Customer already exists with this email"
}
\`\`\`

## Component Hierarchy

\`\`\`
Home (page.tsx)
├── Navigation
├── Hero
├── AddressForm
│   └── (Form submission)
├── WishlistManager
│   ├── Input fields (3 items)
│   ├── TwoFactorAuth
│   │   ├── Request code
│   │   └── Verify code
│   └── (Form submission)
└── SantaTracker
    ├── Main tracking display
    ├── Progress bar
    ├── Control buttons
    ├── Wishlist display
    └── Sidebar
        ├── GiftSelection
        │   └── Milk/Cookies buttons
        └── Address summary
\`\`\`

## Database Schema Details

### delivery_customers
\`\`\`
id: UUID (PK)
email: TEXT (UNIQUE, NOT NULL)
street_address: TEXT (NOT NULL)
city: TEXT (NOT NULL)
state: TEXT (NOT NULL)
created_at: TIMESTAMP
updated_at: TIMESTAMP
\`\`\`

### wishlists
\`\`\`
id: UUID (PK)
customer_id: UUID (FK → delivery_customers)
item_1: TEXT
item_2: TEXT
item_3: TEXT
created_at: TIMESTAMP
updated_at: TIMESTAMP
UNIQUE(customer_id)
\`\`\`

### gifts_for_santa
\`\`\`
id: UUID (PK)
customer_id: UUID (FK → delivery_customers)
gift_type: TEXT (CHECK: 'milk' | 'cookies')
created_at: TIMESTAMP
updated_at: TIMESTAMP
UNIQUE(customer_id)
\`\`\`

### two_factor_codes
\`\`\`
id: UUID (PK)
customer_id: UUID (FK → delivery_customers)
code: TEXT (NOT NULL)
expires_at: TIMESTAMP (NOT NULL)
verified: BOOLEAN (DEFAULT: FALSE)
created_at: TIMESTAMP
INDEX(customer_id)
\`\`\`

### santa_locations
\`\`\`
id: UUID (PK)
customer_id: UUID (FK → delivery_customers)
current_city: TEXT (NOT NULL)
destination_city: TEXT (NOT NULL)
latitude: DECIMAL(10,8)
longitude: DECIMAL(11,8)
destination_latitude: DECIMAL(10,8)
destination_longitude: DECIMAL(11,8)
progress_percentage: INTEGER (0-100)
status: TEXT (CHECK: 'en_route' | 'delivered' | 'waiting')
estimated_delivery_time: TIMESTAMP
created_at: TIMESTAMP
updated_at: TIMESTAMP
UNIQUE(customer_id)
\`\`\`

## Error Handling Strategy

### Frontend Error Handling
- Form validation before submission
- API response validation
- User-friendly error messages in UI
- Console logging for debugging
- Loading states during API calls
- Graceful fallbacks for failed requests

### Backend Error Handling
- Input validation on all endpoints
- Database constraint enforcement
- Try-catch blocks with logging
- Appropriate HTTP status codes
- Detailed error responses
- Request logging for debugging

### Common Error Scenarios

| Scenario | Status | Response |
|----------|--------|----------|
| Missing required field | 400 | `{ error: "Missing required fields" }` |
| Customer not found | 404 | `{ error: "Customer not found" }` |
| Duplicate email | 409 | `{ error: "Customer already exists..." }` |
| Invalid 2FA code | 401 | `{ error: "Invalid or expired verification code" }` |
| Database error | 500 | `{ error: "Failed to update wishlist" }` |

## Security Considerations

### Frontend Security
- No sensitive data in localStorage (only email for lookup)
- All 2FA codes handled server-side
- Input sanitization via validation
- HTTPS required in production
- XSS protection via React

### Backend Security
- Server-side Supabase client (service role key never exposed)
- 2FA code expiration (15 minutes)
- Input validation on every endpoint
- SQL injection prevention (parameterized queries)
- Rate limiting (via Vercel middleware if needed)
- CORS configuration

### Database Security
- Foreign key constraints for referential integrity
- Unique constraints to prevent duplicates
- Check constraints for enum values
- Index on frequently queried columns
- Timestamps for audit trail

## Performance Optimization

### Frontend
- Component lazy loading
- Event debouncing for API calls
- Caching customer data in state
- Interval cleanup on unmount
- Efficient re-renders with React hooks

### Backend
- Database indexes on foreign keys
- Connection pooling via Supabase
- Efficient queries with select columns
- Response caching headers (if applicable)
- Stateless API design for horizontal scaling

### Database
- Indexes on customer_id (foreign key)
- UNIQUE constraints for faster lookups
- Proper data types for storage efficiency
- Partitioning not needed at current scale

## Scalability & Future Growth

### Current Capacity
- Unlimited customers with Supabase scaling
- Serverless API handles traffic spikes
- Database auto-scaling
- CDN delivery via Vercel

### Future Enhancements
- Real email service integration
- WebSocket for real-time updates
- Multi-language support
- Mobile app version
- Admin dashboard
- Analytics and reporting
- Batch operations for bulk updates
