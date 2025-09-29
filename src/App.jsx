import DaisyNav from "./components/DaisyNav";
import Navbar from "./components/Navbar";
import PricingOption from "./PricingOption";
import React, { Suspense } from "react";

const pricingPromise = fetch("pricingData.json").then((res) => res.json());
console.log(pricingPromise);
function App() {
  return (
    <>
      <header>
        {/* <DaisyNav></DaisyNav> */}
        <Navbar></Navbar>
      </header>
      <main>
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-screen">
              <span className="loading loading-dots loading-xl"></span>
            </div>
          }
        >
          <PricingOption pricingPromise={pricingPromise}></PricingOption>
        </Suspense>
      </main>
    </>
  );
}

export default App;
