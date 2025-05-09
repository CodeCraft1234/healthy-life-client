import { useQuery } from "@tanstack/react-query"
import useAxiosPublic from "./useAxiosPublic"

const useUsers= () => {

    const AxiosPublic=useAxiosPublic()
    const { refetch, data: users=[]}=useQuery({
        queryKey:['products'],
        queryFn: async () => {
            const res=await AxiosPublic.get(`/users`)
            return res.data
        }
    })
        return [users,refetch]

}
export default useUsers;