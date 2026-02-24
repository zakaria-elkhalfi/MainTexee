# MenTex AI Rules & Tech Stack

## Tech Stack
- **Frontend Framework**: React with TypeScript (Vite-based) for a robust, type-safe UI.
- **Styling**: Tailwind CSS for utility-first, responsive design.
- **UI Components**: Shadcn/UI (built on Radix UI) for accessible and beautiful components.
- **Icons**: Lucide React for a consistent and modern icon set.
- **Realtime Database**: Firebase Realtime Database for live tracking, chat, and mission updates.
- **Backend**: Node.js with Express for API endpoints and Discord integration.
- **Bot**: Discord.js for the support bot and automated notifications.
- **Routing**: React Router for seamless client-side navigation.

## Coding Rules & Guidelines

### 1. Component Architecture
- **Small & Focused**: Every component should do one thing well. Aim for under 100 lines per file.
- **File Structure**: Components go in `src/components/`, pages in `src/pages/`.
- **Naming**: Use PascalCase for components (e.g., `MissionCard.tsx`) and camelCase for hooks/utilities.

### 2. Styling & UI
- **Tailwind Only**: Avoid writing custom CSS in `.css` files. Use Tailwind utility classes for all styling.
- **Shadcn/UI**: Prioritize using existing Shadcn components (Buttons, Dialogs, Inputs) before building from scratch.
- **Responsive Design**: Always use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`) to ensure mobile-first compatibility.

### 3. State & Data
- **Firebase Integration**: Use Firebase listeners (`onValue`) for realtime updates in missions and chats.
- **Hooks**: Use custom hooks for complex logic (e.g., `useMissionStatus`, `useAuth`).
- **Toasts**: Use `react-hot-toast` or Shadcn Toasts for user feedback instead of native alerts.

### 4. Icons
- **Lucide React**: Exclusively use `lucide-react` for all icons. Do not use FontAwesome or other icon libraries.

### 5. Backend & Bot
- **Separation of Concerns**: Keep the Express server (`server.js`) and Discord bot (`bot.js`) logic distinct but communicative via shared Firebase data.
- **Environment Variables**: Never hardcode API keys or tokens; use `.env` files.