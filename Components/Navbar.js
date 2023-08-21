"use client"
import React from "react" ; 
import styles from '../src/app/styles/Navbar.module.css'

export default function Navbar (){
    function myAlert(){
        alert('Linked clicked!')
    }
    return(
        <nav className= {`${styles.container}`}>

            <ul>
                <li><a href ='/' onClick={myAlert} className={`${styles.links}`}> Home</a></li>
                <li><a href ='/blog' className={`${styles.links}`}> blog</a></li>
                <li><a href ='/'  className={`${styles.links}`}> Subjects</a></li>
            </ul>
        </nav>
    
    );
}