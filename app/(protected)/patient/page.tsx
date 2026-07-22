import AppointmentTable from "@/app/components/Dashboard/patient/appointment/AppointmentTable";
import { AppointmentChart } from "@/app/components/Dashboard/shared/charts/AppointmentChart";
import DashCard from "@/app/components/Dashboard/UI/DashCard";
import { Button } from "@/components/ui/button";
import { Briefcase, BriefcaseBusiness, BriefcaseMedical } from "lucide-react";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";
import { getPatientData } from "@/app/actions/patient";
import Link from "next/link";
import StatSummary from "@/app/components/Dashboard/shared/charts/StatSummary";
import AvailableDoctors from "@/app/components/Dashboard/shared/AvailableDoctors";

const PatientDashboard = async () => {
  const user = await currentUser();
  if (!user) {
    redirect("/sign-in"); // or wherever your login page is
  }
  const {
    data,
    appoinmentCounts,
    last5Record,
    totalAppointments,
    availableDoctors,
  } = await getPatientData(user?.id);

  if (!user) return null;

  if (user && !data) {
    redirect(`/patient/registration`);
  }

  const cardItems = [
    {
      id: 1,
      title: "Appointments",
      desc: "Total appointments",
      number: totalAppointments ?? 0,
      className: "bg-blue-600/15",
      icon: Briefcase,
    },
    {
      id: 2,
      title: "Cancelled",
      desc: "Cancelled appointments",
      number: appoinmentCounts?.CANCELLED ?? 0,
      icon: Briefcase,
      className: "bg-rose-600/15",
    },
    {
      id: 3,
      title: "Pending",
      desc: "Pening appointments",
      number: appoinmentCounts?.PENDING ?? 0,
      className: "bg-yellow-600/15",
      icon: BriefcaseBusiness,
    },
    {
      id: 4,
      title: "Completed",
      desc: "Completed appointments",
      number: appoinmentCounts?.COMPLETED ?? 0,
      className: "bg-emerald-600/15",
      icon: BriefcaseMedical,
    },
  ];

  const datas = [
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
    <div className="py-4 flex flex-col rounded-xl md:flex-row gap-6">
      {/* left side */}
      <div className="w-full md:w-[69%]">
        <div className="bg-white rounded-xl p-4">
          <div className="flex justify-between ">
            <h1 className="text-xl font-bold">Hello, {data?.first_name}</h1>
            <div className="space-x-4">
              <Button size={"sm"}>{new Date().getFullYear()}</Button>
              <Button size={"sm"} variant={"outline"}>
                <Link href={"/patient/self"}>View Profile</Link>
              </Button>
            </div>
          </div>
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
            {cardItems.map((items) => (
              <DashCard data={items} key={items.id} />
            ))}
          </div>
        </div>
        {/* charts */}
        {/* <div className="w-full bg-white rounded-xl p-4 mt-4">
          <AppointmentChart data={datas} />
        </div> */}
        <div className="w-full mt-4">
          <AppointmentChart data={datas} />
        </div>
        {/* recent appointements */}
        <div className="bg-white rounded-xl p-4 mt-4">
          <h1 className="text-md font-medium">Recent Appointments</h1>
          <AppointmentTable data={last5Record ?? []} />
        </div>
      </div>
      {/* right side */}
      <div className="w-full  md:w-[30%]">
        {/* stats summary chart  */}
        <div className="w-full h-100 mb-8">
          <StatSummary data={appoinmentCounts} total={totalAppointments ?? 0} />
        </div>
        <AvailableDoctors />
      </div>
    </div>
  );
};

export default PatientDashboard;
