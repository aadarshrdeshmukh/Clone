# Landing Page Component

This is a pixel-perfect clone of the Ledger wallet landing page hero section.

## Features

- **Left Sidebar**: 
  - Ledger logo with bracket styling `[LEDGER]`
  - Main heading: "THE MOST SECURE CRYPTOCURRENCY &NFT WALLET"
  - "Get started" CTA button with hover effects
  - Terms of Service and Privacy Policy links

- **Main Content Area**:
  - Beautiful purple/lavender gradient background (#b8b5ff to #c4c1ff)
  - Actual Ledger hardware wallet product image
  - Realistic device display with:
    - 3D perspective and rotation effect
    - Smooth floating animation
    - Drop shadow for depth
    - Hover interaction effects

## Design Details

- **Colors**:
  - Background: Black (#000)
  - Main area: Purple gradient (#b8b5ff to #c4c1ff)
  - Device: Dark gradients (#1a1a1a to #0a0a0a)
  - Text: White (#fff) with gray accents (#999)

- **Typography**:
  - Logo: Courier New, monospace, 14px, bold
  - Title: System fonts, 18px, bold
  - Button: System fonts, 14px, semi-bold
  - Terms: System fonts, 10px

- **Layout**:
  - Sidebar: Fixed width 213px
  - Responsive design for mobile and tablet

## Responsive Breakpoints

- Desktop: Full layout with 3D device
- Tablet (< 1024px): Smaller device
- Mobile (< 768px): Stacked layout

## Usage

The component is already integrated into App.jsx and will display at the top of the page.

```jsx
import LandingPage from './components/LandingPage/LandingPage';

function App() {
  return <LandingPage />;
}
```
