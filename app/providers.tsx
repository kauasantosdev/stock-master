import { AlertProvider } from "./context/contextAlert";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <AlertProvider>
      {children}
    </AlertProvider>
  )
}