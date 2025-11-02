import React from 'react';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';




const Recharts = ({ratings}) => {
    const data = ratings;
    return (
        <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        layout="vertical" 
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      > 
        <XAxis type="number" />    
        
        <YAxis dataKey="name" type="category" />
          
        <Tooltip />
        
        <Bar dataKey="count" fill="#f59e0b" /> 
      </BarChart>
    </ResponsiveContainer>
    );
};

export default Recharts;