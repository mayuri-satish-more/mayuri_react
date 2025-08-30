
import { Navbar, Nav, Container} from 'react-bootstrap';
// import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom';
// import { Navigate } from 'react-router-dom';

function CustomNavbar() {
  return (
    <>
    {/* <div>
    <Router> */}
<Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand to="#">My Website</Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link Href="#">contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
    
        </Container>
      </Navbar>

      {/* <Routes> */}
  {/* <Route path="/" element={<Navigate to="/home" replace />} />
  <Route path="home" element={<Home/>}></Route>
  <Route path="about" element={<About/>}></Route>
  <Route path="contact" element={<contact/>}></Route>
</Routes> */}
{/* </Router>
</div> */}
    </>
  );
}



// function Home (){
//   return <h1>Home</h1>
// };
// function About (){
//   return <h1>About</h1>
// };

// function contact (){
//   return <h1>contact</h1>
// };




export default CustomNavbar;




