/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";
import { prisma } from "@/lib/prisma";
import { clerkClient } from "@clerk/nextjs/server";

export const createNewPatient = async (data: any, pid: string) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone,
      date_of_birth,
      gender,
      marital_status,
      address,
      emergency_contact_name,
      emergency_contact_number,
      relation,
      blood_group,
      allergies,
      medical_conditions,
      medical_history,
      insurance_provider,
      insurance_number,
    } = data;

    if (
      !first_name ||
      !last_name ||
      !email ||
      !phone ||
      !date_of_birth ||
      !gender ||
      !marital_status ||
      !address ||
      !emergency_contact_name ||
      !emergency_contact_number ||
      !relation ||
      !blood_group ||
      !allergies ||
      !medical_conditions ||
      !medical_history ||
      !insurance_provider ||
      !insurance_number
    ) {
      return {
        success: false,
        error: true,
        message: "Missing required fields",
      };
    }

    let patientId = pid;
    const patientData = data;

    const client = await clerkClient();
    if (pid === "new-patient") {
      //if the user does not exist, create a new user in Clerk
      const user = await client.users.createUser({
        emailAddress: [patientData.email],
        password: patientData.phone,
        firstName: patientData.first_name,
        lastName: patientData.last_name,
        publicMetadata: { role: "patient" },
      });

      patientId = user?.id;
    } else {
      await client.users.updateUser(pid, {
        publicMetadata: { role: "patient" },
      });
    }
    await prisma.patient.create({
      data: {
        ...patientData,
        id: patientId,
        date_of_birth: new Date(data.date_of_birth),
      },
    });
    return {
      success: true,
      error: false,
      message: "Patient created successfully",
    };
  } catch (error) {
    console.log(error);
    return { success: false, error: true, message: "Failed to create patient" };
  }
};

export const updatePatient = async (data: any, pid: string) => {
  console.log("Update patient", data);
  try {
    const {
      first_name,
      last_name,
      email,
      phone,
      date_of_birth,
      gender,
      marital_status,
      address,
      emergency_contact_name,
      emergency_contact_number,
      relation,
      blood_group,
      allergies,
      medical_conditions,
      medical_history,
      insurance_provider,
      insurance_number,
    } = data;

    if (
      !first_name ||
      !last_name ||
      !email ||
      !phone ||
      !date_of_birth ||
      !gender ||
      !marital_status ||
      !address ||
      !emergency_contact_name ||
      !emergency_contact_number ||
      !relation ||
      !blood_group ||
      !allergies ||
      !medical_conditions ||
      !medical_history ||
      !insurance_provider ||
      !insurance_number
    ) {
      return {
        success: false,
        error: true,
        message: "Missing required fields",
      };
    }
    const patientData = data;
    const client = await clerkClient();
    await client.users.updateUser(pid, {
      firstName: patientData.first_name,
      lastName: patientData.last_name,
    });

    await prisma.patient.update({
      data: {
        ...patientData,
      },
      where: { id: pid },
    });
    return {
      success: true,
      error: false,
      msg: "Patient info updated successfully",
    };
  } catch (error) {
    console.log(error);
    return { success: false, error: true, message: "Failed to update patient" };
  }
};

// get patient info by id

export const getPatientById = async (id: string) => {
  try {
    if (!id) {
      return {
        success: false,
        data: null,
        error: true,
        message: "Patient id is required",
        status: 400,
      };
    }
    const patient = await prisma.patient.findUnique({ where: { id } });
    if (!patient) {
      return {
        success: false,
        message: "Patient not found",
        error: true,
        status: 404,
        data: null,
      };
    }
    return {
      success: true,
      data: patient,
      message: "Patient found",
      error: false,
      status: 200,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: true,
      message: "Failed to get patient",
      data: null,
    };
  }
};

// get patient info like data,stats,appointments,medical history etc by id
export const getPatientData = async (id: string) => {
  try {
    if (!id) {
      return {
        success: false,
        data: null,
        error: true,
        message: "Patient id is required",
        status: 400,
      };
    }
    const data = await prisma.patient.findUnique({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        gender: true,
        img: true,
        email: true,
      },
    });
    if (!data) {
      return {
        success: false,
        message: "Patient not found",
        error: true,
        status: 404,
        data: null,
      };
    }

    // get appointsments
    const appointements = await prisma.appointment.findMany({
      where: { patient_id: data.id },
      include: {
        patient: {
          select: {
            first_name: true,
            address: true,
            phone: true,
            emergency_contact_number: true,
          },
        },

        doctor: {
          select: {
            id: true,
            name: true,
            img: true,
            specialization: true,
            colorCode: true,
          },
        },
      },
      orderBy: { appointment_date: "desc" },
    });

    const last5Record = appointements.slice(0, 5);

    return {
      success: true,
      data,
      appoinmentCounts: {
        CANCELLED: 0,
        PENDING: 0,
        SCHEDULED: 0,
        COMPLETED: 0,
      },
      last5Record: last5Record ?? [],
      totalAppointments: appointements.length,
      availableDoctors: null,
      status: 200,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      data: null,
      error: true,
      message: "Failed to get data",
      status: 500,
    };
  }
};

// get the doctor that are working today
export const getTodayWorkingDoctor = async () => {
  try {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const today = days[new Date().getDay()];

    const doctors = await prisma.doctor.findMany({
      where: {
        workingDays: {
          some: {
            day: {
              equals: today,
              mode: "insensitive",
            },
          },
        },
      },
      select: {
        id: true,
        name: true,
        specialization: true,
        img: true,
        workingDays: true,
        colorCode: true,
      },

      take: 4,
    });
    return {
      success: true,
      data: doctors,
      error: false,
      status: 200,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      data: null,
      error: true,
      message: "Failed to get Today Working Doctor",
      status: 500,
    };
  }
};
