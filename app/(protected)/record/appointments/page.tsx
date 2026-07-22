import Appointment from "@/app/components/Dashboard/patient/appointment/Appointment";
import AppointmentTable from "@/app/components/Dashboard/patient/appointment/AppointmentTable";

const Appointments = () => {
  const data = null;
  return (
    <div className="bg-white rounded-md p-4 mt-4">
      <Appointment />
      <AppointmentTable data={data} />
    </div>
  );
};

export default Appointments;
