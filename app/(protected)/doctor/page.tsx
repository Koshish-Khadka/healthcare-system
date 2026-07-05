import React from "react";
import { Briefcase, BriefcaseBusiness, BriefcaseMedical } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashCard from "@/app/components/Dashboard/UI/DashCard";
import { AppointmentChart } from "@/app/components/Dashboard/shared/charts/AppointmentChart";
import AppointmentTable from "@/app/components/Dashboard/patient/appointment/AppointmentTable";

const DoctorDashboard = () => {
  const cardItems = [
    {
      id: 1,
      title: "Patients",
      desc: "Total patients",
      number: 11,
      className: "bg-blue-600/15",
      icon: Briefcase,
    },
    {
      id: 2,
      title: "Nurses",
      desc: "Total nurses",
      number: 12,
      icon: Briefcase,
      className: "bg-rose-600/15",
    },
    {
      id: 3,
      title: "Appointments",
      desc: "Total appointments",
      number: 115,
      className: "bg-yellow-600/15",
      icon: BriefcaseBusiness,
    },
    {
      id: 4,
      title: "Consultation",
      desc: "Total Consultation",
      number: 66,
      className: "bg-emerald-600/15",
      icon: BriefcaseMedical,
    },
  ];
  const data = [
    {
      name: "Jan",
      appointment: 18,
      completed: 12,
    },
    {
      name: "Feb",
      appointment: 25,
      completed: 20,
    },
    {
      name: "Mar",
      appointment: 32,
      completed: 28,
    },
    {
      name: "Apr",
      appointment: 28,
      completed: 22,
    },
    {
      name: "May",
      appointment: 40,
      completed: 35,
    },
    {
      name: "Jun",
      appointment: 36,
      completed: 30,
    },
  ];

  return (
    <div className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* LEFT */}
      <div className="lg:col-span-8 flex flex-col gap-6 min-w-0">
        <div className="bg-white rounded-xl p-4">
          <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
            <h1 className="text-lg sm:text-xl font-bold">Hello, Koshish</h1>
            <Button variant="outline" className="w-fit">
              View Profile
            </Button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
            {cardItems.map((items) => (
              <DashCard data={items} key={items.id} />
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl p-4 min-w-0 overflow-hidden">
          <AppointmentChart data={data} />
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl p-4 overflow-x-auto">
          <h1 className="text-md font-medium mb-2">Recent Appointments</h1>
          <AppointmentTable />
        </div>
      </div>

      {/* RIGHT */}
      <div className="lg:col-span-4 w-full">
        <div className="p-4 bg-white rounded-xl">
          <div className="flex justify-between items-center">
            <p>Summary</p>
            <Button variant="outline">See Detail</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
