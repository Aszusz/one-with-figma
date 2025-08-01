# One-with-Figma Plugin

A modern Figma plugin built with React, TypeScript, and a custom Redux implementation for type-safe state management and plugin-UI communication.

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- Figma desktop app

### Development

```bash
# Clone and install
git clone <repository-url>
cd one-with-figma
npm install

# Start development
npm run dev

# Build for production
npm run build
```

Creates `dist/code.js` (plugin code) and `dist/index.html` (UI bundle).

### Available Commands

| Command          | Description                 |
| ---------------- | --------------------------- |
| `npm run dev`    | Development mode with watch |
| `npm run build`  | Build for production        |
| `npm run lint`   | Run ESLint                  |
| `npm run format` | Run Prettier                |
| `npm test`       | Run tests with Vitest       |

## 🏗️ Architecture

### Project Structure

```
src/
  ├── __test__/
  │   ├── plugin.test.ts
  │   └── test-utils.ts
  ├── common/
  │   └── plugin-message.ts
  ├── lib/
  ├── main/
  │   └── code.ts
  └── ui/
      ├── components/
      │   └── App.tsx
      ├── core/
      │   ├── actions.ts
      │   ├── reducer.ts
      │   ├── selectors.ts
      │   └── state.ts
      ├── shell/
      │   └── messaging-md.ts
      ├── index.css
      ├── main.tsx
      └── vite-env.d.ts
```

### Core Features

**Strict Type System**: Constrained type system (`StrictData`) allowing only serializable values with discriminated unions for type-safe message passing.

**Custom Redux**: Minimal, type-safe Redux with store creation, React hooks (`useSelector`, `useDispatch`), and middleware support.

**Plugin-UI Communication**: Bidirectional messaging using discriminated unions:

- UI → Plugin: `plugin-ui/get-selection`, `plugin-ui/deselect`
- Plugin → UI: `plugin-main/selection-ids`

### Data Flow

```
User Action → Redux Action → Messaging Middleware → Plugin Message → Figma API
                                                                        ↓
Redux Store ← Redux Action ← UI Message ← Plugin Response ← Selection Data
```

1. User clicks button → Redux action dispatched
2. Messaging middleware sends message to plugin
3. Plugin queries Figma API and responds
4. Messaging middleware receives message and sends Redux action
5. Redux store updates
6. Components re-render with new data

## 🛠️ Build System

Dual build system optimized for Figma:

- **UI Build (Vite)**: React + TypeScript + Tailwind → single HTML file
- **Plugin Build (esbuild)**: Fast Figma plugin code compilation

Key tools:

- **vite-plugin-singlefile**: Bundles all assets into single HTML (Figma requirement)
- **@figma/plugin-typings**: Official Figma API types

## 🧪 Testing

Uses **Vitest** for fast, Vite-native testing with integration tests covering the full UI → Plugin → UI flow:

## 🚀 Deployment

1. Build: `npm run build`
2. In Figma: Plugins → Development → Import plugin from manifest
3. Select `manifest.json` from project root

## 💡 Tech Stack

- **React** + **TypeScript** - UI with full type safety
- **Tailwind CSS** - Utility-first styling
- **Vite** + **Vitest** - Fast build and testing
- **Custom Redux** - Lightweight state management
- **esbuild** - Fast plugin compilation
