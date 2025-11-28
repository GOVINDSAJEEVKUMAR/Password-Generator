import { Toaster } from "react-hot-toast";
import { AutoPassword } from "./pages";

export const App = () => {
  return (
    <>
      <Toaster position="top-center"reverseOrder={false} />
      <AutoPassword />
    </>
  );
};
