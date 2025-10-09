import React, { useState } from 'react';
import SignUpForm from '../components/SignUpForm.jsx';
import LoginForm from '../components/LoginForm.jsx';

const CreateAccount = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleForm = () => setIsLogin((prev) => !prev);
  return (
    <>
      {isLogin ? (
        <LoginForm onToggleForm={toggleForm} />
      ) : (
        <SignUpForm onToggleForm={toggleForm} />
      )}
    </>
  );
};
export default CreateAccount;
