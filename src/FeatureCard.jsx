import { CircleCheckBig } from "lucide-react";
import React from "react";

const FeatureCard = ({ feature }) => {
  return (
    <div className="flex items-center text-left text-xs mt-4 gap-2">
      <CircleCheckBig className="w-5 h-5 flex-shrink-0" />
      <span>{feature}</span>
    </div>
  );
};

export default FeatureCard;
