import axios from "axios";

const AxiosPublic=axios.create({
 
    baseURL:'https://shokherbazar-server-three.vercel.app'
})
const useAxiosPublic = () => {
    return AxiosPublic
};

export default useAxiosPublic;