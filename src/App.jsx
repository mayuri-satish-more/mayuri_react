
import './App.css';
import Froms from './Components/Froms';
import About from './Components/About';
import CustomNavbar from './Components/Navbar';
// import {BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// import { Navigate } from 'react-router-dom';

function App() {
  return (
    <>
      <CustomNavbar />
    <About/> 
     <Froms heading="Welcome to my static website"/> 


      {/* <Router>
      <div>
        <nav>
          <ul>
            <li><Link to="/home">Home </Link></li>
            <li><Link to="/about-us">About2</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/users">users</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about-us" element={<About2/>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </div>
      </Router> */}
    </>

  );
}

// function Home (){
//   return <h1>Home</h1>
// };

// function About2(){
//   return <h2>About Us</h2>
// };

// function Contact(){
//   return <h3>Contact</h3>
// };

// function Users (){
//   return <h4>Users</h4>
// };


export default App;

