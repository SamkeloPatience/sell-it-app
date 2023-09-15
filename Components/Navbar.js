"use client"
import React from "react" ; 
import styles from "@styles/Navbar.module.css"
import logo from "@images/logo.png"
import Image from "next/image";

export default function Navbar (){
    function myAlert(){
        alert('Linked clicked!')
    }
    return(
       <main>
        <nav className={`navbar navbar-expand-lg navbar-dark bg-dark ${styles.nav}`}>
 <Image src ={logo} width={80} height={30}  alt="Logo"  className={`navbar-brand ${styles.LogoImage} `}/>
 
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>

  <div className={`collapse navbar-collapse  d-flex  justify-content-end  ${styles.navDiv}`} id="navbarSupportedContent">
    <ul className="navbar-nav mr-auto">
      <li className="nav-item active">
        <a className="nav-link" href="/">Home </a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href= "/shop">Shop</a>
      </li>
      <li className="nav-item ">
        <a className="nav-link d" href="AboutUs" >
          AboutUs
        </a>
        
      </li>
      <li className="nav-item">
        <a className="nav-link " href="/Contact">Contact</a>
      </li>
    </ul>
    
   
  </div>
</nav>
       </main>
    
    );
}