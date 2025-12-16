import './App.css';
import Login from "./Login";
import Register from "./Register";
import Chat from "./Chat";
import ProtectedRoute from "./ProtectedRoute";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {
  return (
      <Router>
          <Routes>
              <Route path="/" element={<Login/>}/>
              <Route path="/register" element={<Register/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/chat" element={<ProtectedRoute><Chat/></ProtectedRoute>}/>
          </Routes>
      </Router>
  );
}

export default App;
