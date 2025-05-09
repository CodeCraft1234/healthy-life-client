import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";



const useSocialLinks = () => {
  const AxiosPublic = useAxiosPublic();

  const { refetch, data: socialLinks = null } = useQuery({
    queryKey: ['socialLinks'],
    queryFn: async () => {
      const res = await AxiosPublic.get(`/socialLinks`);
      return res.data; // Expecting a single object from the backend
    },
  });

  return [socialLinks, refetch];
};

export default useSocialLinks;
