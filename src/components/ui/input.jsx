export const Input = ({ ...props }) => {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        marginBottom: "12px"
      }}
    />
  );
};
