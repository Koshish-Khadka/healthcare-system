"use client";

import { Bell, User } from "lucide-react";

const Dashnav = () => {
  const role = "doctor";
  return (
    <div className="flex justify-between items-center  px-4 py-3 rounded-md bg-white">
      <h2>{role} name</h2>
      <div className="flex gap-x-4">
        <Bell />
        <User />
      </div>
    </div>
  );
};

export default Dashnav;
