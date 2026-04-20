import { cn } from '@/utlis/cn';
import React from 'react'

const Card1 = () => {
  return (
    <div className="w-full h-80 rounded-2xl bg-[#D1F1FD] flex justify-between items-start">
        <Title />
        <div className="w-[60%] h-[80%] bg-zinc-50 mt-auto rounded-tl-2xl p-4 relative">
          <InterCom />
          <TiltCard />
        </div>
      </div>
  )
}

export default Card1

const Title = () => {
    return(
        <div className="w-[40%] text-2xl font-bold flex flex-col text-[#4C7891] p-10">
          <span className="">We automatically generate</span>
          <span>reports for each of your</span>
          <span> customers</span>
        </div>
    )
}

const InterCom = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "w-80 h-full bg-zinc-500 mt-auto rounded-2xl pt-4 shadow-md",
        className,
      )}
    >
      <div className="w-full pt-4 bg-zinc-100 flex flex-col items-center justify-center h-full px-6">
        <div className="w-full flex p-2 gap-2 pb-8">
          <div className="size-14 bg-blue-800 rounded-lg relative">

            <span className='size-4 rounded-full bg-green-500 absolute bottom-0 right-0'></span>
          </div>
          <div className="flex flex-col justify-center">
            <h4 className="text-md font-semibold">Intercom</h4>
            <p className="text-sm text-zinc-400">Joined 9 Feb 2023</p>
          </div>
        </div>

        <div className="w-full flex flex-col gap-2">
          <div className="w-full flex justify-between items-center">
            <div className="flex items-center justify-center gap-2">
              <div className="size-4 bg-blue-900 rounded-full"></div>
              <span className='text-xs font-medium text-zinc-500'>Team seats</span>
            </div>
            <span className='text-xs font-medium text-zinc-900'>50</span>
          </div>

          <div className="w-full flex justify-between items-center">
            <div className="flex items-center justify-center gap-2">
              <div className="size-4 bg-blue-900 rounded-full"></div>
              <span className='text-xs font-medium text-zinc-500'>Active seats</span>
            </div>
            <span className='text-xs font-medium text-zinc-900'>22</span>
          </div>

          <div className="w-full flex justify-between items-center">
            <div className="flex items-center justify-center gap-2">
              <div className="size-4 bg-blue-900 rounded-full"></div>
              <span className='text-xs font-medium text-zinc-500'>Active last 7 days</span>
            </div>
            <span className='text-xs font-medium text-zinc-900'>True</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TiltCard = () => {
  return (
    <div className="w-70 h-65 rounded-xl bg-zinc-300 border border-zinc-200 absolute -bottom-5 right-0 -rotate-5"></div>
  );
};
