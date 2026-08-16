import { useState } from "react"
import api from "../api/api"
import { useNavigate } from "react-router-dom"
import "../style/login.css"

function Login(){
    const nav = useNavigate();
    const [mail, setmail] = useState("")
    const [pass, setpass] = useState("")
    const[flag, setFlag] = useState("")
    const handleLogin = async(e)=>{
        e.preventDefault()
        const data  = await api.post("/login", {mail, pass})
        localStorage.setItem("token", data.data.token);
        console.log(data.status, data)
        if(data.data.token){
            nav("/Dashboard")
        }
        else if(data.data.flag){
        const flag = data.data.flag;
        setFlag(flag)
        }

    }
    return (
        <div className="dashboard">
        <h2 color="">{flag}</h2>
            <form action="" onSubmit={handleLogin}>
            <input type="email" placeholder="email" value={mail} onChange={(e)=>setmail(e.target.value)} />
            <input type="password" placeholder="Password" value={pass} onChange={(e)=> setpass(e.target.value)} />
            <button type="submit">Submit</button>
        </form>

        </div>

    )
}

export default Login