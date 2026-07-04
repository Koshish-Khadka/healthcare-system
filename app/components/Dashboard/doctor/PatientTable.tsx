import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";
import Link from "next/link";

const PatientTable = () => {
  return (
    <div className="bg-white rounded-md p-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-base font-semibold">
            <span className="text-xl font-bold">1 </span>
            Total Patient
          </h2>
        </div>
        <div className="flex gap-4">
          <Input placeholder="Search" className="max-w-96" />
          <Button>Add Patient</Button>
        </div>
      </div>
      {/* table */}
      <div className="mt-6 w-full overflow-x-auto min-w-[700px]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-gray-500">PATIENT NAME</TableHead>
              <TableHead className="text-gray-500">GENDER</TableHead>
              <TableHead className="text-gray-500">PHONE</TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                EMAIL
              </TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                ADDRESS
              </TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                LAST VISIT
              </TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                LAST TREATMENT
              </TableHead>
              <TableHead className="text-right whitespace-nowrap text-gray-500">
                ACTION
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Koshish patient </TableCell>
              <TableCell>Male</TableCell>
              <TableCell>0987654321</TableCell>
              <TableCell className="whitespace-nowrap">
                Nurse@gmail.com
              </TableCell>
              <TableCell className="whitespace-nowrap">
                Kapan, Kathmandu
              </TableCell>

              <TableCell className="whitespace-nowrap">27-1-2024</TableCell>
              <TableCell className="whitespace-nowrap">27-1-2024</TableCell>

              <TableCell className="whitespace-nowrap text-end">
                <div className="flex justify-end items-center gap-3">
                  <Badge
                    variant="outline"
                    className="cursor-pointer bg-blue-500 text-white hover:bg-blue-600"
                    // onClick={() => setIsOpen(true)}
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
                        {/* <Link href={"appointments/1"}> */}
                        <DropdownMenuItem>View Full Details</DropdownMenuItem>
                        {/* </Link> */}
                        <DropdownMenuItem>Approve</DropdownMenuItem>
                        <DropdownMenuItem>Cancel</DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PatientTable;
