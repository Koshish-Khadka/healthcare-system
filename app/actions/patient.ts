"use server";

export const createNewPatient = async (data: any, pid: string) => {
  try {
    const {first_name, last_name, email, phone,date_of_birth, gender, marital_status,address,emergency_contact_name,emergency_contact_number,relation,emergency_contact_name} = data


  } catch (error) {
    console.log(error);
    return new Response("Failed to create patient", { status: 500 });
  }
};
