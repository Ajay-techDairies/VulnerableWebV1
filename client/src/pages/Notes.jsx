import { useState } from "react"
import api from "../api/api"
import "../style/notes.css"

function Notes(){
    
    const [title, setTitle] = useState("")
    const [text, setText] = useState("")
    const token = localStorage.getItem("token")
    const handleNotes = async(e)=>{
        e.preventDefault();
        const data = await api.post("/notes", {
            title, text
        }, {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            }
            
        )
        console.log(data)
    }

    return (
        <div className="notes">
             <form action="" onSubmit={handleNotes}>
        <input type="text" placeholder="Title" value={title} onChange={(e)=> setTitle(e.target.value)}/>
        <input type="text" placeholder="Text" value={text} onChange={(e)=> setText(e.target.value)}/>
        <button type="submit">Submit</button>
     </form>
        </div>

    )
}

export default Notes