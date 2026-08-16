import { useState } from "react"
import api from "../api/api";
import "../style/reg.css"

function Register(){
    const [name, setname] = useState("");
    const [mail, setmail] = useState("");
    const [pass, setpasswd] = useState("");
    const handle= async (e)=>{
        e.preventDefault();
        console.log(name, mail, pass)
        await api.post("/register", {name, mail,pass})
        console.log("Submited")
    }
    return (
        <div className="register">
            <form  onSubmit={handle}>
                <input type="text" placeholder="Name" value={name} onChange={(e)=>setname(e.target.value)}/>
                <input type="email" placeholder="Email" value={mail} onChange={(e)=>setmail(e.target.value)}/>
                <input type="password" placeholder="Password" value={pass} onChange={(e)=>setpasswd(e.target.value)}/>
                <button type="submit">submit</button>
            </form>
        </div>
    )
}

export default Register