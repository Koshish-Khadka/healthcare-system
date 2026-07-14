/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import Link from "next/link";
import { RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

const StatSummary = ({ data, total }: { data: any; total: number }) => {
  const dataInfo = [
    {
      name: "Total",
      count: total,
      fill: "White",
    },
    {
      name: "Appointments",
      count: data?.SCHEDULED || 10,
      fill: "#000000",
    },
    {
      name: "Completed",
      count: data?.COMPLETED || 20,
      fill: "#2563eb",
    },
  ];

  const appointment = dataInfo[1].count;
  const consultation = dataInfo[2].count;

  return (
    <div className="w-full h-full p-4 bg-white rounded-xl">
      <div className="flex justify-between items-center">
        <p>Summary</p>
        <Button variant={"outline"} size="sm" className="font-normal text-xs">
          <Link href="/record/appointments">See details</Link>
        </Button>
      </div>
      {/* chart */}
      <div className="relative w-full h-62">
        <ResponsiveContainer>
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="40%"
            outerRadius="100%"
            barSize={42}
            data={dataInfo}
          >
            <RadialBar background dataKey="count" />
          </RadialBarChart>
        </ResponsiveContainer>
        <Users
          size={30}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>

      <div className="flex justify-center gap-16">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#000000] rounded-xl" />
            <h1 className="font-bold">
              {appointment.toLocaleString("en-US", {
                maximumFractionDigits: 0,
              })}
            </h1>
          </div>
          <h2 className="text-xs text-gray-400">
            {dataInfo[1].name}(
            {((appointment / (appointment + consultation)) * 100).toFixed(0)})
          </h2>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#2563eb] rounded-xl" />
            <h1 className="font-bold">
              {consultation.toLocaleString("en-US", {
                maximumFractionDigits: 0,
              })}
            </h1>
          </div>

          <h2 className="text-xs text-gray-400">
            {dataInfo[2].name}(
            {((consultation / (appointment + consultation)) * 100).toFixed(0)})
          </h2>
        </div>
      </div>
    </div>
  );
};

export default StatSummary;
