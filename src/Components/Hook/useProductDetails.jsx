import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useProductDetails = (id) => {
  const AxiosPublic = useAxiosPublic();

  const { refetch, data: productDetails = null, isLoading, isError } = useQuery({
    queryKey: ['productDetails', id],
    queryFn: async () => {
      const res = await AxiosPublic.get(`/productDetails/${id}`);
      return res.data;
    },
    enabled: !!id, 
  });

  return { productDetails, refetch, isLoading, isError };
};

export default useProductDetails;
