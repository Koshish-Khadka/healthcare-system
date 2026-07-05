"use client";

import { UserButton } from "@clerk/nextjs";
import { Bell } from "lucide-react";

const Dashnav = () => {
  const role = "doctor";
  return (
    <div className="flex justify-between items-center px-4 py-3 rounded-md bg-card">
      <h2>{role} name</h2>
      <div className="flex gap-x-4">
        <Bell />
        <UserButton />
      </div>
    </div>
  );
};

export default Dashnav;
