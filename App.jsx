// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import Head from "./head"
// import Body from "./body"
// import Foot from "./foot"
// import Uses from './usestate'
// import Card from './cards'



// import { BrowserRouter,Route,Routes } from "react-router-dom";
// import Homepage from "./pages/homepage"


// import Sign from "./pages/signup"
// import User from "./pages/users";
// import UserDetails from "./pages/usedetails";
// import Aboutpage from "./pages/aboutpage"
// import Contactpage from "./pages/contactpage"
// import Homedata from "./pages/homedata"
// import Funs  from "./pages/eform";
// import Myfun from "./login/uinfopage";
// import { BrowserRouter,Routes,Route } from "react-router-dom"
// import Mainpage from "./firstproject/mainpage"
// import Eventhomedata from "./firstproject/eventhomedata"
// import Homebtn from "./firstproject/homebutton"
// import Eventabout from "./firstproject/eventabout"
// import Traditioanl from "./firstproject/traditional"
// import Sign from "./firstproject/eventsignin"
// import Fun from "./firstproject/eventforms"
// import Overview from "./firstproject/eventoverview"
// import Contact from "./firstproject/eventcontact"
// import Form from "./pages/form"
// import Userdetails from "./assets/usedata"

// import Homedata from "./firstproject/eventhomedata"
// import Table from "./login/tables";

// import Header from "./projectspace/header"
  
   
   {/* <Navbar/> */}
   {/* <Sign /> */}

// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './projectspace/Header';
// import FindBlock from './projectspace/FindBlock';
// import Mainpage from "../Projectspace/mainpage";
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import SidebarLayout from './SidebarLayout';
// import Card from './projectnewpage/cards';

// const Home = () => <div style={{ fontSize: '2rem', textAlign: 'center' }}>🏠 Home Page</div>;
// const About = () => <div style={{ fontSize: '2rem', textAlign: 'center' }}>ℹ️ About Page</div>;
// const Contact = () => <div style={{ fontSize: '2rem', textAlign: 'center' }}>📬 Contact Page</div>;

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route element={<SidebarLayout />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/cards" element={<Card />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { Routes, Route } from 'react-router-dom'
import React from 'react';
import AdminForm from './projectnewpage/AdminForm'; // Adjust path if needed
import './projectnewpage/AdminForm.css'; // Import the CSS

const App = () => {
  return (
    <div className="App">
      <AdminForm />
    </div>
  );
};

export default App;




// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// import styles from './projectnewpage/projectcss.module.css';



// function Sidebar() {
//   return (
//     <div className={styles.sidebar}>
//       <Link to="/" className={styles.link}>Home</Link>
      
//       <Link to="/about" className={styles.link}>About</Link>
//       <Link to="/photos" className={styles.link}>Gallery</Link>
//       <Link to="/contact" className={styles.link}>Contact</Link>
//     </div>
//   );
// }



// function Home() {
//   return (
//     <div>
//       <div className={styles.headingWrapper}>
//         <h2 className={styles.heading}>Welcome to Aditya University</h2>
//       </div>

//       {/* First 3 cards */}
//       <div className={styles.cardRow}>
//         <div className={styles.imageBox}>Image 1</div>
//         <div className={styles.imageBox}>Image 2</div>
//         <div className={styles.imageBox}>Image 3</div>
//       </div>

//       {/* Next 3 cards */}
//       <div className={styles.cardRow}>
//         <div className={styles.imageBox}>Image 4</div>
//         <div className={styles.imageBox}>Image 5</div>
//         <div className={styles.imageBox}>Image 6</div>
//       </div>
//     </div>
//   );
// }



// function CollegePhotos() {
//   return <div><h2>College Places</h2><p>Photos and locations inside the college.</p></div>;
// }

// function About() {
//   return <div><h2>About</h2><p>This is an about section for the university.</p></div>;
// }

// function Contact() {
//   return <div><h2>Contact</h2><p>Contact us at: university@example.com</p></div>;
// }

// function App() {
//   return (
//     <Router>
//       <div className={styles.appContainer}>
//         <Sidebar />
//         <main className={styles.content}>
       
//           <Routes>
//   <Route path="/" element={<Home />} />
//   <Route path="/about" element={<About />} />
//    <Route path="/photos" element={<CollegePhotos />} />
//   <Route path="/contact" element={<Contact />} />
// </Routes>

//         </main>
//       </div>
//     </Router>
//   );
// }

// export default App;







          {/* <Sign/> */}
          {/* <Form/>
          <Userdetails/> */}
          {/* <Header/> */}
      {/* <BrowserRouter>
      <Routes>
         <Route path="/" element={<Mainpage/>}>
       <Route index element={<Eventhomedata/>}></Route>
        <Route path="/homebutton" element={<Homebtn/>}></Route>
        <Route path="/eventabout"element={<Eventabout/>}></Route>
        <Route path="/traditional" element={<Traditioanl/>}></Route>
        <Route path="/eventsignin" element={<Sign/>}></Route>
        <Route path="/eventforms" element={<Fun/>}></Route>
        <Route path="/eventoverview" element={<Overview/>}></Route>
        <Route path="/eventcontact" element={<Contact/>}></Route>
         </Route>
       </Routes>
       </BrowserRouter>  */}
       {/* {<BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage/>}>
      <Route index element={<Homedata/>}></Route>
        <Route path="/signup" element={<Sign/>}></Route>
    
      <Route path="/aboutpage" element={<Aboutpage/>}></Route>
      <Route path="/contactpage" element={<Contactpage/>}></Route>
      <Route path="/users" element={<User/>}></Route>
      <Route path="/usedetails/:id" element={<UserDetails/>}></Route>
      </Route>
      </Routes>
      </BrowserRouter> } */}
      {/* <Homebtn/> */}
    
    
      // export default App
      
      {/* <BrowserRouter>
      <Routes>
      <Route path="/" element={Myfun}/>
        <Route path="/tables" element={Table}/>
      </Routes>
      </BrowserRouter> */}
      
      
    


// import { BrowserRouter,Route,Routes } from "react-router-dom";
// import Table from "./login/tables";
// import Myfun from "./login/uinfopage";
// function App() {
// return(
//   <>
//    <BrowserRouter>
//    <Routes>
//      <Route path="/" element={<Myfun/>}></Route>
//     <Route path="/table" element={<Table/>}></Route>

//    </Routes>
//    </BrowserRouter>
//    </> 
// )

//   // return (
//   //  <>
//   //   <Myfun />
//   //  </>
//   // )
//   }
// import React from "react"
// import Tail from "../tailwindex" 
// import "./app.css"
// function App(){
//   return(
//     <>
//     <Tail/>
//     </>
//   )
// 
