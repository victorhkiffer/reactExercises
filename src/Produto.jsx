export default function Produto({nome, preco, descricao}) {
    return(
        <div>
            <p>{nome}</p>
            <p>{preco}</p>
            <p>{descricao}</p>
        </div>
    );
}