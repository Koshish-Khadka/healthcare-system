import NewPatient from "@/app/components/Dashboard/patient/appointment/NewPatient";
import { auth } from "@clerk/nextjs/server";
import React from "react";

const Registration = async () => {
  const { userId } = await auth();
  const data = null;
  return (
    <div className="w-full h-full flex justify-center">
      <div className="max-w-5xl w-full relative pb-10 mt-10">
        <NewPatient
          data={data || undefined}
          type={!data ? "create" : "update"}
        />
      </div>
    </div>
  );
};

export default Registration;
