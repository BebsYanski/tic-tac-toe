type Player = "X" | "O" | null;
type SquareProps = {
  value: Player;
  onClick: () => void;
  winner?: Player;
};

function Square({ value, onClick, winner }: SquareProps) {
  if (!value) {
    return (
      <button
        onClick={onClick}
        disabled={Boolean(winner)}
        className="square"
      ></button>
    );
  }
  //   return <button className="square">{value}</button>;
  return (
    <button disabled={value} className={`square square_${value.toLowerCase()}`}>
      {value}
    </button>
  );
}

export default Square;
