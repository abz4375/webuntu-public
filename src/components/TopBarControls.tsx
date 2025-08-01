"use client";

import { Wifi, Volume2, Power } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TopBarControls() {
  return (
    <div className="flex items-center space-x-2 ml-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1 rounded hover:bg-white hover:bg-opacity-10 focus:outline-none">
            <Wifi size={16} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Wi-Fi Settings</DropdownMenuItem>
          <DropdownMenuItem>Turn Off Wi-Fi</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1 rounded hover:bg-white hover:bg-opacity-10 focus:outline-none">
            <Volume2 size={16} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Sound Settings</DropdownMenuItem>
          <DropdownMenuItem>Mute</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1 rounded hover:bg-white hover:bg-opacity-10 focus:outline-none">
            <Power size={16} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Power Off</DropdownMenuItem>
          <DropdownMenuItem>Restart</DropdownMenuItem>
          <DropdownMenuItem>Lock</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}