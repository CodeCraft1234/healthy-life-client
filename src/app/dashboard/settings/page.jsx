'use client'

import AddAddress from "@/Components/Shared/AddAddress";
import AddBanner from "@/Components/Shared/AddBanner";
import AddLinks from "@/Components/Shared/AddLinks";
import AddLogos from "@/Components/Shared/AddLogos";
import AddNumber from "@/Components/Shared/AddNumber";


const Settings = () => {
    return (
        <div className=" py-8 mx-4"> 

           <div>
           <AddLogos></AddLogos>
           <AddBanner></AddBanner>
           <AddAddress></AddAddress>
           <AddNumber></AddNumber>
           <AddLinks></AddLinks>
           </div>
          
        </div>
    );
};

export default Settings;