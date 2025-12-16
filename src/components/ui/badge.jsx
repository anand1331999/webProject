export const Badge = ({ children }) => {
  return (
    <span style={{
      background: "#eee",
      padding: "5px 10px",
      borderRadius: "4px",
      fontSize: "12px"
    }}>
      {children}
    </span>
  );
};
