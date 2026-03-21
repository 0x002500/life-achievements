"use client";

import React, { useState } from "react";
import { Achievement } from "./_types/achievement";
import TreeCanvas from "./_components/TreeCanvas";
import AddNodeModal from "./_components/AddNodeModal";
import { useAchievements } from "./_hooks/useAchievements";

export default function AdvancementsPage() {
  // Pull our state and functions from the custom hook
  const { achievements, addAchievement, toggleCompletion, isLoaded } = useAchievements();

  // UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedParentId, setSelectedParentId] = useState<string | null>(null);

  const openAddModal = (parentId: string) => {
    setSelectedParentId(parentId);
    setIsModalOpen(true);
  };

  const handleAddNode = (newNode: Achievement) => {
    addAchievement(newNode);
    setIsModalOpen(false);
  };

  // Prevent UI flashing or hydration errors while reading localStorage
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-black/80 flex items-center justify-center p-8 font-sans">
        <p className="text-white text-xl font-bold">
          Loading Generating World...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black/80 flex items-center justify-center p-8 font-sans">
      {/* Main Minecraft GUI Window */}
      <div className="w-full max-w-6xl h-[80vh] bg-[#c6c6c6] border-4 border-t-[#ffffff] border-l-[#ffffff] border-b-[#555555] border-r-[#555555] flex flex-col shadow-2xl">
        {/* Header Title */}
        <div className="px-4 py-2 bg-[#c6c6c6]">
          <h1 className="text-xl font-bold text-[#333333]">Advancements</h1>
        </div>

        {/* Inner Canvas Area (The deep border) */}
        <div className="flex-1 m-4 mt-0 border-4 border-t-[#555555] border-l-[#555555] border-b-[#ffffff] border-r-[#ffffff] relative">
          <TreeCanvas
            achievements={achievements}
            onOpenAddModal={openAddModal}
            onToggleCompletion={toggleCompletion}
          />
        </div>
      </div>

      {/* Render Modal if open */}
      {isModalOpen && (
        <AddNodeModal
          parentId={selectedParentId}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddNode}
        />
      )}
    </div>
  );
}
