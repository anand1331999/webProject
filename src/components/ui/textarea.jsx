export const Textarea = ({ ...props }) => {
  return (
    <textarea
      {...props}
      style={{
        width: "100%",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        minHeight: "120px",
        marginBottom: "12px"
      }}
    />
  );
};
