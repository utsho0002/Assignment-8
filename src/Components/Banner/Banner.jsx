import React from "react";
import playstore from "../../assets/playstore.png";
import appstore from "../../assets/appstore.png";
import hero from "../../assets/hero.png";
import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="text-center mt-[30px]">
      <h1 className="text-6xl font-bold">
        We Build <br /> <span className="text-[#814fe9]">Productive</span> Apps
      </h1>
      <p className="text-xl text-[#627382] mt-5 mb-5">
        At HERO.IO, we craft innovative apps designed to make everyday life
        simpler, smarter, <br /> and more exciting.Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>
      <Link
        to={"https://play.google.com/store/games?hl=en"}
        className="btn btn-outline mr-[20px]"
      >
        <img src={playstore} />
        Google Play
      </Link>
      <Link to={"https://www.apple.com/app-store/"} className="btn btn-outline">
        <img src={appstore} />
        App Store
      </Link>

      <div className="mt-[50px]">
        <img src={hero} className="mx-auto" />
      </div>
    </div>
  );
};

export default Banner;
