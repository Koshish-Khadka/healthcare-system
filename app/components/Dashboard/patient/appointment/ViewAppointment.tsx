import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, CheckCircle, Clock, X } from "lucide-react";
interface ViewAppointmentType {
  open: boolean;
  setIsOpen: (open: boolean) => void;
}
const ViewAppointment = ({ open, setIsOpen }: ViewAppointmentType) => {
  return (
    <Dialog onOpenChange={setIsOpen} open={open}>
      <DialogContent className="!max-w-2xl w-full max-h-[90vh] overflow-auto flex flex-col no-scrollbar">
        <DialogHeader>
          <DialogTitle>Patient Appointment</DialogTitle>
          <DialogDescription>
            This appointment was booked on Wed, Nov 27, 2024, 9:00AM
          </DialogDescription>
          {/* Personal Info */}
          <Card className="mt-4 space-y-4 p-3">
            <Badge variant="outline" className="bg-blue-100 text-blue-800">
              Personal Information
            </Badge>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-semibold">Koshish Khadka</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Address</p>
                <p className="font-semibold">Budhanilkantha, Kapan</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Contact</p>
                <p className="font-semibold">9843023686</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Emergency Contact
                </p>
                <p className="font-semibold">9843123412</p>
              </div>
            </div>
          </Card>

          {/* Appointment Info */}
          <Card className="p-3 mt-3 space-y-4">
            <Badge variant="outline" className="bg-green-100 text-green-800">
              Appointment Information
            </Badge>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-semibold">27-11-2024</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-semibold">12:00 PM</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                  Pending
                </Badge>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Patient Note</p>
                <p className="font-medium leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
            </div>
          </Card>

          {/* Doctor Info */}
          <Card className="mt-3 p-3 space-y-4">
            <Badge variant="outline" className="bg-purple-100 text-purple-800">
              Doctor Information
            </Badge>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Doctor Name</p>
                <p className="font-semibold">Dr. Koshish Khadka</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Department</p>
                <p className="font-semibold">Cardiology</p>
              </div>
            </div>
          </Card>
          {/* Actions*/}
          <Card className="mt-3 p-4 space-y-4">
            <Badge variant="outline" className="bg-purple-100 text-purple-800">
              Actions
            </Badge>

            {/* Status Section */}
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-medium text-gray-700">
                  Current Status:
                </span>
              </div>

              <Badge className="bg-yellow-100 text-yellow-700 px-3 py-1">
                Pending
              </Badge>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Button
                variant="outline"
                className="flex items-center gap-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200"
              >
                <Clock className="w-4 h-4" />
                Pending
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200"
              >
                <Check className="w-4 h-4" />
                Approve
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 border-green-200"
              >
                <CheckCircle className="w-4 h-4" />
                Complete
              </Button>

              <Button
                variant="outline"
                className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-700 border-red-200"
              >
                <X className="w-4 h-4" />
                Cancel
              </Button>
            </div>
          </Card>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default ViewAppointment;
