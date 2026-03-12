import Post from "../post/Post";
import "./shopCard.css";
import { Posts } from "../../dummyData";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, NavDropdown, Navbar, Nav } from "react-bootstrap";
import SellCard from "../../components/sellCard/SellCard";
import {  Row,Col, Modal, Button,Form } from "react-bootstrap";

export default function shopCard() {
  return (
   
    <div  className="Container">

<Container  fluid>
<SellCard/>
<Container className="Container m-3" fluid>

 
<div class="card mb-3">
  <div class="card-title m-2">
  <img className="sidebarFriendImg" src="assets/person/1.jpeg" alt="img" />
  <span className="sidebarFriendName">kawtar sadik</span>
  </div>
  <div class="card-body m-2">
   

    <div class="d-flex flex-row flex-nowrap overflow-auto">
  <div class="FlowerCard card card-block m-2" >
    <div class="card">
      <img src="assets/flowers/2.jpg" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 className="card-title">Card title</h5>
        <p class="">
        <div className="d-flex justify-content-between mb-3">
                <p className="">HP Notebook</p>
                <span className="text-dark ">$999</span>
         
         </div>
         <div>
       <p class="text-muted ">
          Available: <span class="fw-bold">6</span>
         </p>
        </div>
        </p>
      </div>
    </div>
  </div>
  <div class="FlowerCard card card-block m-2">
    <div class="card">
      <img src="assets/flowers/2.jpg" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 className="card-title">Card title</h5>
        <p class="">
        <div className="d-flex justify-content-between mb-3">
                <p className="">HP Notebook</p>
                <span className="text-dark ">$999</span>
         
         </div>
         <div>
       <p class="text-muted ">
          Available: <span class="fw-bold">6</span>
         </p>
        </div>
        </p>
      </div>
    </div>
  </div>
  <div class="FlowerCard card card-block m-2">
    <div class="card">
      <img src="assets/flowers/2.jpg" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 className="card-title">Card title</h5>
        <p class="">
        <div className="d-flex justify-content-between mb-3">
                <p className="">HP Notebook</p>
                <span className="text-dark ">$999</span>
         
         </div>
         <div>
       <p class="text-muted ">
          Available: <span class="fw-bold">6</span>
         </p>
        </div>
        </p>
      </div>
    </div>
  </div>
  <div class="FlowerCard card card-block m-2">
    <div class="card">
      <img src="assets/flowers/2.jpg" class="card-img-top" alt="..." />
      <div class="card-body">
        <h5 className="card-title">Card title</h5>
        <p class="">
        <div className="d-flex justify-content-between mb-3">
                <p className="">HP Notebook</p>
                <span className="text-dark ">$999</span>
         
         </div>
         <div>
       <p class="text-muted ">
          Available: <span class="fw-bold">6</span>
         </p>
        </div>
        </p>
      </div>
    </div>
  </div>
 

  
  </div>
   <Button variant="primary m-2 float-end">see all</Button>

  </div>  

</div> 



  </Container>
  </Container>

    </div>
  
  );
}
