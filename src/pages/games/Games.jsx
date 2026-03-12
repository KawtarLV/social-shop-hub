import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import GameCard from "../../components/gameCard/GameCard";

import Rightbar from "../../components/rightbar/Rightbar";


import "./games.css"

export default function Games() {
  return (
    <div className="bodyGame">
      <Topbar />

      <div className="homeContainer">
        
        <Sidebar />
        <GameCard/>
      

      
      </div>
    </div>
  );
}
