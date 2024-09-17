import OrderDetails from '@/Components/Shared/OrderDetails';
import React from 'react';

const page = ({ params }) => {
  
    return (
        <div className="mt-44">
        <OrderDetails params={params}></OrderDetails>
        </div>
    );
};

export default page;