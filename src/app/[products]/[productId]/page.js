import ProductDetails from "@/Components/Products/ProductsDetails";

export async function generateMetadata({ params }) {
    const productId = params.productId;

    const productData = await fetch(`https://shokherbazar-server-three.vercel.app/products/${productId}`, { cache: 'no-store' })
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
            url: `https://shokherbazar-server-three.vercel.app/products/${productId}`,
            type: 'website',
        },
    };
}

const page = ({ params }) => {
  
    return (
        <div className="mt-28">
        <ProductDetails params={params}></ProductDetails>
        </div>
    );
};

export default page;