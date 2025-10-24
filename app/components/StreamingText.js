"use client";

import { useState, useEffect } from "react";

export default function StreamingText({
  text,
  isStreaming = false,
  speed = 50,
}) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (text !== displayedText + text.slice(currentIndex)) {
      setDisplayedText("");
      setCurrentIndex(0);
    }
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, speed]);

  return (
    <span className="inline-block">
      {displayedText}
      {isStreaming && currentIndex < text.length && (
        <span className="typing-cursor">|</span>
      )}
    </span>
  );
}

