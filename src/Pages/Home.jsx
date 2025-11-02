import React from 'react';
import Banner from '../Components/Banner/Banner';
import Review from '../Components/Review/Review';
import HomeApps from '../Components/HomeApps/HomeApps';
import { useLoaderData } from 'react-router';



const Home = () => {
    const data = useLoaderData();
   
    
    return (
        <div>
            <Banner></Banner>
            <Review></Review>
            <HomeApps data={data}></HomeApps>
        </div>
    );
};

export default Home;