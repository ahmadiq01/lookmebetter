import './Button.css';

function Button({ label, onClick, type = 'button', variant = 'primary' }) {
  return (
    <button
      className={`button button--${variant}`}
      onClick={onClick}
      type={type}
    >
      {label}
    </button>
  );
}

export default Button;
