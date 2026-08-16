import { useState } from "react"
import api from "../api/api"

function Upload(){
    const [file, setFile] = useState(null)
    const handleClick = async (e)=>{
        e.preventDefault();
        const token = localStorage.getItem("token")
        if(token){
            const formData = new FormData()
            formData.append("file", file)
            console.log(file)
            const res = await api.post("/folder",formData)
            console.log(res)
        }
    }
    return (
        <div className="dashboard">
                <form action=""onSubmit={handleClick}>
            <input type="file" name="" id="" onChange={(e)=>setFile(e.target.files[0])}/>
            <button type="submit">Submit</button>
        </form>
        </div>

    )
}

export default Upload