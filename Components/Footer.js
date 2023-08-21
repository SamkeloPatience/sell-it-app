'use client' ; 
import React from "react";
import styles from '../src/app/styles/Footer.module.css'


export default function Footer(){
    return(
        <main>
            <footer>
                <h1 className={`${styles.links}`}>Sell it App</h1>
            </footer>
        </main>

    );
}