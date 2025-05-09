export async function generateMetadata({ params }) {
    const productId = params;

    try {
        // Fetch product data
        const productData = await fetch(`https://shokherbazar-server-three.vercel.app/products/${productId}`)
            .then(async (res) => {
                if (!res.ok) {
                    throw new Error('Failed to fetch product data');
                }
                return await res.json();
            })
            .catch(() => null); // Return null if there’s an error

        // Set fallback values if productData is null or incomplete
        const title = productData?.title || 'Default Title';
        const description = productData?.short || 'Default description';
        const imageUrl = productData?.image || '/default-image.jpg';

        return {
            title,
            description,
            openGraph: {
                title,
                description,
                images: [
                    {
                        url: imageUrl,
                        width: 800,
                        height: 600,
                        alt: title,
                    },
                ],
                url: `https://shokherbazar-server-three.vercel.app/products/${productId}`,
                type: 'website',
            },
        };
    } catch (error) {
        console.error('Error generating metadata:', error);

        // Return fallback metadata in case of error
        return {
            title: 'Default Title',
            description: 'Default description',
            openGraph: {
                title: 'Default Title',
                description: 'Default description',
                images: [
                    {
                        url: '/default-image.jpg',
                        width: 800,
                        height: 600,
                        alt: 'Default Image',
                    },
                ],
                url: `https://shokherbazar-server-three.vercel.app/products/${productId}`,
                type: 'website',
            },
        };
    }
}

const Page = () => {
    return (
        <div className="mt-44">
            dynamic meta data
        </div>
    );
};

export default Page;
