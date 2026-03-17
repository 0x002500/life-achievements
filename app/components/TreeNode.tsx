"use client";
import React from "react";
import { Achievement } from "../types/achievement";

interface TreeNodeProps {
  node: Achievement;
  allNodes: Achievement[];
  onOpenAddModal: (parentId: string) => void;
}

export default function TreeNode({
  node,
  allNodes,
  onOpenAddModal,
}: TreeNodeProps) {
  const children = allNodes.filter((a) => a.parentId === node.id);

  return (
    <div className="flex flex-row items-center">
      {/* The OreUI Node Box */}
      <div className="relative flex items-center w-64 p-3 mr-4 bg-[#3c3c3c] border-[3px] border-t-[#5c5c5c] border-l-[#5c5c5c] border-b-[#1e1e1e] border-r-[#1e1e1e] shadow-lg group hover:bg-[#4a4a4a] transition-colors">
        <div className="flex items-center justify-center w-12 h-12 text-2xl bg-[#2b2b2b] border-2 border-t-[#1e1e1e] border-l-[#1e1e1e] border-b-[#5c5c5c] border-r-[#5c5c5c]">
          {node.icon}
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-[#fcfcfc] font-bold text-sm leading-tight drop-shadow-md cursor-default">
            {node.title}
          </h3>
          <p className="text-[#a0a0a0] text-xs mt-1 leading-tight cursor-default">
            {node.description}
          </p>
        </div>
        <button
          onClick={() => onOpenAddModal(node.id)}
          className="absolute -right-3 -bottom-3 hidden group-hover:flex items-center justify-center w-8 h-8 bg-[#3c8527] text-white font-bold border-2 border-t-[#54a83b] border-l-[#54a83b] border-b-[#224f15] border-r-[#224f15] hover:bg-[#459c2d]"
          title="Add Child"
        >
          +
        </button>
      </div>

      {/* Recursive Children Rendering */}
      {children.length > 0 && (
        <div className="flex flex-col gap-6 pl-4 relative">
          <div className="absolute left-0 top-1/2 h-0.5 w-4 bg-[#5c5c5c] -translate-y-1/2"></div>
          {children.length > 1 && (
            <div className="absolute left-4 top-1/2 h-[calc(100%-3rem)] w-0.5 bg-[#5c5c5c] -translate-y-1/2"></div>
          )}
          {children.map((child) => (
            <div key={child.id} className="relative pl-4">
              <div className="absolute left-0 top-1/2 h-0.5 w-4 bg-[#5c5c5c] -translate-y-1/2"></div>
              <TreeNode
                node={child}
                allNodes={allNodes}
                onOpenAddModal={onOpenAddModal}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
