import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface PropsType {
  id: number;
  title: string;
  desc: string;
  number: number;
  className?: string;
  icon: LucideIcon;
}

interface DataProps {
  data: PropsType;
}

const CardIcon = ({ icon: Icon }: { icon: LucideIcon }) => {
  return <Icon />;
};

const DashCard = ({ data }: DataProps) => {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between capitalize">
        <h3>{data.title}</h3>
        <Button
          size={"sm"}
          variant={"outline"}
          className="font-normal text-xs bg-transparent p-2 py-2 h-0 hover:underline"
        >
          See Details
        </Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center gap-4">
          <CardIcon icon={data.icon} />
          <h2 className="text-2xl 2xl:text-3xl font-semibold">{data.number}</h2>
        </div>
        <p className="text-[11px] text-center mt-5 text-gray-500">{data.desc}</p>
      </CardContent>
    </Card>
  );
};

export default DashCard;
