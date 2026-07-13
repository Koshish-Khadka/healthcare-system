import { getPatientById } from "@/app/actions/patient";
import NewPatient from "@/app/components/Dashboard/patient/appointment/NewPatient";
import { auth } from "@clerk/nextjs/server";

const Registration = async () => {
  const { userId } = await auth();

  // get the user data from clerk
  const response = await getPatientById(userId!);
  const data = response.data;

  console.log("Patient data", data);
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
