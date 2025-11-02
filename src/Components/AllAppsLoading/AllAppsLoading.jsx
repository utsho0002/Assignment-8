import React from "react";

import ShowAllAppSIngle from "../ShowAllAppSIngle/ShowAllAppSIngle";


const AllAppsLoading = ({ data}) => {

  
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map(app=><ShowAllAppSIngle app={app} key={app.id}></ShowAllAppSIngle>)}
    </div>
        
    
  );
};

export default AllAppsLoading;
