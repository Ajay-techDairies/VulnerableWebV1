import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Nav from "./components/nav";
import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import NotFound from "./pages/NotFound";
import Upload from "./pages/Upload";
import Register from "./pages/Register";
import Admin from "./pages/Admin";

function App() {
  return (
    <div>
    <Nav/>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />}></Route>
      <Route path="/Dashboard" element={<Dashboard></Dashboard>}></Route>
      <Route path="/Notes" element={<Notes></Notes>}></Route>
      <Route path="/NotFound" element={<NotFound></NotFound>}></Route>
      <Route path="/Upload" element={<Upload></Upload>}></Route>
      <Route path="/Admin" element={<Admin></Admin>}></Route>
      <Route path="/Register" element={<Register></Register>}></Route>
    </Routes>
    </div>
    
  );
}

export default App;