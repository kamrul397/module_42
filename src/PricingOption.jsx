import React, { use } from "react";
import PricingCard from "./PricingCard";
import DaisyCard from "./DaisyCard";

const PricingOption = ({ pricingPromise }) => {
  const priingDataUse = use(pricingPromise);
  console.log(priingDataUse);
  return (
    <div>
      <h2 className="text-4xl font-bold text-center my-8">Pricing Option</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {/* {priingDataUse.map((pricing) => (
          <PricingCard key={pricing.id} option={pricing} pricing={pricing} />
        ))} */}
        {priingDataUse.map((pricing) => (
          <DaisyCard key={pricing.id} pricing={pricing} />
        ))}
      </div>
    </div>
  );
};

export default PricingOption;
