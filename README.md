# AI Voice Agent

AI voice agent powered by ElevenLabs.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## Project Structure

```
src/
├── app/
│   ├── app/           # /app route (voice agent interface)
│   │   └── page.tsx
│   ├── globals.css    # Global styles with Tailwind
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Homepage
└── components/        # Reusable components (future)
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/LennyInTech/AI-voice-agent.git
   cd AI-voice-agent
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command         | Description                              |
|-----------------|------------------------------------------|
| `npm run dev`   | Start development server                 |
| `npm run build` | Build for production                     |
| `npm run start` | Start production server                  |
| `npm run lint`  | Run ESLint                               |

## License

MIT
