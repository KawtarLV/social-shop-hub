import "./profile.css";
import Topbar from "../../components/topbar/Topbar";
import Sidebar from "../../components/sidebar/Sidebar";
import Feed from "../../components/feed/Feed";
import Rightbar from "../../components/rightbar/Rightbar";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, nav } from "react-bootstrap";



export default function Profile() {
  return (
    < >
      <Row>
        <Col>
      <Topbar />
      <div className="profile">
      <div className="profileRight">
      <div className="profileCover">
              <img
                className="profileCoverImg"
                src="assets/post/3.jpeg"
                alt=""
              />
            
              <div className="User">
              <img
                className="profileUserImg"
                src="assets/person/7.jpeg"
                alt=""
              />
           
        
                <span className="profileInfoName">Safak Kocaoglu</span>
      
          
            </div> 
            </div>

            </div>
      </div>
      </Col>
      </Row>
      <Container className="">
      <Row xs={1} lg={2} md={1} className="mt-5">
        <Col>


        <div className="info">
      <div className="infoWrapper">

        <div className="InfosSide">
      
         <div className="ProfileUserInfos">
         <ul class="list-group list-group-flush">
          <li class="list-group-item ">Cras justo odio</li>
          <li class="list-group-item">Dapibus ac facilisis in</li>
          <li class="list-group-item">Morbi leo risus</li>
          <li class="list-group-item">Porta ac consectetur ac</li>
        </ul> 
        
             </div>    
         </div>    
      
        <hr className=""/>
        <div className="Bottom">
          
        <button className=" btn bg-info ">Edite</button>
        </div>
      </div>
    </div>


        </Col> 

         <Col className="" >
       

            <Feed />
          
    
       </Col>
      </Row>
</Container>
    </>
  );
}
