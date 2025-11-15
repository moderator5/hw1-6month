const Button = ({ setNum, num, setNum1, num1, setNum2, num2, result, setResult }) => {
  return (
    <div>
      <button onClick={() => setNum(num + 1)}>+</button>
      <button onClick={() => { if (num > 0) setNum(num - 1) }}>-</button>
      <button onClick={() => setNum(0)}>reset</button>

      <br /><br />

      <input
        type="number"
        placeholder="num1"
        onChange={(e) => setNum1(Number(e.target.value))}
      />
      <input
        type="number"
        placeholder="num2"
        onChange={(e) => setNum2(Number(e.target.value))}
      />

      <br />

      <button onClick={() => setResult(num1 + num2)}>+</button>
      <button onClick={() => setResult(num1 - num2)}>-</button>

      <button
        onClick={() => {
          if (num1 !== 0 && num2 !== 0) {
            setResult(num1 * num2);
          } else {
            setResult('Нельзя умножать на 0');
          }
        }}
      >
        *
      </button>

      <button
        onClick={() => {
          if (num2 && num1 !== 0) {
            setResult(num1 / num2);
          } else {
            setResult('Нельзя делить на 0');
          }
        }}
      >
        /
      </button>

      <h2>Result: {result}</h2>
    </div>
  );
};

export default Button;
