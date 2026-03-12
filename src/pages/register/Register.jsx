import "./register.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, nav,Form,Button } from "react-bootstrap";





export default function Register() {
  return (

 <Container className="myCoNtainer" fluid >

  <Row  >
      <Col >
          
          <img
        src='logo.png'
        className='myLogo '
        alt=''
          />
      </Col>
      {/* <Col >

      </Col> */}
       
    </Row>
<Row>
  <Col>
    <Form className="myForm " xs={1} lg={2} md={1}>
    <Row className="mb-3" >
      <Form.Group as={Col} controlId="formGridEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control className="control" type="email" placeholder="Enter email" />
      </Form.Group>

      <Form.Group as={Col} controlId="formGridPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control className="control" type="password" placeholder="Password" />
      </Form.Group>
    </Row>

    <Form.Group className="mb-3" controlId="formGridAddress1">
      <Form.Label>Address</Form.Label>
      <Form.Control className="control" placeholder="1234 Main St" />
    </Form.Group>

    <Form.Group className="mb-3" controlId="formGridAddress2">
      <Form.Label>Address 2</Form.Label>
      <Form.Control className="control" placeholder="Apartment, studio, or floor" />
    </Form.Group>

    <Row className="mb-3">
      <Form.Group as={Col} controlId="formGridCity">
        <Form.Label>City</Form.Label>
        <Form.Control className="control" />
      </Form.Group>

      <Form.Group as={Col} controlId="formGridState">
        <Form.Label>State</Form.Label>
        <Form.Select defaultValue="Choose..." className="control">
          <option>Choose...</option>
          <option>...</option>
        </Form.Select>
      </Form.Group>

      <Form.Group as={Col} controlId="formGridZip">
        <Form.Label>Zip</Form.Label>
        <Form.Control  className="control"/>
      </Form.Group>
    </Row>

    <Form.Group className="mb-3" id="formGridCheckbox checkbox-wrapper-5">
    <div class="checkbox-wrapper-5">
      <div class="check">
    <input id="check-5" type="checkbox"  />
    <label for="check-5"></label>
     </div>  <Form.Label>bla blablaaaaa</Form.Label>
    </div> 
      </Form.Group>

    <Button variant="success text-center m-2 float-end btn " type="submit">
      Submit
    </Button>
  </Form>
</Col>
<Col className="mycol">
<div className=" IMAGE ">
   <img
     src='/assets/login/signup-image.jpg'
     className=''
     alt=''
 /></div>
</Col>
</Row>





<div className="mynavbarsmall">
<nav class="navbar bg-transparent fixed-bottom">
  <div class="container-fluid">
    <span class="navbar-text">
      Navbar text with an inline element
    </span>
    <ul className="list-inline " >
      <li class="list-inline-item">1</li>
      <li class="list-inline-item">2</li>
      <li class="list-inline-item">3</li>
    </ul>
  </div>
</nav>
</div> 


</Container>






  
  );
}
