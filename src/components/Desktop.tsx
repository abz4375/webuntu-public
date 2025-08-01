"use client";

import { useWindows } from "@/context/WindowContext";
import Window from "./Window";
import Settings from "@/apps/Settings";
import Terminal from "@/apps/Terminal";
import TopBar from "./TopBar";
import Dock from "./Dock";

const appMap: { [key: string]: React.ComponentType } = {
  settings: Settings,
  terminal: Terminal,
};

export default function Desktop() {
  const { windows, dispatch } = useWindows();

  return (
    <main className="fixed top-0 left-0 w-full h-full bg-[#5E2750] flex flex-col">
      <TopBar />
      <div className="flex flex-1">
        <Dock />
        <div className="relative flex-1 pointer-events-none">
          {windows.map((win) => {
            const AppComponent = appMap[win.id];
            return (
              <div key={win.id} className="pointer-events-auto">
                <Window
                  title={win.title}
                  zIndex={win.zIndex}
                  position={win.position}
                  onDrag={(pos: { x: number; y: number }) =>
                    dispatch({
                      type: "MOVE",
                      payload: { id: win.id, position: pos },
                    })
                  }
                  onFocus={() =>
                    dispatch({ type: "FOCUS", payload: { id: win.id } })
                  }
                >
                  {AppComponent ? <AppComponent /> : <div>App not found</div>}
                </Window>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
