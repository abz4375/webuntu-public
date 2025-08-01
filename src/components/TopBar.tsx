"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import TopBarControls from "./TopBarControls";

export default function TopBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full bg-aubergine-500 text-white h-7 flex items-center px-2 text-sm z-50"
    >
      <div className="flex items-center">
        <div className="font-bold px-2 py-0.5 rounded hover:bg-white hover:bg-opacity-10 cursor-pointer">
          Activities
        </div>
        <div className="px-2 py-0.5 rounded hover:bg-white hover:bg-opacity-10 cursor-pointer ml-2">
          App Menu
        </div>
      </div>

      <div className="flex-grow"></div>

      <div className="flex items-center">
        <Popover>
          <PopoverTrigger asChild>
            <div className="px-2 py-0.5 rounded hover:bg-white hover:bg-opacity-10 cursor-pointer">
              {format(time, "E MMM d HH:mm")}
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Calendar</h4>
                <p className="text-sm text-muted-foreground">
                  A calendar view will be here.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Notifications</h4>
                <p className="text-sm text-muted-foreground">
                  Notifications will be listed here.
                </p>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <TopBarControls />
      </div>
    </div>
  );
}
