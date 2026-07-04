import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
const StaffTable = () => {
  return (
    <div className="bg-white rounded-md p-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-base font-semibold">
            <span className="text-xl font-bold">1 </span>
            Total Staff
          </h2>
        </div>
        <div className="flex gap-4">
          <Input placeholder="Search" className="max-w-96" />
          <Select>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* table */}
      <div className="mt-6 w-full overflow-x-auto min-w-[700px]">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-gray-500">INFO</TableHead>
              <TableHead className="text-gray-500">ROLE</TableHead>
              <TableHead className="text-gray-500">PHONE</TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                EMAIL
              </TableHead>
              <TableHead className="whitespace-nowrap text-gray-500">
                JOIN DATE
              </TableHead>
              <TableHead className="text-right whitespace-nowrap text-gray-500">
                ACTION
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Nurse 1 </TableCell>
              <TableCell>Nuse</TableCell>
              <TableCell>0987654321</TableCell>
              <TableCell className="whitespace-nowrap">
                Nurse@gmail.com
              </TableCell>
              <TableCell className="whitespace-nowrap">27-1-2024</TableCell>
              <TableCell className="whitespace-nowrap text-end">
                <Badge
                  variant={"outline"}
                  className="bg-blue-100 text-blue-900 cursor-pointer"
                >
                  View
                </Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default StaffTable;
