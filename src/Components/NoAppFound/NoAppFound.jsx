import React from 'react';
import pic from '../../assets/App-Error.png'

const NoAppFound = () => {
    return (
        <div className='text-center'>
            {/* BEFORE: <img src={pic} className='lg:mx-[450px]'/> 
            */}

            {/* FIX: Use 'block' and 'mx-auto' to center the image */}
            <img src={pic} className='block mx-auto' />

            <h1 className='text-3xl mt-[15px] '>OPPS!! APP NOT FOUND</h1>
            <p className='mt-[15px] '>The App you are requesting is not found on our system.  please try another apps</p>
        </div>
    );
};

export default NoAppFound;