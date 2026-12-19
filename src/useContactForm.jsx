import { useState } from "react";

function useContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    console.log("Form submitted!");

    setSubmitted(true);
    event.currentTarget.reset();

    alert("Your message has been submitted successfully!");
  }

  return { submitted, handleSubmit };
  {
    /*This makes both available to the component that imports the custom Hook.*/
  }
}

export default useContactForm;

{
  /*
handleSubmit(event)         	Function that runs when the form is submitted.
event.preventDefault()      	Stops the browser from reloading the page.
event.currentTarget.reset() 	Clears the form fields.
setSubmitted(true)	          Updates the state to show that submission happened.

the use prefix in useContactForm. This is the naming convention for custom Hooks.
  */
}
