import React from "react";

const card3 = () => {
  return (
    <div className="w-full rounded-2xl bg-orange-300 h-80 mt-8">
      <Title />
      <Placeholder />
    </div>
  );
};

export default card3;

const Title = () => {
    return(
         <div className="w-full flex flex-col p-6">
        <h1 className="text-xl font-semibold text-orange-800">
          Automatic enrichment
        </h1>
        <p className="text-sm text-orange-700 max-w-3/4">
          Automatically enrich your customer profiles and their users powered by GPT
        </p>
      </div>
    )
}

const Placeholder = () => {
    return(
        <div className="w-120 mt-auto h-50 bg-orange-100 rounded-t-2xl mx-auto relative">
            <div className="size-14 rounded-full bg-orange-400 absolute shadow-md -right-2 -top-5"></div>
            <div className="size-14 rounded-full bg-orange-500 absolute shadow-md -right-12 -top-5"></div>
        </div>
    )
}
