import React from 'react';
import img from '../../assets/error-404.png'
import { Link } from 'react-router';
const Error = () => {
    return (
        <div className='mt-[50px]'>
           <img src={img} alt=""  className='mx-auto '/>
           <h1 className='text-center text-5xl font-bold mb-[20px] mt-[10px]'>Page Not Found</h1>
            <p className='text-center'>The page you are looking for is not available.</p>
            <div className="flex justify-center mt-6">
        <Link to={"/"} className="btn bg-[#7039e7] text-white">
          Go Back
        </Link>
      </div>

        </div>
    );
};

export default Error;