import { useState } from "react";

export default function ContadorProps({valorInicial}) {
    const [x, setX] = useState(valorInicial);

    return (
      <div>
        <h2>Contador(set+props)</h2>
        <button onClick={() => setX(x - 1)}>-</button>
        {x}
        <button onClick={() => setX(x + 1)}>+</button>
      </div>
    );
}