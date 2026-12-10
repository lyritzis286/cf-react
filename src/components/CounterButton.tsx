interface CounterButtonProps {
  label: string;
  onClick: () => void;
  addClass?: string;
  disabled?: boolean;
}

const CounterButton = ({
  label,
  onClick,
  disabled = false,
  addClass = 'bg-cf-dark-gray',
}: CounterButtonProps) => {
  return (
    <button
      className={
        '  text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ' +
        addClass
      }
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default CounterButton;
