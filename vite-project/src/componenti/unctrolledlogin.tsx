// Implementa un componente UncontrolledLogin che implementa tutte le operazioni del componente Login, ma utilizzando componenti non controllati.

import type { BaseSyntheticEvent } from "react"

// Accedi ai valori del modulo utilizzando l'API FormData. Stampa i valori del modulo nella console quando il pulsante "login" viene cliccato.
function UncontrolledLogin (){
    function handleEvent (event :BaseSyntheticEvent){
        event.preventDefault()
        const formData = new FormData(event.target)
        const email = formData.get(event.target)
        const password = formData.get(event.target)
        console.log({email, password})
    }
    return  <>
  <form>
    <label htmlFor="email"> Email</label>
    <input  name="Email" type = "email" id="email" >Email</input>
    <label htmlFor="password"> Password</label>
    <input  name="password" type = "password" id="password" >password</input>
    <button onSubmit={handleEvent}>Login</button>
    </form>  
    
    </>
}
export default UncontrolledLogin