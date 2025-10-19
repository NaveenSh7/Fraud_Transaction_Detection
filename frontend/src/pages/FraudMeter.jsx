// FraudMeter.jsx
import React from "react";

export default function FraudMeter({ probability }) {
  // probability: 0 to 1
  const percent = probability.toFixed(2);
  // Gradient color based on probability
  let bgColor;
  if (percent < 40) bgColor = "bg-green-500";
  else if (percent < 75) bgColor = "bg-yellow-500";
  else bgColor = "bg-red-500";

  return (
    <div className="w-full max-w-xl mx-auto mt-8">
      <div className="relative h-12 w-full rounded-full bg-transparent overflow-hidden shadow-inner border border-gray-400">
        <div
          className={`${bgColor} h-full transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="text-center mt-3 text-lg font-bold text-gray-700">
        Risk: {percent}%
      </div>
    </div>
  );
}