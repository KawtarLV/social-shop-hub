import Post from "../post/Post";
import Share from "../share/Share";
import "./feed.css";
import { Posts } from "../../dummyData";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, NavDropdown, Navbar, Nav } from "react-bootstrap";

export default function Feed() {
  return (

    <div className="feed">
      <div className="feedWrapper">
        <Share />
        {Posts.map((p) => (
          <Post key={p.id} post={p} />
        ))}
      </div>
    </div>
 
  );
}
