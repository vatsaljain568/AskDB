import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function Sidebar() {
  const [threads, setThreads] = useState([
    { id: 1, name: "Top products 2024" },
    { id: 2, name: "Monthly sales trend" },
  ])
  const [active, setActive] = useState(1)

  return (
    <div className="w-64 border-r border-[#262626] bg-[#111] flex flex-col p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold tracking-wide">AskDB.AI</h1>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setThreads([...threads, { id: threads.length + 1, name: "New Chat" }])}
          className="text-gray-400 hover:text-white"
        >
          <Plus size={16} />
        </Button>
      </div>

      <div className="space-y-2 overflow-y-auto flex-1">
        {threads.map((thread) => (
          <div
            key={thread.id}
            onClick={() => setActive(thread.id)}
            className={`cursor-pointer px-3 py-2 rounded-lg text-sm transition-all ${
              active === thread.id
                ? "bg-[#1a1a1a] text-white shadow-md"
                : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
            }`}
          >
            {thread.name}
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4 text-center">
        © 2025 AskDB.AI
      </p>
    </div>
  )
}
