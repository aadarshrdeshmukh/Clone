# Routing Setup

This application now uses React Router for navigation between pages.

## Routes

### `/` - Main Website (Home)
- **Component**: `Home`
- **Location**: `/src/pages/Home.jsx`
- **Description**: The main Ledger website with all sections
- **Includes**:
  - Header
  - Hero Section
  - Promo Section
  - Product Grid
  - Security Section
  - Crypto Support Section
  - Ledger Live Section
  - Security Banner
  - Ledger Recover Section
  - Testimonials Section
  - FAQ Section
  - Discover Section
  - Footer Section
  - Main Footer

### `/landing` or `/get-started` - Get Started Page
- **Component**: `GetStarted`
- **Location**: `/src/pages/GetStarted/GetStarted.jsx`
- **Description**: The hero landing page with the Ledger device showcase
- **Features**:
  - Full-screen immersive experience
  - "Get started" button navigates to `/select-device`
  - Pixel-perfect clone of Ledger's landing design

### `/select-device` - Select Your Device
- **Component**: `SelectDevice`
- **Location**: `/src/pages/SelectDevice/SelectDevice.jsx`
- **Description**: Device selection page where users choose their Ledger device
- **Features**:
  - Displays all available Ledger devices in a grid
  - Click on any device to proceed to connection setup
  - Back button navigates to `/landing`

### `/connect-ledger` - Connect Ledger
- **Component**: `ConnectLedger`
- **Location**: `/src/pages/ConnectLedger/ConnectLedger.jsx`
- **Description**: Connection setup page for connecting Ledger device
- **Features**:
  - Two-column layout with purple sidebar and dark main content
  - Wireless connection toggle option
  - Progress indicator showing current step
  - Navigation buttons for back and next steps
  - Pixel-perfect clone of Ledger's connection flow

## Navigation

- Visit `/get-started` to see the initial landing page
- Click "Get started →" button to navigate to the device selection at `/select-device`
- Select a device to proceed to `/connect-ledger`
- Direct URL access:
  - `http://localhost:5173/` - Main website (default)
  - `http://localhost:5173/get-started` - Get Started page
  - `http://localhost:5173/select-device` - Device selection
  - `http://localhost:5173/connect-ledger` - Connect Ledger

## Implementation Details

- **Router**: React Router DOM v6
- **Navigation**: Uses `useNavigate` hook for programmatic navigation
- **Layout**: Each route renders independently without shared layout components

## File Structure

```
src/
├── App.jsx                          # Router configuration
├── pages/
│   ├── Home/
│   │   └── Home.jsx                 # Main website page
│   ├── GetStarted/
│   │   ├── GetStarted.jsx           # Landing/Get Started component
│   │   └── GetStarted.css           # styles
│   ├── SelectDevice/
│   │   ├── SelectDevice.jsx         # Device selection
│   │   └── SelectDevice.css
│   └── ConnectLedger/
│       ├── ConnectLedger.jsx        # Connection flow
│       └── ConnectLedger.css
└── components/                      # Reusable UI sections
    ├── Header/
    ├── HeroSection/
    └── ...
```

## Development

The dev server is already running. Visit:
- Main website (default): http://localhost:5173/
- Landing page: http://localhost:5173/landing
