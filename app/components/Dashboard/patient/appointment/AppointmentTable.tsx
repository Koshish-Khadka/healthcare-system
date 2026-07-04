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
import { useState } from "react";
import ViewAppointment from "./ViewAppointment";
import Link from "next/link";

const AppointmentTable = () => {
  const [open, setIsOpen] = useState<boolean>(false);
  const role = "Patient";

  const isDisable = role === "Patient";

  return (
    <div className="mt-6 w-full overflow-x-auto min-w-[700px]">
      <Table className="table-auto">
        <TableCaption>No appointments found.</TableCaption>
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
          <TableRow>
            <TableCell className="font-medium">Koshish Khadka</TableCell>

            <TableCell className="whitespace-nowrap">27-11-2025</TableCell>

            <TableCell className="whitespace-nowrap">12:30 PM</TableCell>

            <TableCell>Doctor 1</TableCell>

            <TableCell className="whitespace-nowrap">
              <Badge
                variant="secondary"
                className="bg-yellow-200 text-yellow-700 hover:bg-yellow-200"
              >
                Pending
              </Badge>
            </TableCell>

            <TableCell>
              <div className="flex justify-end items-center gap-3">
                <Badge
                  variant="outline"
                  className="cursor-pointer bg-blue-500 text-white hover:bg-blue-600"
                  onClick={() => setIsOpen(true)}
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
                        <DropdownMenuItem>View Full Details</DropdownMenuItem>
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
        </TableBody>
      </Table>
      {/* Appointment Dialog */}
      <ViewAppointment open={open} setIsOpen={setIsOpen} />
    </div>
  );
};

export default AppointmentTable;
