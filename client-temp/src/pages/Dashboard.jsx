import { Form } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import "../style/dash.css"
function Dashboard(){
    const nav = useNavigate();
    const token = localStorage.getItem('token')
    const handleUpload = (e)=>{
        if(token){
            nav("/Upload")    
        }
        else{
            nav("/Login")
        }
    }
    const handleNotes = (e)=>{
        if(token){
            nav("/Notes")
        }
        else{
            nav("/Login")
        }
    }
    const handleLogout = (e)=>{
        localStorage.removeItem("token")
            nav("/Login")
    }

    return (
        <div className="dashboard">
         <form action="">
            <a href="" onClick={handleUpload}>File Upload</a>
            <a href="" onClick={handleNotes}>Notes</a>
            <a href="" onClick={handleLogout}>Logout</a>
        </form>
        </div>

    )
}

export default Dashboard