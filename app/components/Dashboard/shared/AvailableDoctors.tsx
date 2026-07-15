import { getTodayWorkingDoctor } from "@/app/actions/patient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WorkingDays } from "@/lib/generated/prisma/client";
import { checkRole } from "@/utils/roles";
import Link from "next/link";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const getToday = () => {
  const today = new Date().getDay();
  return days[today];
};

const todayDay = getToday();

const AvailableDoctors = async () => {
  const { data } = await getTodayWorkingDoctor();
  if (!data) return null;

  return (
    <div className="bg-white rounded-xl p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-lg font-semibold">Available Doctors</h1>
        {(await checkRole("ADMIN")) && (
          <Button
            asChild
            variant={"outline"}
            disabled={data?.length === 0}
            className="disabled:cursor-not-allowed disabled:text-gray-200"
          >
            <Link href="/record/doctors">View all</Link>
          </Button>
        )}
      </div>
      {/* Doctor cards */}
      <div className="w-full space-y-5 md:space-y-0 md:gap-6 flex flex-col md:flex-row md:flex-wrap">
        {data?.map((doctor) => {
          const todaySchedule = doctor.workingDays.find(
            (day) => day.day === todayDay,
          );

          return (
            <Card
              key={doctor.id}
              className="border-none w-full md:w-[300px] min-h-28 xl:w-full p-4 flex flex-row gap-4 odd:bg-emerald-600/5 even:bg-yellow-600/5"
            >
              <div
                className="w-8 h-8 rounded-full"
                style={{ backgroundColor: doctor.colorCode ?? "#2563eb" }}
              />

              <div>
                <h2 className="font-semibold text-lg">Dr. {doctor.name}</h2>

                <p className="capitalize text-gray-600">
                  {doctor.specialization}
                </p>
                {todaySchedule && (
                  <>
                    <p className="text-sm">Available Today</p>
                    <p>
                      {todaySchedule.start_time} - {todaySchedule.close_time}
                    </p>
                  </>
                )}
              </div>
            </Card>
          );
        })}
        {/* {data?.map((doctor) => {
          <Card
            key={doctor.id}
            className="border-none w-full md:w-[300px] min-h-28 xl:w-full p-4 flex flex-row gap-4 odd:bg-emerald-600/5 even:bg-yellow-600/5"
          >
            <div
              className="w-8 h-8 rounded-full"
              style={{ backgroundColor: doctor.colorCode ?? "#2563eb" }}
            />

            <div>
              <h2 className="font-semibold text-lg">Dr. {doctor.name}</h2>

              <p className="capitalize text-gray-600">
                {doctor.specialization}
              </p>

              <p className="text-sm">Available Today</p>
            </div>
          </Card>;
        })} */}
      </div>
    </div>
  );
};

export default AvailableDoctors;
