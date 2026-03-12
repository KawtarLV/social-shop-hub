import "./topbar.css";
import SidebarMenu from 'react-bootstrap-sidebar-menu';
import { useNavigate,Link} from "react-router-dom" 

import 'bootstrap/dist/css/bootstrap.min.css';
import * as Icon from 'react-bootstrap-icons';
import { Container, NavDropdown, Navbar, Nav } from "react-bootstrap";

export default function Topbar() {
  return (
    <Navbar collapseOnSelect expand="lg" bg="success" variant="dark">
    <Container>
      <Navbar.Brand href="#home" className="">
      <img
      src='logo.png'
      className='NavLogo '
      alt=''
    />

      </Navbar.Brand>
  
      <form className="form-inline  " md="2">
    
        <input className="form-control inputForm form-control-sm ml-3 w-75 rounded-pill" type="text" placeholder="Search" aria-label="Search" />
      </form>

      <Navbar.Toggle aria-controls="responsive-navbar-nav " />
      <Navbar.Collapse id="responsive-navbar-nav ">
        <Nav className="me-auto navelement ">
          <Nav.Link href="#features" className="element"><Link to="/login"><Icon.House size={30} className="text-light"></Icon.House></Link><p className="littelSpan text-light ms-3 d-inline">home</p></Nav.Link>
          <Nav.Link href="#pricing" className="element"><Icon.Wikipedia size={30} className="text-light"></Icon.Wikipedia><p className="littelSpan text-light ms-3 d-inline">floarpedia</p></Nav.Link>
          <Nav.Link href="#pricing" className="element"><Icon.BagHeart size={27} className="text-light"></Icon.BagHeart><p className="littelSpan text-light ms-3 d-inline">for me</p></Nav.Link>
          <Nav.Link href="#pricing" className="element"><Icon.Shop size={27} className="text-light"></Icon.Shop><p className="littelSpan text-light ms-3 d-inline">shop</p></Nav.Link>
          <Nav.Link href="#pricing" className="element"><Icon.Controller size={30} className="text-light"></Icon.Controller><p className="littelSpan text-light ms-3 d-inline">games</p></Nav.Link>
          <Nav.Link href="#pricing" className="element"><Icon.Scissors size={27} className="text-light"></Icon.Scissors><p className="littelSpan text-light ms-3 d-inline">jobs</p></Nav.Link>

        </Nav>
      <Nav >
    
      <NavDropdown title="accunt" id="collasible-nav-dropdown">
        
            <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
            <NavDropdown.Item href="#action/3.2">
              Another action
            </NavDropdown.Item>
            <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action/3.4">
              Separated link
            </NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar.Collapse>

    </Container>
  </Navbar>




    // <div className="topbarContainer">
    //   <div className="topbarLeft">
    //     <span className="logo">Lamasocial</span>
    //   </div>
    //   <div className="topbarCenter">
    //     <div className="searchbar">

    //       <input
    //         placeholder="Search for friend, post or video"
    //         className="searchInput"
    //       />
    //     </div>
    //   </div>
    //   <div className="topbarRight">
    //     <div className="topbarLinks">
    //       <span className="topbarLink">Homepage</span>
    //       <span className="topbarLink">Timeline</span>
    //     </div>
    //     <div className="topbarIcons">
    //       <div className="topbarIconItem">

    //         <span className="topbarIconBadge">1</span>
    //       </div>
    //       <div className="topbarIconItem">
   
    //         <span className="topbarIconBadge">2</span>
    //       </div>
    //       <div className="topbarIconItem">
       
    //         <span className="topbarIconBadge">1</span>
    //       </div>
    //     </div>
    //     <img src="/assets/person/1.jpeg" alt="" className="topbarImg"/>
    //   </div>
    // </div>
  );
}
