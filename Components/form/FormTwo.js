import React from "react";
import styles from '@styles/FormTwo.module.css'

export default function FormTwo() {
    function handleSubmit(){
        alert('Submit clicked') ; 
    }

    return(

        <main>
            <form onSubmit={handleSubmit} role = "form">
                <h3 className= {`text-center`}>Place Order</h3>
                <div className={`form-group ${styles.formGroup}`}>
                    <input type="text" className= {`form-control`} name="ItemName" placeholder="ITEM TO ORDER" required ></input>

                </div>

                <div className={`form-group ${styles.formGroup}`}>
                <input type="number" className= {`form-control`} name="Quantity" placeholder="How many "required ></input>

                </div>
               
                <div className= {`form-group ${styles.formGroup}`}>
                    <input type="submit" className= {`form-control btn btn-secondary ${styles.formGroup}`} value='Submit'/>

                </div>

            </form>
        </main>


    );

}