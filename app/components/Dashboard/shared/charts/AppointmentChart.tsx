"use client";

import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  Legend,
  Bar,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartData {
  name: string;
  appointment: number;
  completed: number;
}

interface DataProps {
  data: ChartData[];
}

export const AppointmentChart = ({ data }: DataProps) => {
  return (
    <div className="w-full h-[400px] bg-white rounded-xl p-4">
      <div className="h-[40px]">
        <h1 className="text-md font-medium">Appointments</h1>
      </div>

      <div className="w-full h-[calc(100%-40px)] min-w-0">
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          minHeight={0}
        >
          <BarChart data={data} barSize={25}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#ddd"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tick={{ fill: "#9ca3af" }}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tick={{ fill: "#9ca3af" }}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                borderColor: "#fff",
              }}
            />

            <Legend
              align="left"
              verticalAlign="top"
              wrapperStyle={{
                paddingTop: "20px",
                paddingBottom: "40px",
                textTransform: "capitalize",
              }}
            />

            <Bar
              dataKey="appointment"
              fill="#000000"
              legendType="circle"
              radius={[10, 10, 0, 0]}
            />

            <Bar
              dataKey="completed"
              fill="#2563eb"
              legendType="circle"
              radius={[10, 10, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};