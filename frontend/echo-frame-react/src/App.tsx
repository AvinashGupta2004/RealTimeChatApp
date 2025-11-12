import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { MessageCard } from "./components/MessageCard";
import { Button } from "./components/ui/button";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import { ScrollArea } from "./components/ui/scroll-area";
import { Send, Circle } from "lucide-react";

interface Message {
  id: string;
  message: string;
  timestamp: string;
  sender: "user" | "other";
  senderName: string;
}

const App = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [status, setStatus] = useState<"connected" | "connecting" | "disconnected">("connecting");
  const scrollRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Connect to Socket.IO server
    const socket = io("http://localhost:3000", {
      transports: ["websocket"],
      auth: {
        name: "Avinash Gupta"
      }
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Connected to server");
      setStatus("connected");
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from server");
      setStatus("disconnected");
    });

    // Listen for incoming messages
    socket.on("new_message", (data) => {
      const newMsg: Message = {
        id: data.id || Date.now().toString(),
        message: data.message,
        timestamp: data.timestamp || new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        sender: data.sender === "user" ? "other" : "other",
        senderName: data.senderName || "User",
      };
      setMessages((prev) => [...prev, newMsg]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !socketRef.current) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "user",
      senderName: "",
    };

    setMessages((prev) => [...prev, newMessage]);

    // Emit to server
    socketRef.current.emit("send_message", {
      message: inputMessage,
      sender: "user",
      senderName: "",
    });

    setInputMessage("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const statusConfig = {
    connected: { text: "Connected", color: "bg-green-500" },
    connecting: { text: "Connecting...", color: "bg-yellow-500" },
    disconnected: { text: "Disconnected", color: "bg-red-500" },
  };

  const currentStatus = statusConfig[status];

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-subtle p-4">
      <div className="w-full max-w-4xl h-[85vh] flex flex-col bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">Socket Chat</h1>
              <p className="text-sm text-muted-foreground">Real-time messaging</p>
            </div>
            <Badge variant="outline" className="flex items-center gap-2 px-3 py-1.5">
              <Circle className={`h-2 w-2 ${currentStatus.color} animate-pulse`} fill="currentColor" />
              <span className="text-xs font-medium">{currentStatus.text}</span>
            </Badge>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 px-6 py-4">
          <div ref={scrollRef} className="space-y-2">
            {messages.map((msg) => (
              <MessageCard
                key={msg.id}
                message={msg.message}
                timestamp={msg.timestamp}
                sender={msg.sender}
                senderName={msg.senderName}
              />
            ))}
          </div>
        </ScrollArea>

        {/* Input */}
        <div className="border-t border-border bg-card/50 backdrop-blur-sm px-6 py-4">
          <form onSubmit={handleSendMessage} className="flex gap-3 items-end">
            <Textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="min-h-[60px] max-h-[120px] resize-none rounded-2xl border-border focus-visible:ring-primary"
            />
            <Button
              type="submit"
              disabled={!inputMessage.trim()}
              className="rounded-full h-12 w-12 p-0 bg-primary hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
