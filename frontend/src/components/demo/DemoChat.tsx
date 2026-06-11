type ChatMessage = {
  from: "system" | "user";
  text: string;
};

type Props = {
  title: string;
  messages: ChatMessage[];
};

export function DemoChat({ title, messages }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 16,
        background: "#f0f2f5",
        maxWidth: 360,
      }}
    >
      <div
        style={{
          fontWeight: 600,
          marginBottom: 12,
          textAlign: "center",
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf:
                m.from === "user" ? "flex-end" : "flex-start",
              background:
                m.from === "user" ? "#DCF8C6" : "#ffffff",
              padding: "8px 12px",
              borderRadius: 12,
              maxWidth: "80%",
              fontSize: 14,
              boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
            }}
          >
            {m.text}
          </div>
        ))}
      </div>
    </div>
  );
}
