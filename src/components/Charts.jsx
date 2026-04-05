import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useDashboard } from "../context/DashboardContext";

export const Charts = () => {
  const { transactions } = useDashboard();

  // Simple formatting for charts
  const chartData = [
    { name: "Mar 10", amount: 7892 },
    { name: "Mar 20", amount: 5650 },
    { name: "Apr 05", amount: 6770 },
    { name: "Apr 18", amount: 6000 },
  ];

  const categoryData = [
    { name: "Essentials", value: 300 },
    { name: "Bills", value: 280 },
    { name: "Rent", value: 1200 },
    { name: "Food", value: 200 },
  ];

  const COLORS = ["orange", "blue", "green", "red"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-gray-700 font-bold mb-4">
          Balance Trend (Time-based)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0f0f0"
              />
              <XAxis
                dataKey="name"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="amount"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorAmt)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
        <h3 className="text-gray-700 font-bold mb-4 text-left">
          Spending Breakdown (Categorical)
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {/* creates pieChart in Donut shape with a small hole in the middle */}
            <PieChart>
              <Pie
                data={categoryData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />

              {/* Adds legend in top right corner */}
              <Legend
                layout="vertical"
                verticalAlign="top"
                align="right"
                wrapperStyle={{
                  paddingLeft: "20px",
                  paddingTop: "10px",
                }}
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
