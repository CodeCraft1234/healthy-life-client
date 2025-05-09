
import AdminDashboard from "./AdminDashboard";

const Dashboard = ({ showSidebar }) => {



  return (
        <div
          className={` bg-[#dfd8d8] w-44 min-h-screen lg:fixed text-black  ${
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
