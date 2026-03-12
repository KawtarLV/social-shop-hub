import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Feed from "../../components/feed/Feed";
import Rightbar from "../../components/rightbar/Rightbar";
import "./home.css"

export default function Home() {
  // console.log(window.location)
  return (
   
    <div className="bodyhome">
      <Topbar />

      <div className="homeContainer">
            <Sidebar />
   
           <Feed />
         
            <Rightbar/>
      </div>
    </div>
  );
}
