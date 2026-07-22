"use client";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import React, { useState } from "react";
import ViewAppointment from "./ViewAppointment";
import Link from "next/link";
import { getAppointmentStatusColor } from "../../shared/AppointmentStatusIndicator";

export interface Appointment {
  id: number;
  appointment_date: Date;
  time: string;
  status: string;
  type?: string;
  note?: string | null;
  doctor: {
    id: string;
    name: string;
    specialization: string;
    colorCode: string | null;
    img: string | null;
  };
  patient: {
    first_name: string;
    address?: string;
    phone?: string;
    emergency_contact_number?: string;
  };
}

interface AppointmentProps {
  data: Appointment[] | null;
}

const AppointmentTable = ({ data }: AppointmentProps) => {
  const [open, setIsOpen] = useState<boolean>(false);
  const role = "Patient";
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  const isDisable = role === "Patient";
  if (!data) return null;

  return (
    <div className="mt-6 w-full overflow-x-auto min-w-[700px]">
      <Table className="table-auto">
        {data.length === 0 && (
          <TableCaption>No appointments found.</TableCaption>
        )}
        <TableHeader>
          <TableRow>
            <TableHead>INFO</TableHead>
            <TableHead className="whitespace-nowrap">DATE</TableHead>
            <TableHead className="whitespace-nowrap">TIME</TableHead>
            <TableHead>DOCTOR</TableHead>
            <TableHead className="whitespace-nowrap">STATUS</TableHead>
            <TableHead className="text-right whitespace-nowrap">
              ACTIONS
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((appointment) => (
            <React.Fragment key={appointment.id}>
              <TableRow>
                <TableCell className="font-medium">
                  {appointment.patient.first_name}
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {new Date(appointment.appointment_date).toLocaleDateString()}
                </TableCell>

                <TableCell className="whitespace-nowrap">
                  {appointment.time}
                </TableCell>

                <TableCell>{appointment.doctor.name}</TableCell>

                <TableCell className="whitespace-nowrap">
                  <Badge
                    variant="secondary"
                    className={getAppointmentStatusColor(appointment.status)}
                  >
                    {appointment.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex justify-end items-center gap-3">
                    <Badge
                      variant="outline"
                      className="cursor-pointer bg-blue-500 text-white hover:bg-blue-600"
                      onClick={() => {
                        setSelectedAppointment(appointment);
                        setIsOpen(true);
                      }}
                    >
                      View
                    </Badge>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          title="actions"
                          type="button"
                          className="rounded-md p-1 hover:bg-muted"
                        >
                          <EllipsisVertical className="h-4 w-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuGroup>
                          <Link href={"appointments/1"}>
                            <DropdownMenuItem>
                              View Full Details
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem disabled={isDisable}>
                            Approve
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={isDisable}>
                            Cancel
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            </React.Fragment>
          ))}
        </TableBody>
        {/* Appointment Dialog */}
        <ViewAppointment
          open={open}
          setIsOpen={setIsOpen}
          data={selectedAppointment}
        />
      </Table>
    </div>
  );
};

export default AppointmentTable;
