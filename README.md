# Santa4You - Christmas Delivery Tracking Service

A modern, full-stack Christmas delivery service application built with Next.js 16 and Supabase. Track Santa Claus's location in real-time, manage your Christmas wishlist, and secure your data with two-factor authentication.

## Features

✨ **Complete Christmas Delivery Experience:**

- **Address Entry with Validation** - Secure entry of your home address with comprehensive backend validation
- **Wishlist Management** - Create and edit your list of 3 Christmas wishes with database persistence
- **Two-Factor Authentication** - Security layer for wishlist modifications using simulated email tokens
- **Santa Tracking** - Real-time visualization of Santa's journey through 9 global cities with progress tracking
- **Gift Selection** - Choose between milk or cookies for Santa as a return gift
- **Backend Database** - All data persists in Supabase PostgreSQL with proper relationships and security
- **Full-Stack Architecture** - Production-ready API with 11 endpoints and comprehensive error handling

## Architecture

Santa4You uses a complete full-stack architecture:

- **Frontend**: React components with TypeScript and Tailwind CSS
- **Backend**: Next.js API routes with server-side Supabase client
- **Database**: PostgreSQL with 5 normalized tables and proper relationships
- **Deployment**: Serverless via Vercel with automatic scaling

## Project Structure

\`\`\`
santa4you/
├── app/
│   ├── layout.tsx              # Root layout with metadata
│   ├── page.tsx                # Main application (140 lines)
│   ├── globals.css             # Global styles and theme
│   └── api/                    # API Routes (11 endpoints)
│       ├── customers/          # Customer management
│       ├── wishlists/          # Wishlist CRUD
│       ├── gifts/              # Gift selection
│       ├── 2fa/                # 2FA verification
│       └── santa/              # Santa tracking
├── components/                 # React components (8 main)
│   ├── navigation.tsx
│   ├── hero.tsx
│   ├── address-form.tsx
│   ├── wishlist-manager.tsx
│   ├── two-factor-auth.tsx
│   ├── santa-tracker.tsx
│   ├── gift-selection.tsx
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── supabase/               # Supabase clients
│   │   ├── client.ts           # Browser client
│   │   └── server.ts           # Server-side client
│   ├── database/
│   │   └── schema.ts           # TypeScript type definitions
│   └── utils/                  # Utilities
│       ├── two-factor.ts       # 2FA helpers
│       ├── santa-routing.ts    # Route calculation
│       ├── validation.ts       # Form validation
│       └── errors.ts           # Error handling
├── scripts/
│   └── 001_init_schema.sql     # Database schema
├── public/                     # Static assets
└── Documentation files (6)
\`\`\`

## Technology Stack

**Frontend**
- Next.js 16 (App Router)
- React 19 with TypeScript
- Tailwind CSS v4
- shadcn/ui components
- React Hooks for state management

**Backend**
- Next.js API Routes (Serverless)
- Supabase PostgreSQL
- @supabase/ssr utilities
- Server-side data validation

**Database**
- PostgreSQL (via Supabase)
- 5 normalized tables
- Proper indexing and constraints
- Automatic backups

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager
- Supabase project (free tier available)

### Installation

\`\`\`bash
# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Environment Setup

Set these environment variables in your Vercel project or `.env.local`:

\`\`\`bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
\`\`\`

### Database Setup

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy the entire contents of `scripts/001_init_schema.sql`
4. Paste into a new SQL query and execute

The database will create 5 tables:
- `delivery_customers` - User information
- `wishlists` - Christmas wishes
- `gifts_for_santa` - Gift selection
- `two_factor_codes` - 2FA verification codes
- `santa_locations` - Santa's tracking data

## Usage Guide

### 1. Enter Your Address
- Fill in your street address (minimum 5 characters)
- Enter your city (minimum 2 characters)
- Select your state from the dropdown (all 50 US states)
- Data is saved to the database with unique email identification

### 2. Create Your Wishlist
- Enter 3 Christmas wishes
- Each wish can be up to 100 characters
- At least one wish must be filled
- Data persists to the database automatically

### 3. Track Santa
- View Santa's real-time location as he travels the world
- Santa visits: Moscow → Cairo → Dubai → Tokyo → Sydney → Los Angeles → New York
- Click "Start Tracking" to see animated progress
- Progress bar shows percentage completion
- Click "Stop Tracking" to pause the animation

### 4. Select Gift for Santa
- Choose between milk 🥛 or cookies 🍪
- Selection saved to database
- Can be changed anytime from the tracking dashboard

### 5. Edit Your Wishlist (with 2FA)
- Click "Edit Wishlist" from the tracking page
- Click "Send Verification Code"
- Open browser console (F12) to see the code
- Enter the 6-digit code to verify
- Update your wishlist items
- Changes are securely saved to the database

## API Endpoints

### Customer Management
\`\`\`
POST   /api/customers/create    - Register new customer
GET    /api/customers/get       - Fetch customer by email
\`\`\`

### Wishlist Operations
\`\`\`
GET    /api/wishlists/get       - Get wishlist items
POST   /api/wishlists/update    - Update wishlist (requires 2FA)
\`\`\`

### Gift Selection
\`\`\`
GET    /api/gifts/get           - Get selected gift
POST   /api/gifts/update        - Update gift selection
\`\`\`

### Two-Factor Authentication
\`\`\`
POST   /api/2fa/request         - Request verification code
POST   /api/2fa/verify          - Verify code
\`\`\`

### Santa Tracking
\`\`\`
GET    /api/santa/track         - Get Santa's current location
POST   /api/santa/advance       - Advance Santa's position
POST   /api/santa/reset         - Reset Santa to North Pole
\`\`\`

Complete API documentation available in `DATA_MODEL.md`.

## Two-Factor Authentication

When editing your wishlist, the system implements 2FA verification:

1. **Request Code**: Click "Send Verification Code" button
2. **Simulated Email**: Code is logged to browser console (F12 → Console tab)
   - Look for red message: `[SIMULATED EMAIL] To: ... | Code: XXXXXX`
3. **Verify Code**: Enter the 6-digit code in the verification form
4. **Secure Update**: Wishlist changes are verified and saved to database

**Security Features:**
- 6-digit random codes
- 15-minute expiration time
- Verified flag prevents replay attacks
- Server-side verification on both request and update

In production, replace console logging with real email service (SendGrid, Resend, etc.).

## Database Schema

### Customers Table
\`\`\`
id              UUID (PK)
email           TEXT (UNIQUE)
street_address  TEXT
city            TEXT
state           TEXT
created_at      TIMESTAMP
updated_at      TIMESTAMP
\`\`\`

### Wishlists Table
\`\`\`
id              UUID (PK)
customer_id     UUID (FK)
item_1          TEXT
item_2          TEXT
item_3          TEXT
created_at      TIMESTAMP
updated_at      TIMESTAMP
UNIQUE(customer_id)
\`\`\`

### 2FA Codes Table
\`\`\`
id              UUID (PK)
customer_id     UUID (FK)
code            TEXT
expires_at      TIMESTAMP
verified        BOOLEAN
created_at      TIMESTAMP
\`\`\`

### Santa Locations Table
\`\`\`
id                      UUID (PK)
customer_id             UUID (FK)
current_city            TEXT
destination_city        TEXT
latitude                DECIMAL
longitude               DECIMAL
progress_percentage     INTEGER
status                  TEXT ('en_route' | 'delivered' | 'waiting')
estimated_delivery_time TIMESTAMP
created_at              TIMESTAMP
updated_at              TIMESTAMP
UNIQUE(customer_id)
\`\`\`

See `DATA_MODEL.md` for complete schema documentation.

## Security Features

✅ **Frontend Security**
- Input validation on all forms
- Error boundaries for graceful failures
- No sensitive data in localStorage
- Type-safe TypeScript implementation

✅ **Backend Security**
- Server-side input validation
- 2FA code verification
- Foreign key constraints
- Check constraints for enum values
- Parameterized queries prevent SQL injection

✅ **Database Security**
- Unique constraints prevent duplicates
- Foreign keys ensure referential integrity
- Automatic timestamps for audit trail
- Proper indexing on foreign keys

## Component Details

### AddressForm
- Multi-field validation (street, city, state)
- Real-time error messages
- 50 US states dropdown
- API integration for customer creation

### WishlistManager
- 3 wish items with character limits
- Real-time character counter
- 2FA integration for edits
- Database persistence

### TwoFactorAuth
- 6-digit code generation
- Email simulation (console logging)
- Code expiration handling (15 minutes)
- Backend verification

### SantaTracker
- Real-time position tracking
- Progress percentage display
- City-by-city route visualization
- Start/stop/reset controls
- Wishlist and gift display

## Performance Optimizations

- Efficient database queries with proper indexing
- Server-side pagination ready
- Component lazy loading
- Optimized re-renders with React hooks
- CSS animations using GPU acceleration
- Tailwind CSS v4 with automatic purging

## Error Handling

All API routes include comprehensive error handling:

- **400 Bad Request** - Missing or invalid fields
- **401 Unauthorized** - Invalid 2FA code
- **404 Not Found** - Customer/data not found
- **409 Conflict** - Duplicate email
- **500 Server Error** - Database errors

Error messages are logged to console and displayed to users appropriately.

## Testing

### Test 2FA Code
1. Click "Edit Wishlist"
2. Click "Send Verification Code"
3. Open DevTools: F12 → Console tab
4. Look for red message with 6-digit code
5. Copy and enter the code

### Test API Endpoints
\`\`\`bash
# Create customer
curl -X POST http://localhost:3000/api/customers/create \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","street_address":"123 St","city":"NYC","state":"NY"}'

# Get Santa location
curl "http://localhost:3000/api/santa/track?customer_id=<id>"
\`\`\`

## Deployment

### Deploy to Vercel

\`\`\`bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Deploy
vercel
\`\`\`

### Configure Environment Variables
1. Go to Vercel dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add the three Supabase variables
5. Redeploy

The application will automatically scale on Vercel's serverless infrastructure.

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Documentation Files

- **README.md** (this file) - Features and getting started
- **ARCHITECTURE.md** - System design and scalability
- **DEPLOYMENT.md** - Setup and deployment guide
- **DATA_MODEL.md** - Complete API reference
- **IMPLEMENTATION_SUMMARY.md** - Project overview
- **CODE_INVENTORY.md** - File manifest and statistics

## Customization

### Change Colors
Edit Tailwind classes in components. Currently uses:
- Primary Red: `#dc2626` (from-red-600 to-red-700)
- Secondary Green: `#16a34a` (from-green-600)
- Gold Accents: `#eab308` (border-yellow-200)

### Modify Santa Route
Edit `lib/utils/santa-routing.ts` to add/remove cities from the delivery route.

### Change 2FA Duration
Update expiration time in `app/api/2fa/request/route.ts`:
\`\`\`typescript
const expiresAt = new Date(Date.now() + 15 * 60 * 1000) // Change 15 to desired minutes
\`\`\`

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, please refer to:
- `DEPLOYMENT.md` for setup troubleshooting
- `ARCHITECTURE.md` for system design questions
- `DATA_MODEL.md` for API reference

---

**🎅 Santa4You - Bringing Christmas Delivery to the Modern Web! 🎄**

Built with ❤️ using Next.js, Supabase, and TypeScript
