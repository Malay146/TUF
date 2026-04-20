import React from "react";

const card4 = () => {
  return (
    <div className="w-full rounded-2xl bg-green-300 h-80">
     <Title />
      <Placeholder />
    </div>
  );
};

export default card4;

const Title = () => {
    return(
         <div className="w-full flex flex-col p-6">
        <h1 className="text-xl font-semibold text-green-800">
          Intergrate with your CRM
        </h1>
        <p className="text-sm text-green-700 max-w-3/4">
          Connect June to your CRM and sync product usage with your CS and sales team
        </p>
      </div>
    )
}

const Placeholder = () => {
    return(
        <div className="w-120 mt-auto h-50 bg-green-100 rounded-tl-2xl ml-auto"></div>
    )
}