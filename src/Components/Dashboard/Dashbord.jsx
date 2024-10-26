import { useContext } from "react";
import AdminDashboard from "./AdminDashboard";
import { AuthContext } from "../AuthProvider";



const Dashboard = ({ showSidebar }) => {



  return (
        <div
          className={` bg-[#1b1b1b] w-44 min-h-screen lg:fixed text-white  ${
            showSidebar ? "block" : "hidden"
          } md:block`}
        >
          <ul className="menu  text-center text-base">
            
               <AdminDashboard></AdminDashboard> 
          </ul>
        </div>
  );
};

export default Dashboard;
