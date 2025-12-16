export const useToast = () => {
  return {
    toast: ({ title, description }) => {
      alert(`${title}\n${description}`);
    }
  };
};
