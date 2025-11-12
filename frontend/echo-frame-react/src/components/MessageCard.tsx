import { cn } from "@/lib/utils";

export interface MessageCardProps {
  message: string;
  timestamp: string;
  sender: "user" | "other";
  senderName?: string;
  avatar?: string;
}

export const MessageCard = ({
  message,
  timestamp,
  sender,
  senderName = "User",
  avatar,
}: MessageCardProps) => {
  const isUser = sender === "user";

  return (
    <div
      className={cn(
        "flex gap-3 mb-4 animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground"
            : "bg-secondary text-secondary-foreground"
        )}
      >
        {avatar ? (
          <img src={avatar} alt={senderName} className="w-full h-full rounded-full object-cover" />
        ) : (
          senderName.charAt(0).toUpperCase()
        )}
      </div>

      {/* Message Content */}
      <div className={cn("flex flex-col max-w-[70%]", isUser ? "items-end" : "items-start")}>
        <div className="flex items-center gap-2 mb-1 px-1">
          <span className="text-xs font-medium text-muted-foreground">{senderName}</span>
          <span className="text-xs text-muted-foreground">{timestamp}</span>
        </div>

        <div
          className={cn(
            "rounded-2xl px-4 py-3 shadow-message transition-all hover:shadow-md",
            isUser
              ? "bg-sender text-sender-foreground rounded-tr-sm"
              : "bg-receiver text-receiver-foreground border border-border rounded-tl-sm"
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message}</p>
        </div>
      </div>
    </div>
  );
};
