import "../style/home.css";
import { useNavigate } from "react-router-dom";

function Home(){

    const nav = useNavigate();

    return(

        <div className="home">

            <div className="background">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <h1>VULNWEB v1.0</h1>

            <h2>Hack. Learn. Exploit.</h2>

            <p>
                Practice real-world web vulnerabilities in a safe environment.
                Complete challenges and capture hidden flags(The more versions will come).
            </p>

            <button onClick={()=>nav("/Login")}>
                Start Hacking →
            </button>

        </div>

    )
}

export default Home;