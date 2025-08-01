"use client";

import { useWindows } from "@/context/WindowContext";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Dock() {
  const { windows, dispatch } = useWindows();

  const openApp = (id: string, title: string) => {
    dispatch({ type: "OPEN", payload: { id, title } });
  };

  const isRunning = (id: string) => {
    return windows.some((win) => win.id === id);
  };

  return (
    <TooltipProvider>
      <div className="fixed top-8 left-0 h-[calc(100%-32px)] bg-ubuntu-dock w-[64px] flex flex-col items-center justify-between py-3 z-50">
        <div className="flex flex-col items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => {
                  console.log("Terminal button clicked");
                  openApp("terminal", "Terminal");
                }}
                className="w-12 h-12 bg-transparent rounded-lg relative flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Image
                  src="/globe.svg"
                  alt="Terminal"
                  width={48}
                  height={48}
                />
                {isRunning("terminal") && (
                  <div className="absolute bottom-0 h-[2px] w-full bg-ubuntu-orange"></div>
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Terminal</p>
            </TooltipContent>
          </Tooltip>
          
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => {
                  console.log("Settings button clicked");
                  openApp("settings", "Settings");
                }}
                className="w-12 h-12 bg-transparent rounded-lg relative flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Image src="/file.svg" alt="Settings" width={48} height={48} />
                {isRunning("settings") && (
                  <div className="absolute bottom-0 h-[2px] w-full bg-ubuntu-orange"></div>
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>
        </div>
        
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="w-12 h-12 bg-transparent rounded-lg flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
              <div className="w-8 h-8 grid grid-cols-3 gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-white/50 rounded-full"
                  ></div>
                ))}
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Show Applications</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
