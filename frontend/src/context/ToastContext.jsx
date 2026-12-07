import { Toaster } from "react-hot-toast";

export default function ToastProvider({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0b0b0b",
            color: "#fff",
            borderRadius: "2px",
            borderLeft: "4px solid #ff6a00",
          },
        }}
      />
    </>
  );
}