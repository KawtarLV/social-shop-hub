import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import ShopCard from "../../components/shopCard/ShopCard";

import Rightbar from "../../components/rightbar/Rightbar";


import "./shop.css"

export default function Shop() {
  return (
    <div className="bodyShop">
      <Topbar />

      <div className="homeContainer">
        <Sidebar />
        <ShopCard/>
     
      </div>
    </div>
  );
}
