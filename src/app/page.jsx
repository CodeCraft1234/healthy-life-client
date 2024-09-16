import AlwaysOrganic from '@/Components/LandingPage/AlwaysOrganic';
import Banner from '@/Components/LandingPage/Banner';
import ClientReview from '@/Components/LandingPage/ClientReview';
import Guarantee from '@/Components/LandingPage/Guarantee';
import LatestNews from '@/Components/LandingPage/LatestNews';
import OrganicProduct from '@/Components/LandingPage/OrganicProducts';
import Services from '@/Components/LandingPage/Services';
import Product from '@/Components/Product';
import React from 'react';

const HomePage = () => {
    return (
        <div className='min-h-screen '>
            <Banner></Banner>
            <OrganicProduct></OrganicProduct>
            <Services></Services>
            <Product></Product>
            <AlwaysOrganic></AlwaysOrganic>
            <ClientReview></ClientReview>
            <LatestNews></LatestNews>
            <Guarantee></Guarantee>
        </div>
    );
};

export default HomePage;