import { createContext, useState, useContext } from 'react';

const CreateAccount = createContext();

export const useCreateAccount = () => useContext(CreateAccount);

export const AccountProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleForm = () => setIsLogin((prev) => !prev);
  const value = {
    isLogin,
    toggleForm,
  };

  return (
    <CreateAccount.Provider value={value}>{children}</CreateAccount.Provider>
  );
};
