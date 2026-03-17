"use client";
import React, { useState } from "react";
import { Achievement } from "./types/achievement";
import TreeCanvas from "./components/TreeCanvas";
import AddNodeModal from "./components/AddNodeModal";

const initialAchievements: Achievement[] = [
  {
    id: "root",
    title: "Minecraft",
    description: "The heart and story of the game.",
    parentId: null,
    icon: "🌍",
  },
  {
    id: "stone_age",
    title: "Stone Age",
    description: "Mine stone with your new pickaxe.",
    parentId: "root",
    icon: "⛏️",
  },
];

export default function AdvancementsPage() {
  const [achievements, setAchievements] =
    useState<Achievement[]>(initialAchievements);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedParentId, setSelectedParentId] = useState<string | null>(null);

  const openAddModal = (parentId: string) => {
    setSelectedParentId(parentId);
    setIsModalOpen(true);
  };

  const handleAddNode = (newNode: Achievement) => {
    setAchievements([...achievements, newNode]);
    setIsModalOpen(false);
  };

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
