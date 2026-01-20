import { createContext, useState, type ReactNode, useContext } from "react";

// Define the shape of the user object (can be expanded later)
export interface User {
  _id?: string;
  name: string;
  email: string;
  userId: string;
}

// Define the shape of the context
interface AppContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

// create a context
export const AppContext = createContext<AppContextType | null>(null);

// create a provider
interface ContextProviderProps {
  children: ReactNode;
}

const ContextProvider = ({ children }: ContextProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within a ContextProvider");
  }
  return context;
};

export default ContextProvider;