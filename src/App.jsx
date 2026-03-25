import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import panda from "./assets/panda.jpg";

const Dashboard = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "80px", color: "white" }}>
      <h1>Welcome 🎉</h1>

      <img
        src={panda}
        alt="dashboard"
        style={{
          width: "250px",
          marginTop: "20px",
          borderRadius: "10px"
        }}
      />

      <p>You are logged in</p>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;