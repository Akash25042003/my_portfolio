import { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    message: "",
    type: "",
    visible: false,
  });

  const showToast = (message, type = "success") => {
    setToast({ message, type, visible: true });

    setTimeout(() => {
      setToast({ message: "", type: "", visible: false });
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast UI */}
      <div style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 99999,
        pointerEvents: "none"
      }}>
        {toast.visible && (
          <div
            className="my-toast"
            style={{
              background: "#fff",
              padding: "14px 20px",
              borderRadius: "8px",
              minWidth: "220px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
              fontWeight: "500",
              color: toast.type === "error" ? "#d9534f" : "#28a745",
              borderLeft: `5px solid ${
                toast.type === "error" ? "#d9534f" : "#28a745"
              }`,
              animation: "slideIn 0.4s ease",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {toast.message}

            {/* Underline Animation */}
            <div
              style={{
                position: "absolute",
                bottom: "0",
                left: "0",
                height: "3px",
                width: "100%",
                background: toast.type === "error" ? "#d9534f" : "#28a745",
                animation: "underlineFill 3s linear"
              }}
            ></div>
          </div>
        )}
      </div>

    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
