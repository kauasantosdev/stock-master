"use client"
import { createContext, useState } from 'react';

type AlertType = 'email' | 'password'

interface AlertContextType {
  alert: AlertType | null;
  setAlert: React.Dispatch<React.SetStateAction<AlertType | null>>;
}
interface AlertProviderProps {
  children: React.ReactNode;
}

export const AlertContext = createContext<AlertContextType | null>(null)

export const AlertProvider = ({ children }: AlertProviderProps) => {

  const [alert, setAlert] = useState<AlertType | null>(null)

  return (
    <AlertContext.Provider value={{ alert, setAlert }}>
      <>
        {children}
      </>
    </AlertContext.Provider>
  )
}

