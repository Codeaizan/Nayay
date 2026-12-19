"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function FeedbackWidget() {
  const { isHindi } = useLanguage();
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-on-surface-variant">
        {isHindi ? "क्या यह कानूनी व्याख्या उपयोगी थी?" : "Was this legal clarification helpful?"}
      </span>
      <button
        onClick={() => setFeedback("up")}
        className={`p-1.5 rounded-md hover:bg-surface-container transition-colors cursor-pointer ${
          feedback === "up" ? "bg-secondary-container text-on-secondary-container font-bold" : "text-on-surface-variant"
        }`}
        type="button"
        title={isHindi ? "हाँ, उपयोगी है" : "Helpful"}
      >
        👍
      </button>
      <button
        onClick={() => setFeedback("down")}
        className={`p-1.5 rounded-md hover:bg-surface-container transition-colors cursor-pointer ${
          feedback === "down" ? "bg-error-container text-on-error-container font-bold" : "text-on-surface-variant"
        }`}
        type="button"
        title={isHindi ? "और स्पष्टता चाहिए" : "Not helpful"}
      >
        👎
      </button>
      {feedback && (
        <span className="text-secondary font-medium text-[11px] animate-fade-in">
          {feedback === "up"
            ? isHindi
              ? "आपकी पुष्टि के लिए धन्यवाद!"
              : "Thank you for confirming!"
            : isHindi
            ? "प्रतिक्रिया कानूनी ऑडिट के लिए दर्ज की गई।"
            : "Feedback recorded for legal audit."}
        </span>
      )}
    </div>
  );
}
