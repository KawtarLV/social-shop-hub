import React,{useState} from "react";
import Post from "../post/Post";
import "./sellCard.css";
import { Posts } from "../../dummyData";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row,Col, Modal, Button,Form } from "react-bootstrap";

export default function SellCard() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);




  return (
   
   
<Container className="Container m-3" fluid>

 
<div class="card">
  <div class="card-title m-2">
  <img className="sidebarFriendImg" src="assets/person/1.jpeg" alt="img" />
  <span className="sidebarFriendName">kawtar sadik</span>
  </div>
  <div class="card-body m-2">
      <Row  xs={1} lg={2} md={1}>
  <Col className="container-fluid py-2">
    <div class="d-flex flex-row flex-nowrap overflow-auto">
  <div class="FlowerCard card card-block" >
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
  <div class="FlowerCard card card-block">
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
  <div class="FlowerCard card card-block">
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
  <div class="FlowerCard card card-block">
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
  <div class="FlowerCard card card-block">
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
  <div class="FlowerCard card card-block">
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
  <div class="FlowerCard card card-block">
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
  </Col>
<Col>

  <Button variant="primary" className="addBtn " onClick={handleShow}>
       +
     </Button>






      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add a new product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Form>
      <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
        <Form.Label column sm="2">
          Name
        </Form.Label>
        <Col sm="10">
          <Form.Control type="text"   defaultValue="lotus" />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
        <Form.Label column sm="2">
          Discription
        </Form.Label>
        <Col sm="10">
          <Form.Control type="text" placeholder="bla bla..." />
        </Col>
      </Form.Group>
      
      <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          price
        </Form.Label>
        <Col sm="10">
          <Form.Control  type="number" placeholder="10"/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
        <Form.Label column sm="2">
          image
        </Form.Label>
        <Col sm="10">
          <Form.Control type="file"  />
        </Col>
      </Form.Group>
   
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            ADD
          </Button>
        </Modal.Footer>
      </Modal>
    </Col>
</Row>
  </div> 
</div> 

  </Container>

  
  );
}
