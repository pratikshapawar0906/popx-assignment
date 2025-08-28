function Button({ label, variant }) {
  const base =
    "w-full py-3 rounded-lg font-medium text-sm focus:outline-none transition";
  const styles = {
    primary: "bg-purple-600 text-white hover:bg-purple-700",
    secondary: "bg-purple-200 text-purple-800 hover:bg-purple-300",
  };

  return <button className={`${base} ${styles[variant]}`}>{label}</button>;
}

export default Button;
