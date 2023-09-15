"use client"
import Image from 'next/image'
import styles from './page.module.css'
import styles2 from './globals.css';
import Navbar from '../../components/Navbar';
import { useState } from 'react';
import FormOne from '@components/FormOne';
import FormTwo from '@components/FormTwo';



export default function Home() {
  const [showForm , setShowForm] = useState("true") ; 
  const [ form , setForm] = useState("form1") ; 
  function handleSubmit(form){
    event.preventDefault() ;
    setForm(form) ; 
    if (form == "form1") {
      setShowForm(true) ; 
    } else{
      setShowForm(false);
    }

  }
  return (
    <main className={`${styles.parent} ${styles.corner}`}>
      <div className= {`${styles.firstSection} justify-content-center `}>
        <h4 className= {` text-center  text-danger justify-content-center  ${styles.firstSectionText}`}>Welcome to sell it app</h4>
      </div>
      <div className= {`${styles.secondSection} d-flex justify-content-center`}>
        <div className= {`${styles.secondSectionButton}`}>
          <div className= 'row '>
            <div className=' col-sm-6 col-md-6 col-lg-6'>
               <button className= {`${styles.sectionButton} btn btn-primary `} onClick={() => handleFormShown(FormOne)}></button>
              
            </div>
            <div className=' col-sm-6 col-md-6 col-lg-6 '>
              <button  className= {`${styles.sectionButton} btn btn-secondary `} onClick={() => handleFormShown(FormOne)}></button>
            </div>
          </div>
          <div className= {`forms`}>
            {
              showForm ? <FormOne/> : <FormTwo/>
            }

          </div>
        </div>
      </div>
      

      
   
    </main>
  );
}
