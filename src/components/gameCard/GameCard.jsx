import React,{useState} from "react";
import Post from "../post/Post";
import "./gameCard.css";
import { Posts } from "../../dummyData";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row,Card, Col, Button,Form } from "react-bootstrap";

export default function GameCard() {



  return (
   
  
<Container className="Container" >

 
<Card className="Gamecard text-white m-3 bg-light" style={{ width: '18rem' }} >
      <Card.Img src="assets/login/bg1.jpg" alt="Card image" className=""  />
      <Card.ImgOverlay>
        <Card.Title>Game Name</Card.Title>
     
      </Card.ImgOverlay>
      <Card.Body className="">
       <Button className="float-end btn"> play Now</Button>
       </Card.Body>
    </Card>
    <Card className="Gamecard text-white m-3" style={{ width: '18rem' }} >
      <Card.Img src="assets/login/bg1.jpg" alt="Card image" className=""  />
      <Card.ImgOverlay>
        <Card.Title>Game Name</Card.Title>
     
      </Card.ImgOverlay>
      <Card.Body className="">
       <Button className="float-end btn"> play Now</Button>
       </Card.Body>
    </Card>
    

  </Container>
  
  );
}
