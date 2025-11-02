import React from 'react';
import iconDownload from "../../assets/icon-downloads.png"
import iconRating from "../../assets/icon-ratings.png"
import { Link } from 'react-router';

const ShowAllAppSIngle = ({app}) => {
    const { image, title, downloads, ratingAvg, id } = app;
    return (
        <div>
            
            <Link to={`/appDetails/${id}`}>
      <div className="card bg-base-100  shadow-sm">
        <figure className="px-5 pt-5">
          <img src={image} className="rounded-xl h-[200px]" />
        </figure>
        <div className="px-5 pt-5 py-5">
          <h1 className="font-bold">{title}</h1>

          <div className="flex flex-row justify-between mt-[10px]">
            <div className="badge badge-soft badge-accent">
              {" "}
              <img src={iconDownload} className="h-2.5 w-2.5" />
              {downloads}
            </div>
            <div className="badge badge-soft badge-warning">
              {" "}
              <img src={iconRating} className="h-2.5 w-2.5" />
              {ratingAvg}
            </div>
          </div>
        </div>
      </div>
    </Link>
        </div>
    );
};

export default ShowAllAppSIngle;