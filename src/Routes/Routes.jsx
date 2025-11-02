import React, { Component } from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Components/Root/Root';
import Error from './Error/Error';
import Home from '../Pages/Home';
import HomeApp from '../Components/HomeApps/HomeApp';
import AppDetails from '../Components/AppDetails/AppDetails';
import AllApps from '../Pages/AllApps';
import Installation from '../Pages/Installation';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Error></Error>,

    children:[
        {
            index:true,
            path:"/",
            Component:Home,
            loader:()=>fetch('/HomeApps.json')
        },

        {
          path:'/apps',
          Component: AllApps,
          loader:()=>fetch('/AllApps.json')
        },

        {
          path:"/appDetails/:id",
          loader:()=>fetch('/AllApps.json'),
          Component: AppDetails
        },

        {
          path:'/installation',
          Component: Installation
        }
    ]
  },
]);