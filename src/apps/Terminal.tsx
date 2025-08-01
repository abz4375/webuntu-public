"use client";

import { useState, useRef, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Terminal() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "WebUbuntu Terminal v1.0",
    "Type 'help' for available commands.",
    ""
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const newOutput = [...output, `$ ${input}`];
      let commandOutput = "";

      switch (input.toLowerCase().trim()) {
        case "help":
          commandOutput = "Available commands:\n  help     - Show this help message\n  clear    - Clear the terminal\n  echo     - Echo text back\n  whoami   - Show current user\n  date     - Show current date\n  ls       - List directory contents";
          break;
        case "clear":
          setOutput([
            "WebUbuntu Terminal v1.0",
            "Type 'help' for available commands.",
            ""
          ]);
          setInput("");
          return;
        case "whoami":
          commandOutput = "webubuntu-user";
          break;
        case "date":
          commandOutput = new Date().toString();
          break;
        case "ls":
          commandOutput = "Desktop  Documents  Downloads  Pictures  Videos";
          break;
        default:
          if (input.toLowerCase().startsWith("echo ")) {
            commandOutput = input.substring(5);
          } else if (input.trim() === "") {
            commandOutput = "";
          } else {
            commandOutput = `bash: ${input}: command not found`;
          }
      }
      
      const finalOutput = commandOutput ? [...newOutput, commandOutput, ""] : [...newOutput, ""];
      setOutput(finalOutput);
      setInput("");
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom when output changes
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div
      className="w-full h-full bg-[#0D0D0D] text-white font-mono text-[11pt] tracking-[.005em] flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <ScrollArea className="flex-1 p-4">
        <div ref={scrollRef} className="space-y-1">
          {output.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
          <div className="flex items-center">
            <span className="text-white mr-2">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyDown}
              className="bg-transparent border-none outline-none w-full text-white font-mono caret-white"
              placeholder="Type a command..."
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
