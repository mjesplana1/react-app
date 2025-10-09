import React from 'react';
import SignUpForm from '../components/SignUpForm.jsx';
import LoginForm from '../components/LoginForm.jsx';
import { useCreateAccount } from '../Context/CreateAccountContext.jsx';

const CreateAccount = () => {
  const { isLogin } = useCreateAccount();
  return <>{isLogin ? <LoginForm /> : <SignUpForm />}</>;
};
export default CreateAccount;
