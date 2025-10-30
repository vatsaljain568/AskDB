import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#22c55e", "#3b82f6", "#f97316", "#e11d48", "#9333ea"];

export default function Visualization({ config }) {
  if (!config || !config.type) return null;

  const { type, x_axis, y_axis, data, title } = config;

  const renderChart = () => {
    switch (type) {
      case "bar_chart":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={x_axis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={y_axis} fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case "line_chart":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={x_axis} />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey={y_axis} stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        );

      case "pie_chart":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={data}
                dataKey={y_axis}
                nameKey={x_axis}
                cx="50%"
                cy="50%"
                outerRadius={130}
                fill="#8884d8"
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      default:
        return <p>No visualization type found.</p>;
    }
  };

  return (
    <div className="bg-neutral-900 p-6 rounded-2xl shadow-lg text-white mt-4">
      <h2 className="text-xl font-semibold mb-4">{title || "Visualization"}</h2>
      {renderChart()}
    </div>
  );
}
