import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function ChatBox({ onSend, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSend(query);
    setQuery("");
  };

  return (
    <Card className="p-4 bg-background border rounded-2xl shadow-md">
      <CardContent className="space-y-3">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask your database... e.g. Show me top 5 products by sales in 2024"
            className="flex-1 resize-none"
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Thinking..." : "Ask"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
