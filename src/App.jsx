import { DarkModeProvider } from "./context/DarkModContext";
import { ProdAndCatContextProvider } from "./context/ProdAndCatContext";
import AppLayout from "./ui/AppLayout";

function App() {
  return (
    <DarkModeProvider>
      <ProdAndCatContextProvider>
        <AppLayout />
        </ProdAndCatContextProvider>
    </DarkModeProvider>
  );
}

export default App;
