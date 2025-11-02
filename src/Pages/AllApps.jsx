import React, { useState } from "react";
import { useLoaderData } from "react-router";
import HomeApp from "../Components/HomeApps/HomeApp";
import AllAppsLoading from "../Components/AllAppsLoading/AllAppsLoading";
import NoAppFound from "../Components/NoAppFound/NoAppFound";

const AllApps = () => {
  const data = useLoaderData();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredApps = data.filter((app) =>
    app.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="text-center mt-[40px]">
        <h1 className="text-3xl font-bold">Our All Apps</h1>
        <p>
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="lg:flex justify-between mt-10 mb-[30px]">
        <h1>
          {" "}
          <u>({filteredApps.length}) Apps Found</u>
        </h1>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            required
            placeholder="Search"
            value={search}
            onChange={handleSearch}
          />
        </label>
      </div>

      <div className=" mt-[40px]">
        {
            (filteredApps.length>0) ?
                <AllAppsLoading data={filteredApps}></AllAppsLoading>
                :
                <NoAppFound></NoAppFound>
            
        }
        
      </div>
    </div>
  );
};

export default AllApps;
