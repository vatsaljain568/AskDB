import { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import SchemaUploader from "../components/SchemaUploader";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "👋 Hey! I’m AskDB.AI. Upload your schema and query your data effortlessly." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [dbConfig, setDbConfig] = useState({ schema: null, user_json: null });
  const [visualization, setVisualization] = useState(null);
  const [showChart, setShowChart] = useState(false);

  const handleSchemaUpload = (config) => {
    setDbConfig(config);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", text: "✅ Database schema & data uploaded successfully!" },
    ]);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    if (!dbConfig.schema || !dbConfig.user_json) {
      alert("Please upload your schema and data first.");
      return;
    }

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/askdb`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: input,
          schema: dbConfig.schema,
          user_json: dbConfig.user_json,
          session_id: sessionId,
        }),
      });

      const data = await res.json();
      setSessionId(data.session_id);

      const aiResponse = data.result?.final_result || JSON.stringify(data.result);
      setMessages((prev) => [...prev, { role: "assistant", text: aiResponse }]);

      if (data.result?.visualization_config) {
        setVisualization(data.result.visualization_config);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", text: "❌ Error fetching response." }]);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = () => {
    if (!visualization) return null;
    const data = visualization.data || dbConfig.user_json || [];
    const { chart_type, x_axis, y_axis } = visualization;

    switch (chart_type) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey={x_axis?.[0]} stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey={y_axis?.[0]} fill="#8884d8" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case "line":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey={x_axis?.[0]} stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line type="monotone" dataKey={y_axis?.[0]} stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Tooltip />
              <Pie
                data={data}
                dataKey={y_axis?.[0]}
                nameKey={x_axis?.[0]}
                outerRadius={120}
                fill="#8884d8"
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={["#8884d8", "#82ca9d", "#ffc658", "#ff7f7f"][index % 4]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        );
      case "scatter":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <XAxis dataKey={x_axis?.[0]} stroke="#ccc" />
              <YAxis dataKey={y_axis?.[0]} stroke="#ccc" />
              <Tooltip />
              <Scatter data={data} fill="#8884d8" />
            </ScatterChart>
          </ResponsiveContainer>
        );
      default:
        return <p className="text-gray-400">No valid visualization available.</p>;
    }
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto bg-[#0d0d0d] text-white rounded-xl shadow-2xl border border-[#222] overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-[#262626]">
        <h1 className="text-lg font-semibold tracking-wide">AskDB.AI 💬</h1>
        <SchemaUploader onSchemaUpload={handleSchemaUpload} />
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "assistant" ? "justify-start" : "justify-end"}`}>
            {msg.role === "assistant" && (
              <Avatar>
                <AvatarImage src="/ai-avatar.png" />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            )}
            <Card
              className={`max-w-[75%] rounded-2xl shadow-lg ${
                msg.role === "assistant"
                  ? "bg-[#1a1a1a] text-gray-100 border border-[#222]"
                  : "bg-[#0f0f0f] text-white border border-[#333]"
              }`}
            >
              <CardContent className="p-3 text-base leading-relaxed">{msg.text}</CardContent>
            </Card>
            {msg.role === "user" && (
              <Avatar>
                <AvatarImage src="/user-avatar.png" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {visualization && (
          <div className="mt-4 text-center">
            <Button
              onClick={() => setShowChart(!showChart)}
              className="mt-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
            >
              {showChart ? "Hide Visualization" : "View Visualization"}
            </Button>
            {showChart && <div className="mt-4 bg-[#111] p-4 rounded-xl">{renderChart()}</div>}
          </div>
        )}

        {loading && <p className="text-gray-400 text-sm animate-pulse">Thinking...</p>}
      </div>

      <div className="flex gap-2 border-t border-[#262626] p-4 bg-[#0d0d0d]/80 backdrop-blur-md">
        <Input
          placeholder="Ask something about your data..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="bg-[#1a1a1a] text-white border border-[#333] focus-visible:ring-1 focus-visible:ring-gray-600 rounded-xl text-base"
        />
        <Button
          onClick={sendMessage}
          className="rounded-xl px-6 bg-white text-black hover:bg-gray-200 transition"
          disabled={loading}
        >
          {loading ? "..." : "Send"}
        </Button>
      </div>
    </div>
  );
}
