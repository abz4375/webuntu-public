import React, { useRef } from "react";
import Draggable, { DraggableData, DraggableEvent } from "react-draggable";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Minus, Square, X } from "lucide-react";

interface WindowProps {
  title: string;
  children: React.ReactNode;
  zIndex: number;
  active?: boolean;
  modal?: boolean;
  position: { x: number; y: number };
  onDrag: (position: { x: number; y: number; }) => void;
  onFocus: () => void;
}

const Window: React.FC<WindowProps> = ({
  title,
  children,
  zIndex,
  active = false,
  modal = false,
  position,
  onDrag,
  onFocus,
}) => {
  const nodeRef = useRef(null);

  const handleDrag = (e: DraggableEvent, data: DraggableData) => {
    onDrag({ x: data.x, y: data.y });
  };

  const shadowClass = modal
    ? "shadow-[0_8px_24px_#00000047]"
    : active
    ? "shadow-[0_4px_12px_#0000002E]"
    : "shadow-[0_2px_4px_#00000014]";

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".handle"
      position={position}
      onStop={handleDrag}
      bounds="parent"
    >
      <Card
        ref={nodeRef}
        className={`absolute flex flex-col border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${shadowClass}`}
        style={{ zIndex, width: 600, height: 400 }}
        onClick={onFocus}
      >
        <CardHeader className="handle bg-muted/50 text-foreground h-[38px] flex flex-row justify-between items-center cursor-move rounded-t-lg px-4 py-2 border-b">
          <h2 className="font-semibold text-sm">{title}</h2>
          <div className="flex space-x-1">
            <button className="w-6 h-6 flex items-center justify-center rounded-sm hover:bg-muted transition-colors">
              <Minus size={14} />
            </button>
            <button className="w-6 h-6 flex items-center justify-center rounded-sm hover:bg-muted transition-colors">
              <Square size={12} />
            </button>
            <button className="w-6 h-6 flex items-center justify-center rounded-sm hover:bg-destructive hover:text-destructive-foreground transition-colors">
              <X size={14} />
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-0 flex-grow overflow-hidden rounded-b-lg">
          {children}
        </CardContent>
      </Card>
    </Draggable>
  );
};

export default Window;
