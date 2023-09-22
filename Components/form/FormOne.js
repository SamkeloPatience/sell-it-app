import React from "react";
import styles from '@styles/Footer.module.css'

export default function FormOne() {
    function handleSubmit(){
        alert('Submit clicked') ; 
    }
    return(
        <main>
            <form onSubmit={handleSubmit} role = "form">
            <h3 className= {`text-center`}>Clients details </h3>
                <div className={`form-group ${styles.formGroup}`}>
                    <input type="text" className= {`form-control`} name="fullName" placeholder="Enter full name" required ></input>

                </div>

                <div className={`form-group ${styles.formGroup}`}>
                <input type="email" className= {`form-control`} name="email" placeholder="Enter email address"required ></input>

                </div>
                <div className={`form-group ${styles.formGroup}`}>
                <input type="tel" className= {`form-control`} name="contactNumber" placeholder="Enter phone number" required ></input>

                </div>
                <div className= {`form-group ${styles.formGroup}`}>
                    <input type="submit" className= {`form-control btn btn-primary ${styles.formGroup}`} value= 'Submit' required/>

                </div>

            </form>
        </main>


    );

}