"use client"
import Image from 'next/image'
import styles from './page.module.css'
import styles2 from './globals.css';
import Navbar from '../../components/Navbar';
import { useState } from 'react';
import FormOne from '@components/form/FormOne';
import FormTwo from '@components/form/FormTwo';
import ThoughtsForm from '@components/form/Thoughts';



export default function Home() {

  const [showForm , setShowForm] = useState('true') ; 
  const [ form , setForm] = useState("form1") ; 

  function handleFormShown(form){

    event.preventDefault() ;

    setForm(form) ; 

    if (form == "form1") {
      setShowForm(true) ; 
    } else{
      setShowForm(false);
    }

  }
  return (
    <main className={`${styles.parent}`}>
      <div className= {`${styles.firstSection} justify-content-center `}>
        <h4 className= {` text-center  text-danger justify-content-center  ${styles.firstSectionText}`}>Welcome to sell it app</h4>
      </div>
      <div className= {`${styles.secondSection} `}>
        <div className= {`${styles.secondSectionButton}`}>
            <div className= {`row`}>
                <div className= {`col-sm-6 col-md-6 col-lg-6 bg-light`}>
                     <h3 className= {`text-center ${styles.secondSectionHeader}`}>Do you have something to sell ?</h3>
                       <p className= {`jumbotron text-center ${styles.secondSectionParagraph}`}>
                          Relax , we have your back . <br/> This platform provides you with an easier way to sell your staff.
                       </p>
                </div>
            <div className= {`col-sm-6 col-md-6 col-lg-6 `}>
               <h3 className= {`text-center ${styles.secondSectionHeader} `}>Do you have something to buy ?</h3>
                 <p className= {`jumbotron text-center ${styles.secondSectionParagraph}`}>
                   Relax , we have your back. <br/> This platform provides you with an easier way to sell your staff.
                  </p>
              </div>
             
        </div>
      <div/>
          <div className= {`${styles.thirdSection} bg-dark`}>
            <h4 className= {`text-light text-center`}>Share your thoughts</h4>
           <div className='row'>
            <div className='col-sm-4 col-md-4 col-lg-4'></div>
            <div className='col-sm-4 col-md-4 col-lg-4'>
            </div>
            <div className='col-sm-4 col-md-4 col-lg-4'></div>
           </div>
           <ThoughtsForm/>
          </div>
        
        
        </div>
      </div>
      

      
   
    </main>
  );
}
