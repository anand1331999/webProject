export const Button = ({ children, ...props }) => {
  return (
    <button
      {...props}
      style={{
        padding: "10px 20px",
        background: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
};
