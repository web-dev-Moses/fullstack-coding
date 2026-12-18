import { Route, Routes } from "react-router-dom";
import "./App.css";
// import Welcome from "./components/Welcome";
import Counter from "./components/Counter";
import WelcomeBack from "./components/WelcomeBack";
import Page404 from "./components/Page404";
import UserProfile from "./components/UserProfile";
import Navbar from "./components/Navbar";
import SignUp from "./components/SignUp";
import Users from "./components/Users";
import Update from "./components/Update";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<WelcomeBack />} />
        <Route path="/count" element={<Counter />} />
        <Route path="*" element={<Page404 />} />
        <Route path="/user" element={<UserProfile />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/users" element={<Users />} />
        <Route path="/update" element={<Update />} />
      </Routes>
    </>
  );
}

export default App;
