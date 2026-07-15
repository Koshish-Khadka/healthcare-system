export const getAppointmentStatusColor = (status: string) => {
  switch (status) {
    case "PENDING":
      return "bg-yellow-200 text-yellow-700 hover:bg-yellow-200";

    case "SCHEDULED":
      return "bg-blue-200 text-blue-700 hover:bg-blue-200";

    case "COMPLETED":
      return "bg-green-200 text-green-700 hover:bg-green-200";

    case "CANCELLED":
      return "bg-red-200 text-red-700 hover:bg-red-200";

    default:
      return "bg-gray-200 text-gray-700 hover:bg-gray-200";
  }
};
