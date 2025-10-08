import { Routes, Route } from 'react-router-dom';
import CreateAccount from "../pages/CreateAccount.jsx";
import Homepage from "../pages/Homepage.jsx";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/create-account" element={<CreateAccount />} />
        </Routes>
    );
}
