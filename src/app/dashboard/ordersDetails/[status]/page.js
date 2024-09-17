'use client'
import OrderDetails from '@/Components/Shared/OrderDetails';
import React from 'react';


const page = ({params}) => {


    return (
        <div className="py-4 px-4 sm:px-6 lg:px-8">
          <OrderDetails params={params}></OrderDetails>
        </div>
    );
};

export default page;
