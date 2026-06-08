import { createContext, useContext } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

const ProdAndCatContext = createContext();

export function ProdAndCatContextProvider({ children }) {
   const [product, setProduct] = useLocalStorageState("product", []);
   const [category, setCategory] = useLocalStorageState("category", []);

  return (
    <ProdAndCatContext.Provider
      value={{ product, setProduct, category, setCategory }}
    >
      {children}
    </ProdAndCatContext.Provider>
  );
}

export default function useProdAndCat() {
  const context = useContext(ProdAndCatContext);

  if (context === undefined)
    throw new Error(
      "ProdAndCat Context was used outside of ProdAndCatProvider",
    );

  return context;
}
