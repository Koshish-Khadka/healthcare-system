"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import CustomInput from "../../UI/CustomInput";
import { SubmitHandler, useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { GENDER, MARITAL_STATUS, RELATION } from "../../../../../lib/index";
import { createNewPatient, updatePatient } from "@/app/actions/patient";
import { PatientFormData } from "@/types/patient-type";

interface Dataprops {
  data?: PatientFormData;
  type: "create" | "update";
}

const NewPatient = ({ data, type }: Dataprops) => {
  const { user, isLoaded } = useUser();
  const [loading, setLoading] = useState(false);
  const [imgURL, setImgURL] = useState<unknown>();
  const router = useRouter();

  const userId = user?.id;

  const userData = {
    first_name: user?.firstName || "",
    last_name: user?.lastName || "",
    email: user?.emailAddresses[0].emailAddress || "",
    phone: user?.phoneNumbers?.toString() || "",
  };

  const form = useForm<PatientFormData>({
    defaultValues: {
      ...userData,
      gender: "",
      date_of_birth: "",
      marital_status: "",
      address: "",
      emergency_contact_name: "",
      emergency_contact_number: "",
      relation: "",
      blood_group: "",
      allergies: "",
      medical_conditions: "",
      medical_history: "",
      insurance_provider: "",
      insurance_number: "",
      privacy_consent: false,
      service_consent: false,
      medical_consent: false,
    },
  });

  useEffect(() => {
    if (isLoaded && user) {
      form.reset({
        first_name: user.firstName ?? "",
        last_name: user.lastName ?? "",
        email: user.primaryEmailAddress?.emailAddress ?? "",
      });
    }
  }, [isLoaded, user, form]);

  const onSubmit: SubmitHandler<PatientFormData> = async (formData) => {
    setLoading(true);
    const res =
      type === "create"
        ? await createNewPatient(formData, userId!)
        : await updatePatient(formData, userId!);
    if (res.success) {
      alert("Patient registered successfully");
      form.reset();
      router.push("/patient");
    } else {
      console.log(res);
      alert("Failed to create patient");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (type === "create") {
      userData && form.reset({ ...userData });
    } else if (type === "update" && data) {
      form.reset({
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        phone: data.phone,
        date_of_birth: data.date_of_birth,
        gender: data.gender ?? "",
        marital_status: data.marital_status ?? "",
        address: data.address ?? "",
        emergency_contact_name: data.emergency_contact_name ?? "",
        emergency_contact_number: data.emergency_contact_number ?? "",
        relation: data.relation ?? "",
        blood_group: data.blood_group ?? "",
        allergies: data.allergies ?? "",
        medical_conditions: data.medical_conditions ?? "",
        medical_history: data.medical_history ?? "",
        insurance_provider: data.insurance_provider ?? "",
        insurance_number: data.insurance_number ?? "",
      });
    }
  }, [type, data, form, user]);

  return (
    <Card className="max-w-6xl w-full p-4">
      <CardHeader>
        <CardTitle>Patient Registration</CardTitle>
        <CardDescription>
          Fill up the details below to register a new patient.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 mt-5"
          >
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <>
              {/* PROFILE IMAGE */}

              {/* <ImageUploader
          
              /> */}
              <div className="flex flex-col lg:flex-row  gap-y-6 items-center gap-2 md:gap-x-4">
                <CustomInput
                  type="input"
                  control={form.control}
                  name="first_name"
                  placeholder="John"
                  label="First Name"
                />
                <CustomInput
                  type="input"
                  control={form.control}
                  name="last_name"
                  placeholder="Doe"
                  label="Last Name"
                />
              </div>
              <CustomInput
                type="input"
                control={form.control}
                name="email"
                placeholder="john@example.com"
                label="Email Address"
              />
              <div className="flex flex-col lg:flex-row  gap-y-6 items-center gap-2 md:gap-x-4">
                <CustomInput
                  type="select"
                  control={form.control}
                  name="gender"
                  placeholder="Select gender"
                  label="Gender"
                  selectList={GENDER!}
                />
                <CustomInput
                  type="input"
                  control={form.control}
                  name="date_of_birth"
                  placeholder="01-05-2000"
                  label="Date of Birth"
                  inputType="date"
                />
              </div>
              <div className="flex flex-col lg:flex-row  gap-y-6 items-center gap-2 md:gap-x-4">
                <CustomInput
                  type="input"
                  control={form.control}
                  name="phone"
                  placeholder="9225600735"
                  label="Contact Number"
                />
                <CustomInput
                  type="select"
                  control={form.control}
                  name="marital_status"
                  placeholder="Select marital status"
                  label="Marital Status"
                  selectList={MARITAL_STATUS!}
                />
              </div>
              <CustomInput
                type="input"
                control={form.control}
                name="address"
                placeholder="1479 Street, Apt 1839-G, NY"
                label="Address"
              />
            </>

            <div className="space-y-8">
              <h3 className="text-lg font-semibold">Family Information</h3>
              <CustomInput
                type="input"
                control={form.control}
                name="emergency_contact_name"
                placeholder="Anne Smith"
                label="Emergency contact name"
              />
              <CustomInput
                type="input"
                control={form.control}
                name="emergency_contact_number"
                placeholder="675444467"
                label="Emergency contact"
              />
              <CustomInput
                type="select"
                control={form.control}
                name="relation"
                placeholder="Select relation with contact person"
                label="Relation"
                selectList={RELATION}
              />
            </div>

            <div className="space-y-8">
              <h3 className="text-lg font-semibold">Medical Information</h3>

              <CustomInput
                type="input"
                control={form.control}
                name="blood_group"
                placeholder="A+"
                label="Blood group"
              />
              <CustomInput
                type="input"
                control={form.control}
                name="allergies"
                placeholder="Milk"
                label="Allergies"
              />
              <CustomInput
                type="input"
                control={form.control}
                name="medical_conditions"
                placeholder="Medical conditions"
                label="Medical conditions"
              />
              <CustomInput
                type="input"
                control={form.control}
                name="medical_history"
                placeholder="Medical history"
                label="Medical history"
              />
              <div className="flex flex-col lg:flex-row  gap-y-6 items-center gap-2 md:gap-4">
                <CustomInput
                  type="input"
                  control={form.control}
                  name="insurance_provider"
                  placeholder="Insurance provider"
                  label="Insurance provider"
                />{" "}
                <CustomInput
                  type="input"
                  control={form.control}
                  name="insurance_number"
                  placeholder="Insurance number"
                  label="Insurance number"
                />
              </div>
            </div>

            {type !== "update" && (
              <div className="">
                <h3 className="text-lg font-semibold mb-2">Consent</h3>

                <div className="space-y-6">
                  <CustomInput
                    name="privacy_consent"
                    label=" Privacy Policy Agreement"
                    placeholder=" I consent to the collection, storage, and use of my
                    personal and health information as outlined in the Privacy
                    Policy. I understand how my data will be used, who it may
                    be shared with, and my rights regarding access,
                    correction, and deletion of my data."
                    type="checkbox"
                    control={form.control}
                  />

                  <CustomInput
                    control={form.control}
                    type="checkbox"
                    name="service_consent"
                    label=" Terms of Service Agreement"
                    placeholder=" I agree to the Terms of Service, including my
                    responsibilities as a user of this healthcare management
                    system, the limitations of liability, and the dispute
                    resolution process. I understand that continued use of
                    this service is contingent upon my adherence to these
                    terms."
                  />

                  <CustomInput
                    control={form.control}
                    type="checkbox"
                    name="medical_consent"
                    label="Informed Consent for Medical Treatment"
                    placeholder="I provide informed consent to receive medical treatment
                    and services through this healthcare management system. I
                    acknowledge that I have been informed of the nature,
                    risks, benefits, and alternatives to the proposed
                    treatments and that I have the right to ask questions and
                    receive further information before proceeding."
                  />
                </div>
              </div>
            )}

            <Button
              disabled={loading}
              type="submit"
              className="w-full md:w-fit px-6"
            >
              {type === "create" ? "Submit" : "Update"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default NewPatient;
