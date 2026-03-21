"use client";

import { useState, useEffect } from "react";
import { Achievement } from "../_types/achievement";

const STORAGE_KEY = "minecraft_achievements_v1";

const defaultAchievements: Achievement[] = [
  {
    id: "root",
    title: "Minecraft",
    description: "The heart and story of the game.",
    parentId: null,
    icon: "🌍",
    completed: false,
  },
  {
    id: "stone_age",
    title: "Stone Age",
    description: "Mine stone with your new pickaxe.",
    parentId: "root",
    icon: "⛏️",
    completed: false,
  },
];

export function useAchievements() {
  const [achievements, setAchievements] =
    useState<Achievement[]>(defaultAchievements);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        try {
          setAchievements(JSON.parse(storedData));
        } catch (error) {
          console.error("Failed to parse achievements from storage.", error);
        }
      }
      setIsLoaded(true);
    }, 0);

    return () => clearTimeout(initTimer);
  }, []);

  const addAchievement = (node: Achievement) => {
    setAchievements((prev) => {
      const updatedAchievements = [...prev, node];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAchievements));
      return updatedAchievements;
    });
  };

  const toggleCompletion = (id: string) => {
    setAchievements((prev) => {
      const updatedAchievements = prev.map((achievement) => {
        if (achievement.id === id) {
          const newCompleted = !achievement.completed;
          return { ...achievement, completed: newCompleted };
        }
        return achievement;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAchievements));
      return updatedAchievements;
    });
  };

  return {
    achievements,
    addAchievement,
    toggleCompletion,
    isLoaded,
  };
}
