"use client " ;
import styles from "@styles/ThoughtForm.module.css" ; 


export default function ThoughtsForm() {
 
    function handleSubmit(){
        event.preventDefault();

        alert("Your thought has been recieved !")

    }
    return(
        <main>
            <form role = "form" onSubmit={handleSubmit}>
                <fieldset >
                    <legend>Tell us </legend>
                    <div className= {`form-group ${styles.formGroup}`}>
                        <input type="text" className={`form-control ${styles.formControl}`} name="name" placeholder="Full Name" required />

                    </div>
                    <div className={`form-group ${styles.formGroup}`}>
                <input type="email" className= {`form-control`} name="email" placeholder="Enter email address"required ></input>

                </div>
                <div className={`form-group ${styles.formGroup}`}>
                <input type="text" className= {`form-control`} name="Your thought " placeholder="Enter your thought" required ></input>

                </div>
                <div className= {`form-group ${styles.formGroup}`}>
                    <input type="submit" className= {`form-control btn btn-primary ${styles.formGroup}`} value= 'Submit' required/>

                </div>


                </fieldset>

            </form>
        </main>
    );   
}