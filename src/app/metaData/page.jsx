

export async function generateMetadata({ params }) {
    const productId = '668cf2ab10aa2ec50748220d'

    // You can fetch data here to generate dynamic metadata
    const productData = await fetch(`https://shokher-bazar.vercel.app/products/${productId}`)
        .then((res) => res.json());

    return {
        title: productData.title || 'Default Title',
        description: productData.short || 'Default description',
        openGraph: {
            title: productData.title || 'Default Title',
            description: productData.short || 'Default description',
            images: [
                {
                    url: productData.image || '/default-image.jpg',
                    width: 800,
                    height: 600,
                    alt: productData.title || 'Product Image',
                },
            ],
            url: `https://shokher-bazar.vercel.app/products/${productId}`,
            type: 'website',
        },
    };
}

const Page = () => {
    return (
        <div className="mt-44">
            dynamic meta data
        </div>
    );
};

export default Page;
