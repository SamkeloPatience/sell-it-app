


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
                    <div className= {`form-group ${sytles.formGroup}`}>
                        <input type="text" className={`form-control ${styles.formControl}`} name="name" placeholder="Full Name" required />

                    </div>

                </fieldset>

            </form>
        </main>
    );   
}