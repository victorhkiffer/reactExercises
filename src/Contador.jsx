import { useState } from "react"

export default function Contador() {
    const [x, setX] = useState(0);
    function diminuir() {
        if (x > 0) {
            setX(x - 1);
        }
    }
    function aumentar() {
        setX(x + 1);
    }
    return(
        <div>
            <button onClick={diminuir}>-</button>
            {x}
            <button onClick={aumentar}>+</button>
        </div>
    )
}