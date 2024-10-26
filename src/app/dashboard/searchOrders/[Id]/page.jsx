import OrderDetailsSearch from '@/Components/Hook/OrdersDetailsSearch';
import React from 'react';

const page = ({params}) => {
    return (
        <div>
            <OrderDetailsSearch params={params}></OrderDetailsSearch>
        </div>
    );
};

export default page;