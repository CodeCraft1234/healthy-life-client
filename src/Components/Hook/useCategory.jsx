import { useQuery } from "@tanstack/react-query"
import useAxiosPublic from "./useAxiosPublic"

const useCategory= () => {

    const AxiosPublic=useAxiosPublic()
    const { refetch, data: category=[]}=useQuery({
        queryKey:['category'],
        queryFn: async () => {
            const res=await AxiosPublic.get(`/category`)
            return res.data
        }
    })
        console.log(category)
        return [category,refetch]

}

export default useCategory;