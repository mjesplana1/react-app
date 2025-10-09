import { Routes, Route } from 'react-router-dom';
import CreateAccount from '../pages/CreateAccount.jsx';
import Homepage from '../pages/Homepage.jsx';
import { AccountProvider } from '../Context/CreateAccountContext.jsx';

export default function AppRoutes() {
  return (
    <AccountProvider>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/create-account" element={<CreateAccount />} />
      </Routes>
    </AccountProvider>
  );
}
