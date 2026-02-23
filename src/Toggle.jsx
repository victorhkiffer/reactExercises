import { useState } from "react";

export default function Toggle() {
    const [mostrar, setMostrar] = useState(false);

    return(
        <div>
            <button onClick={()=> setMostrar(!mostrar)}>
                {mostrar?"Esconder Mensagem" : "Mostar Mensagem"}
            </button>
            {mostrar && <p>Mensagem Secreta</p>}
        </div>
    )
}