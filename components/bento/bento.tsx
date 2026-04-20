import { cn } from "@/utlis/cn";
import React from "react";
import Card1 from "../section/card1";
import Card2 from "../section/card2";
import Card3 from "../section/card3";
import Card4 from "../section/card4";

const bento = () => {
  return (
    <>
      <Card1 />
      <div className="w-full grid grid-cols-2 gap-2 mt-3">
        <Card2 />
        <div className="flex flex-col gap-2">
          <Card3 />
          <Card4 />
        </div>
      </div>
    </>
  );
};

export default bento;
