import React from "react";

const Review = () => {
  return (
    <div className="card bg-[linear-gradient(125.07deg,_rgba(99,46,227,1),_rgba(159,98,242,1)_100%)] text-white p-20">

     <h1 className="text-4xl font-bold text-center">Trusted by Millions, Built for You</h1>
     
     <div className="lg:flex justify-around mt-10 text-center">
        <div className="">
            <p>Total Downloads</p>
            <h1 className="text-5xl font-bold">29.6M</h1>
            <p>21% more than last month</p>
        </div>
        <div className="mt-[45px] lg:mt-0">
            <p>Total Reviews</p>
            <h1 className="text-5xl font-bold">906K</h1>
            <p>46% more than last month</p>
        </div>
        <div className="mt-[45px] lg:mt-0">
            <p>Active Apps</p>
            <h1 className="text-5xl font-bold">132+</h1>
            <p>31 more will Launch</p>
        </div>
        
     </div>

    </div>
  );
};

export default Review;
