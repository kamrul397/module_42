import React from "react";
import FeatureCard from "./FeatureCard";

const PricingCard = ({ pricing }) => {
  const { name, price, description, features } = pricing;
  return (
    <div className="border-2 border-purple-500 m-2  rounded-lg shadow-lg flex flex-col">
      {/* Card Header */}
      <div>
        <h3 className="text-2xl font-bold text-center">{name}</h3>
        <p className="text-center text-5xl font-extrabold">${price}</p>
      </div>

      {/* Card Body */}
      <div className="p-2 m-2 border-2 border-purple-300 rounded-lg flex flex-col flex-1">
        <p>{description}</p>
        <div className="mt-4 space-y-2 flex-1">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>

        {/* Button at bottom */}
        <button className="btn w-full mt-auto">Wide</button>
      </div>
    </div>
  );
};

export default PricingCard;
