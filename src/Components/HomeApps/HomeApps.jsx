import React from "react";
import HomeApp from "./HomeApp";
import { Link } from "react-router";

const HomeApps = ({ data }) => {
  return (
    <div className="mt-[50px]">
      <h1 className="text-center text-3xl font-bold mb-[10px]">Trending Apps</h1>
      <p className="text-center">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-[30px]">
        {data.map((app) => (
          <HomeApp app={app} key={app.id}></HomeApp>
        ))}
      </div>


      <div className="flex justify-center mt-6">
        <Link to={"/apps"} className="btn bg-[#7039e7] text-white">
          Show All
        </Link>
      </div>
    </div>
  );
};

export default HomeApps;
