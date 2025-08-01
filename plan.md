### Project Vision

To create a fully interactive, web-based operating system that perfectly mirrors the user interface and experience of Ubuntu 24. This project, "Webuntu," aims to be a high-fidelity clone, providing users with a familiar and intuitive desktop environment directly in their browser. It will serve as a showcase of what's possible with modern web technologies like React, Next.js, and Tailwind CSS, while also being a functional and enjoyable tool.

### Plan Executed So Far

*   **Phase 1: Foundation and Core UI**
    *   Set up a Next.js project with TypeScript and Tailwind CSS.
    *   Cleaned the initial project boilerplate.
    *   Created the core UI components: `Desktop`, `Dock`, and `TopBar`.
    *   Styled these components to provide a basic resemblance to the Ubuntu desktop.

*   **Phase 2: Window Management**
    *   Created a reusable `Window` component.
    *   Implemented a window management system using React's Context API (`WindowContext`).
    *   Enabled opening windows by clicking icons on the dock.
    *   Added drag-and-drop functionality to the windows using `react-draggable`.
    *   Implemented a z-index based focus system to bring clicked windows to the front.

### Future Detailed Plan

*   **Phase 3: UI/UX Refinement & Core Applications**
    *   **UI Overhaul for Pixel-Perfect Accuracy:**
        *   **Top Bar:** Replicate the exact styling of the Ubuntu 24 top bar, including the "Activities" button, centered clock/calendar, and system status icons (network, volume, power). Add dropdown menus for these icons.
        *   **Dock:** Refine the dock's appearance with the correct transparency, icon spacing, and hover effects. Add the "Show Applications" grid icon at the bottom. Implement the running app indicator dots.
        *   **Windows:** Overhaul the `Window` component to match the Yaru theme precisely. This includes accurate header bar height, button styling (including hover and active states for minimize, maximize, close), rounded corners, and shadows.
    *   **Application Development:**
        *   **Settings App:** Create a `src/apps/Settings.tsx` component. The UI will be a faithful replica of the Ubuntu Settings app, starting with the "Appearance" section. Users will be able to switch between light and dark modes and change the accent color.
        *   **Terminal App:** Create `src/apps/Terminal.tsx`. This will be a more advanced terminal emulator that can handle a wider range of mock commands and display output in a styled, monospaced font.
        *   **File Explorer (Nautilus Clone):** Create `src/apps/Files.tsx`. This will be a visual file explorer that interacts with a virtual file system. It will feature a sidebar with common locations (Home, Desktop, Documents) and a main view for displaying files and folders as icons.

*   **Phase 4: Advanced Functionality**
    *   **Virtual File System:** Implement a more robust virtual file system using a client-side solution like IndexedDB. This will allow for file creation, deletion, and persistence across sessions.
    *   **Right-Click Context Menus:** Implement custom context menus for the desktop and within applications, providing common actions like "New Folder," "Open in Terminal," etc.
    *   **Desktop Icons:** Allow users to have icons for files and applications directly on the desktop.

*   **Phase 5: Final Polish & Deployment**
    *   **Performance Optimization:** Profile the application and optimize for smooth performance, especially with multiple windows open.
    *   **Accessibility:** Ensure the application is accessible by following ARIA guidelines.
    *   **Deployment:** Deploy the final application to a platform like Vercel or Netlify.
