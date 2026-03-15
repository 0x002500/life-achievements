"use client";
import React, { useState } from "react";
import { Achievement } from "../types/achievement";

interface AddNodeModalProps {
  parentId: string | null;
  onClose: () => void;
  onAdd: (node: Achievement) => void;
}

export default function AddNodeModal({
  parentId,
  onClose,
  onAdd,
}: AddNodeModalProps) {
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newIcon, setNewIcon] = useState("📦");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAdd({
      id: Math.random().toString(36).substring(2, 9),
      title: newTitle,
      description: newDesc,
      parentId,
      icon: newIcon,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-[#48494a] border-[3px] border-t-[#6b6c6d] border-l-[#6b6c6d] border-b-[#2a2b2c] border-r-[#2a2b2c] w-full max-w-md p-6 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-[#fcfcfc]">
          New Advancement
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm text-[#c6c6c6] mb-1">Title</label>
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-[#1e1e1e] border-[2px] border-t-[#111111] border-l-[#111111] border-b-[#3c3c3c] border-r-[#3c3c3c] text-white p-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-[#c6c6c6] mb-1">
              Description
            </label>
            <input
              type="text"
              required
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full bg-[#1e1e1e] border-[2px] border-t-[#111111] border-l-[#111111] border-b-[#3c3c3c] border-r-[#3c3c3c] text-white p-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-[#c6c6c6] mb-1">
              Icon (Emoji)
            </label>
            <input
              type="text"
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="w-16 bg-[#1e1e1e] border-[2px] border-t-[#111111] border-l-[#111111] border-b-[#3c3c3c] border-r-[#3c3c3c] text-white p-2 focus:outline-none text-center text-xl"
              maxLength={2}
            />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#8b8b8b] text-white font-bold border-[2px] border-t-[#aaaaaa] border-l-[#aaaaaa] border-b-[#5c5c5c] border-r-[#5c5c5c] hover:bg-[#9b9b9b]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#3c8527] text-white font-bold border-[2px] border-t-[#54a83b] border-l-[#54a83b] border-b-[#224f15] border-r-[#224f15] hover:bg-[#459c2d]"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
