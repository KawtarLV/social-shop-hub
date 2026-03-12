import "./sidebar.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import * as Icon from 'react-bootstrap-icons';
import { Users } from "../../dummyData";
import CloseFriend from "../closeFriend/CloseFriend";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebarWrapper">
        <ul className="sidebarList">
        <li className="sidebarFriend">
      <img className="sidebarFriendImg" src="logo192.png" alt="img" />
      <span className="sidebarFriendName">kawtar sadik</span>
    </li>
<br/>
          <li className="sidebarListItem">
     <Icon.Flower1  size={25}></Icon.Flower1>
            <span className="sidebarListItemText">flowerpedia</span>
          </li>
          <li className="sidebarListItem">
    <Icon.ShopWindow size={25}></Icon.ShopWindow>
            <span className="sidebarListItemText">marketplace</span>
          </li>
          <li className="sidebarListItem">
   <Icon.Joystick size={25}></Icon.Joystick>
            <span className="sidebarListItemText">games</span>
          </li>
          <li className="sidebarListItem">
  <Icon.BookmarkHeart size={25}></Icon.BookmarkHeart>
           <span className="sidebarListItemText">around the world</span>
          </li>
    
          <li className="sidebarListItem">
          <Icon.Controller size={30}></Icon.Controller>
            <span className="sidebarListItemText">Jobs</span>
          </li>
        </ul>
        <hr className="sidebarHr" />
        <ul className="sidebarFriendList">
          {Users.map((u) => (
            <CloseFriend key={u.id} user={u} />
          ))}
        </ul>
      </div>
    </div>
  );
}
