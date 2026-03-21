"use client";
import React, { useState, useRef } from "react";
import TreeNode from "./TreeNode";
import { Achievement } from "../_types/achievement";

interface TreeCanvasProps {
  achievements: Achievement[];
  onOpenAddModal: (parentId: string) => void;
  onToggleCompletion: (id: string) => void;
}

export default function TreeCanvas({
  achievements,
  onOpenAddModal,
  onToggleCompletion,
}: TreeCanvasProps) {
  const rootNodes = achievements.filter((a) => a.parentId === null);

  // State for dragging/panning the canvas
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#222] cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      // Simple CSS pattern to simulate a repeating stone/dirt texture background
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, #1f1f1f 25%, transparent 25%, transparent 75%, #1f1f1f 75%, #1f1f1f), repeating-linear-gradient(45deg, #1f1f1f 25%, #1a1a1a 25%, #1a1a1a 75%, #1f1f1f 75%, #1f1f1f)`,
        backgroundPosition: `0 0, 10px 10px`,
        backgroundSize: `20px 20px`,
      }}
    >
      {/* The Pannable Container */}
      <div
        className="absolute top-1/2 left-1/2 transition-transform duration-75 ease-out"
        style={{
          transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px))`,
        }}
      >
        <div className="flex justify-center">
          {rootNodes.map((rootNode) => (
            <TreeNode
              key={rootNode.id}
              node={rootNode}
              allNodes={achievements}
              onOpenAddModal={onOpenAddModal}
              onToggleCompletion={onToggleCompletion}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
