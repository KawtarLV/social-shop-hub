
import  React,{ useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./login.css";
import * as Icon from 'react-bootstrap-icons';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { login } from '/Users/kawtar/my-app/src/reducers/login_reducer'
import { Container, Row, Col, Button } from "react-bootstrap";
import {Route,Routes,Link} from 'react-router-dom'



export default function Login() {

  const loginInfo = useSelector((state)=> state.login)

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [myLogin , setMyLogin] = useState({email : '' , password : ''})
  // const [loginData , setloginData] = useState({email : '' , password : ''})

  const [styles , setStyles] = useState({background : 'white'})
  const [msg , setMsg] = useState('')


  if (loginInfo.isConnected){
    navigate('/Home')
}







  const getValue = (e) => {
    setMyLogin(prevLogin=>({
        ...prevLogin,
        [e.target.name] : e.target.value
    }))
  } 
  const Valider = () => {
    if(myLogin.email != ''  && myLogin.password != '') {

        dispatch(login(myLogin))
        if (loginInfo.isConnected == true) {
            navigate('/Home')
        } else {
           setMsg('email or password incorrecte')
           setStyles({color:'red'})
        }
    } 
   else {
    setMsg('Tout les champs sont obligatoire!!')
    setStyles({color:'red'})
}  }







  return (
    

<Container className="myComtainer  container-fluid" fluid>
<Row  >
        <Col>
        
        <img
      src='logo.png'
      className='mylogo '
      alt=''
    />
    </Col>
       
      </Row>
      <Row xs={1} lg={2} md={1} className="mt-5">
        <Col>
            <p className="fw-bold mytext  lh-sm">
             Connect with friends and the world around you on Lamasocial. friends  and the world around you on Lamasocial.
             around you on Lamasocial.world around you on world.  
           </p>
           <div className=" myimg ">
           <img
            src='/assets/login/signin-image.jpg'
            className=''
            alt=''
           /></div>
        </Col>
        <Col className="col2  ">
      <div  className="myform">
        <form >
        <div class="form-group row m-2 ">
           <h1 class="text-center fw-bolder"> Welcome </h1>
        </div>
        {myLogin.email}, {myLogin.password}
        <br/>
  
  <div class="form-group row m-2">
    <label for="staticEmail" class="col-sm-2 col-form-label">Email</label>
    <div class="col-sm-7">
      <input type="text"  class="form-control" placeholder="email@gmail.com..."  name='email' onChange={getValue} />
    </div>
  </div>


  <div class="form-group row m-2">
    <label for="inputPassword" class="col-sm-2  col-form-label">Password</label>
    <div class="col-sm-7 ">
      <input type="password" class="form-control"  placeholder="Password"  name='password' onChange={getValue}/>
    </div>
  </div>
    
  <div class="form-group row m-2">
             <span className="text-center">
              dont have a Account ? <span className=""><a href="/Register" >sign up</a></span>
            </span>   
  </div>

<div class="form-group  text-center m-2   ">
 <Button class="btn btn-success  inputForm" type="submit"   ><a href="/Home" >Submit</a> </Button>
   
  </div>
  <span  style={styles} >{msg}</span>
  </form>
  </div>

        </Col>
    
      </Row>
      {/* <Row xs="auto">
        <Col>1 of 3</Col>
        <Col>2 of 3</Col>
        <Col>3 of 3</Col>
      </Row> */}

  {/* <nav class="navbar fixed-bottom navbar-dark bg-primary ">

            <div class="navbar-nav d-inline  ">
                <a href="#" class="nav-item nav-link active ">Home</a>
                <a href="#" class="nav-item nav-link">Profile</a>
                <a href="#" class="nav-item nav-link">Messages</a>
                <a href="#" class="nav-item nav-link disabled" tabindex="-1">Reports</a>
            </div>
</nav> */}
   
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




//     <div className="login row ">
//       <div className="loginWrapper  ">
//         <div className="loginLeft col-sm-4">
//           <div className="Logo"></div>
//           <p className="loginDesc">
//             Connect with friends and the world around you on Lamasocial.   friends 
//             and the world around you on Lamasocial.
//              around you on Lamasocial.
//           </p>
//         </div>
//         <div className="loginRight col-sm-4 ">
//  <div className="loginBox">
 
//                  <h1> <span className="loginRegisters">login </span></h1> 
          //        <div className="bigdiv">
          //     <div className="divInput"><Icon.EnvelopeAtFill className="icon"/><input placeholder="Email" className="loginInput" /></div>
          //  <div className="divInput"> <Icon.LockFill className="icon"/><input placeholder="Password " className="loginInput" /></div>
          //  </div>
          //   <span className="loginForgot">Forgot Password?</span>
          //   <button className="loginButton">LogIn</button>

          //   <span className="loginRegister">
          //     dont have a Account ? <span className="loginRegisterSpan">sign up</span>
          //   </span>
          // </div>
//         </div>
//       </div>
//     </div>
  );
}
