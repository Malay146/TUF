import React from 'react'

const card2 = () => {
  return (
    <div className="w-full rounded-2xl bg-pink-300 h-140 flex flex-col p-6">
          <Title />

          <Placeholder />
        </div>
  )
}

export default card2

const Title = () => {
    return(
         <div className="w-full flex flex-col p-6">
        <h1 className="text-2xl font-bold text-pink-800">
          Celebrate Milestones  
        </h1>
        <p className="text-sm text-pink-700 max-w-3/4 font-semibold">
            Instant alerts and weekly-digests to keep your team aligned and celebrate wins
        </p>
      </div>
    )
}

const Placeholder = () => {
    return(
        <div className="size-90 rounded-2xl bg-pink-100 m-auto"></div>
    )
}