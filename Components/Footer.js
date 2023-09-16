'use client' ; 
import React from "react";
import styles from '@styles/Footer.module.css'
import logo from "@images/logo.png"
import Image from "next/image";



export default function Footer(){
    return(
        <main>
           <footer className= {`bg-dark ${styles.Footer}`} >
            <div className= { `row`}>
                <div className= {` col-sm-12 col-md-4 col-lg-4`}>
                    <h3 className= {`text-light text-center ${styles.footerColumnHeader}`}>Browser</h3>
                    <ul className= {`d-flex justify-content-center ${styles.footerLinkItems}`}>
                       <li className= {`${styles.LinkItem}`}>
                        <a href = "/" className= {`text-light   ${styles.footerLinks}`}>Home</a>
                       </li>
                       <li className= {`${styles.LinkItem}`}>
                        <a href = "/shop" className= {`text-light ${styles.footerLinks}`}>shop</a>
                       </li>
                       <li className= {`${styles.LinkItem}`}>
                        <a href = "/AboutUs" className= {`text-light ${styles.footerLinks}`}>About Us</a>
                       </li>
                       <li className= {`${styles.LinkItem}`}>
                        <a href = "/Contact" className= {`text-light ${styles.footerLinks}`}>Contact</a>
                       </li>
                    </ul>

                </div>
               <div className={`col-sm-12 col-md-4 col-lg-4 d-flex justify-content-center`}>
                <Image src = {logo} width = {120} height= {40} alt = 'Logo Footer' className = {`img ${styles.footerLinkItems}`} />
            
                </div> 
                <div className= {` col-sm-12 col-md-4 col-lg-4`} >
                <h3 className= {`text-light text-center ${styles.footerColumnHeader}`}>Our Contact</h3>
                    <div className={`justify-content-center`}>
                        <h6 className= {`text-center text-light `}><label>Email  :</label>info@sellit.com</h6>
                        <h6 className= {`text-center text-light `}><label>Contacts  :</label>0647286687</h6>
                        
                 
                    </div>
                   
                </div>

            </div>
       
            <div className= {`bg-light ${styles.coypright}`}>
            <h6 className= {`text-center text-dark`}>Coypright @ sell-it-2023</h6>
            </div>
            
           </footer>
        </main>

    );
}