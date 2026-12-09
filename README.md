# UNITVERSE — Universal Unit Converter

> **Convert Anything. Understand Everything.**  
> *Select. Convert. Save. Simplify.*

**Live Application:** [https://unitverse-universal-unit-converter-brown.vercel.app/](https://unitverse-universal-unit-converter-brown.vercel.app/)

UNITVERSE is a fast, mathematically accurate, privacy-first universal unit conversion platform built with React, TypeScript, and Tailwind CSS. Every conversion formula, input validation check, history log, and saved favourite runs **100% locally in your browser**—with zero backend servers, zero external APIs, and zero telemetry.

---

## Live Demo

Try UNITVERSE directly in your browser:

**[https://unitverse-universal-unit-converter-brown.vercel.app/](https://unitverse-universal-unit-converter-brown.vercel.app/)**

---

## Key Features

- **Fresh-Start Workspace**: Every new user begins with clean, empty inputs and unpopulated local history/favourites—no pre-filled sample calculations or leftover state.
- **Instant Client-Side Conversion Engine**: Calculates results in real time as you type, switch units, swap directions, or adjust precision—no "Convert" button required.
- **8 Comprehensive Measurement Categories**: Supports **76 units** across Length, Weight & Mass, Temperature, Speed, Area, Volume, Time, and Digital Storage.
- **Full-Precision Math & Smart Formatting**: Performs base-unit and offset calculations at full IEEE-754 floating-point precision, strips binary representation noise, formats results with `Intl.NumberFormat`, and switches cleanly to scientific notation for extreme magnitudes.
- **Configurable Precision**: Choose between **Automatic** mode or fixed **2, 4, 6, or 8 decimal places**.
- **All-Category Equivalents Table**: Instantly preview what your entered value equals across every unit in the active category and click any row to set it as your target unit.
- **One-Click Unit Swap**: Exchange source and target units while preserving your input value and recalculating immediately.
- **Robust Input Validation**: Validates empty states, grouped thousands separators, scientific notation (`1.5e4`), non-finite bounds, negative physical quantities, and absolute-zero thermal limits (`−273.15 °C`, `−459.67 °F`, `0 K`).
- **Conversion History**: Automatically records settled conversions in `LocalStorage` without keystroke spam. Search, filter by category, sort newest/oldest, copy, delete, or restore any past conversion into the workspace.
- **Favourite Unit Pairs**: Save frequently used unit pairs, assign custom names, rename them inline, filter by category, and launch quick conversions with one click.
- **Light & Dark Themes**: Accessible dual-theme interface with persistent user preferences and zero flash on reload.
- **Responsive Design**: Tailored layouts for desktop (category sidebar + workspace), tablet, and mobile viewports.

---

## Supported Categories & Mathematical Standards

| Category | Base Unit | Units Supported | Standards & Assumptions |
| --- | --- | --- | --- |
| **Length** | Meter (`m`) | `nm`, `µm`, `mm`, `cm`, `m`, `km`, `in`, `ft`, `yd`, `mi`, `nmi` | Exact SI prefixes and international definitions (`1 in = 0.0254 m`, `1 mi = 1,609.344 m`, `1 nmi = 1,852 m`) |
| **Weight & Mass** | Kilogram (`kg`) | `µg`, `mg`, `g`, `kg`, `t`, `oz`, `lb`, `st`, `US ton`, `long ton` | Strictly mass units (`1 lb = 0.45359237 kg`); distinct from force units |
| **Temperature** | Celsius (`°C`) | `°C`, `°F`, `K` | Dedicated offset formulas (`°F = (°C × 9/5) + 32`, `K = °C + 273.15`) with absolute-zero validation |
| **Speed** | Meter per second (`m/s`) | `m/s`, `km/h`, `mph`, `ft/s`, `kn`, `cm/s` | `1 m/s = 3.6 km/h`, `1 mph = 0.44704 m/s`, `1 kn = 1,852/3,600 m/s` |
| **Area** | Square Meter (`m²`) | `mm²`, `cm²`, `m²`, `km²`, `ha`, `ac`, `in²`, `ft²`, `yd²`, `mi²` | Derived from exact linear factors (`1 ha = 10,000 m²`, `1 ac = 4,046.8564224 m²`) |
| **Volume** | Cubic Meter (`m³`) | `mm³`, `cm³`, `mL`, `L`, `m³`, `US tsp`, `US tbsp`, `US fl oz`, `US cup`, `US pt`, `US qt`, `US gal`, `in³`, `ft³` | Explicitly uses **US Customary** liquid definitions (`1 US gal = 3.785411784 L`) |
| **Time** | Second (`s`) | `ms`, `s`, `min`, `h`, `d`, `wk`, `mo`, `yr` | `mo` and `yr` represent average Gregorian durations (`1 avg yr = 365.2425 days`; `1 avg mo = 1/12 avg yr`) |
| **Digital Storage** | Byte (`B`) | `b`, `B`, `Kb`, `Mb`, `Gb`, `Tb`, `KB`, `MB`, `GB`, `TB`, `KiB`, `MiB`, `GiB`, `TiB` | Strictly separates **SI Decimal** (`1 KB = 1,000 B`) from **IEC Binary** (`1 KiB = 1,024 B`) and bits (`1 B = 8 b`) |

---

## Tech Stack

- **Frontend:** React 19, TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Formatting & Persistence:** Browser `Intl.NumberFormat` & `LocalStorage`

---

## Project Architecture

```text
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx                         # Root application state & view orchestration
    ├── index.css                       # Tailwind v4 setup & dark custom variant
    ├── main.tsx                        # React entry point
    ├── components/                     # Modular UI components
    │   ├── AboutPanel.tsx              # Methodology reference & local data management
    │   ├── CategoryCard.tsx            # Dashboard category card
    │   ├── CategorySelector.tsx        # Responsive mobile/tablet category switcher
    │   ├── ConfirmationModal.tsx       # Accessible confirmation dialog
    │   ├── ConversionCard.tsx          # Primary conversion workspace
    │   ├── ConversionResult.tsx        # Formatted result & copy controls
    │   ├── Dashboard.tsx               # Home dashboard & Quick Start Converter
    │   ├── FavouriteCard.tsx           # Saved pair card with inline rename
    │   ├── FavouritePanel.tsx          # Favourites manager & creator
    │   ├── HistoryItem.tsx             # History table row
    │   ├── HistoryPanel.tsx            # Searchable/filterable conversion history
    │   ├── Navbar.tsx                  # Top navigation bar
    │   ├── PrecisionSelector.tsx       # Decimal precision segmented control
    │   ├── Sidebar.tsx                 # Desktop category navigation sidebar
    │   ├── SwapButton.tsx              # Source/target unit swap button
    │   ├── ThemeToggle.tsx             # Light/dark mode toggle
    │   ├── ToastNotification.tsx       # Feedback toast notifications
    │   ├── UnitComparisonTable.tsx     # Live all-unit equivalents table
    │   ├── UnitSelector.tsx            # Accessible unit dropdown
    │   └── ValueInput.tsx              # Tabular numeric input with validation
    ├── converters/                     # Category unit definitions & factors
    │   ├── areaConverter.ts
    │   ├── digitalStorageConverter.ts
    │   ├── lengthConverter.ts
    │   ├── massConverter.ts
    │   ├── speedConverter.ts
    │   ├── temperatureConverter.ts
    │   ├── timeConverter.ts
    │   └── volumeConverter.ts
    ├── engine/                         # Core calculation & formatting engine
    │   ├── conversionEngine.ts
    │   ├── conversionValidation.ts
    │   ├── resultFormatter.ts
    │   └── unitRegistry.ts
    ├── hooks/                          # Stateful React hooks
    │   ├── useConverter.ts
    │   ├── useFavourites.ts
    │   ├── useHistory.ts
    │   ├── useLocalStorage.ts
    │   └── useTheme.ts
    ├── types/                          # TypeScript domain models
    │   ├── category.ts
    │   ├── conversion.ts
    │   ├── favourite.ts
    │   ├── settings.ts
    │   └── unit.ts
    └── utils/                          # Storage, formatting & icon utilities
        ├── categoryIcons.tsx
        ├── dateFormatter.ts
        ├── numberFormatter.ts
        ├── storageManager.ts
        └── uniqueId.ts
```

---

## Local Storage Keys & Privacy

UNITVERSE stores user data strictly inside the browser using three structured JSON keys, with per-record validation to protect against malformed entries:

| Key | Purpose |
| --- | --- |
| `unitverse_history` | Recent successful conversions (up to 200 entries) |
| `unitverse_favourites` | Saved unit conversion pairs and custom labels |
| `unitverse_settings` | Theme preference (`light` / `dark`) and decimal precision (`auto`, `2`, `4`, `6`, `8`) |

Users can clear history, clear favourites, reset preferences, or wipe all local data at any time from the **About** page. Because all data remains on-device, saved records do not sync across different browsers or devices.

---

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm `>= 9`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd unitverse

# 2. Install dependencies
npm install

# 3. Start the development server (runs on port 3000)
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the built production bundle locally |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Deployment

UNITVERSE is a static Single-Page Application (SPA) with no backend runtime requirements and deploys directly to **Vercel**, Netlify, Cloudflare Pages, or any static host:

- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Live deployment: **[https://unitverse-universal-unit-converter-brown.vercel.app/](https://unitverse-universal-unit-converter-brown.vercel.app/)**
