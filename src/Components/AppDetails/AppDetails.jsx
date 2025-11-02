import React, { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import download from "../../assets/icon-downloads.png";
import rating from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";
import Recharts from "../Recharts/Recharts";
import { toast } from "react-toastify";
const AppDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const appid = parseInt(id);
  const singleApp = data.find((app) => app.id === appid);
  const {
    image,
    title,
    companyName,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = singleApp;

  const [isInstalled, setInstalled] = useState(false);
  const handleInstall = () => {
    setInstalled(true);
    toast.success('Successfully installed!');
  };

  return (
    <div>
      <div className="flex items-center gap-6">
        <img src={image} alt="" className="h-3/12 w-3/12"/>
        <div>
          <h1 className="text-3xl font-bold mb-[10px]">{title}</h1>
          <p>
            Developed by: <span className="text-[#8857ea]">{companyName}</span>
          </p>
          <div className="divider"></div>
          <div className="lg:flex  gap-8">
            <div className="lg:mt-0 mt-[15px]">
              <img src={download} className="h-[30px] w-[30px]" />
              <p>Downloads</p>
              <h1 className="text-3xl font-bold">{downloads}</h1>
            </div>
            <div className="lg:mt-0 mt-[15px]">
              <img src={rating} className="h-[30px] w-[30px]" />
              <p>Average Ratings</p>
              <h1 className="text-3xl font-bold">{ratingAvg}</h1>
            </div>
            <div className="lg:mt-0 mt-[15px]">
              <img src={review} className="h-[30px] w-[30px]" />
              <p>Total Reviews</p>
              <h1 className="text-3xl font-bold">{reviews}</h1>
            </div>
          </div>

          <Link className="btn bg-[#00d390] mt-[25px] text-white" onClick={handleInstall} disabled={isInstalled}>
            {isInstalled ? 'Installed' : `Install Now (${size} MB)`}
          </Link>

        </div>
         
      </div>
     
          <div className="divider"></div>
          <h1 className="text-xl font-bold">Ratings</h1>
          <Recharts ratings={ratings}></Recharts>
          <div className="divider"></div>
          <p className="mt-[30px]"> <span className="text-xl font-bold" >Description <br /> </span>{description}</p>
    </div>
  );
};

export default AppDetails;
