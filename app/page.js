"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useEffect } from "react";
import StreamingText from "./components/StreamingText";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat();

  const [reasoningExpandedById, setReasoningExpandedById] = useState({});

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.role !== "assistant") return;

    const hasReasoning = Array.isArray(lastMessage.parts)
      ? lastMessage.parts.some((p) => p.type === "reasoning")
      : false;

    if (!hasReasoning) return;

    setReasoningExpandedById((prev) => {
      const current = !!prev[lastMessage.id];
      const isStreaming =
        status === "in_progress" &&
        lastMessage.id === messages[messages.length - 1]?.id;
      if (isStreaming && !current) {
        return { ...prev, [lastMessage.id]: true };
      }
      if (!isStreaming && current) {
        return { ...prev, [lastMessage.id]: false };
      }
      return prev;
    });
  }, [messages, status]);

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      {messages.map((message) => (
        <div key={message.id} className="whitespace-pre-wrap">
          {message.role === "user" ? (
            <div className="text-right">You: </div>
          ) : (
            <div className="text-left">AI: </div>
          )}
          {message.parts.map((part, i) => {
            switch (part.type) {
              case "text":
                return (
                  <div
                    className={`${
                      message.role === "user" ? "text-right" : "text-left"
                    }`}
                    key={`${message.id}-${i}`}
                  >
                    {message.role === "assistant" ? (
                      <StreamingText
                        text={part.text}
                        isStreaming={
                          status === "in_progress" &&
                          messages[messages.length - 1]?.id === message.id
                        }
                      />
                    ) : (
                      part.text
                    )}
                  </div>
                );
              case "reasoning":
  return (
    <div
      key={`${message.id}-${i}`}
      className={`${
        message.role === "user" ? "text-right" : "text-left"
      }`}
    >
      {reasoningExpandedById[message.id] ? (
        <div className="mt-1">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            {part.text}
          </div>
          <button
            type="button"
            className="mt-1 text-xs text-zinc-400 dark:text-zinc-500 hover:underline"
            onClick={() =>
              setReasoningExpandedById((prev) => ({
                ...prev,
                [message.id]: false,
              }))
            }
          >
            Hide reasoning
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="mt-1 text-xs text-zinc-400 dark:text-zinc-500 hover:underline"
          onClick={() =>
            setReasoningExpandedById((prev) => ({
              ...prev,
              [message.id]: true,
            }))
          }
        >
          Show reasoning
        </button>
      )}
    </div>
  );


            }
          })}
        </div>
      ))}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="fixed dark:bg-zinc-900 bottom-0 w-full max-w-md p-2 mb-8 border border-zinc-300 dark:border-zinc-800 rounded shadow-xl"
          value={input}
          placeholder="Say something..."
          onChange={(e) => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}

