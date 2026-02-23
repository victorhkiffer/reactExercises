import Saudacao from "./saudacao"
import Produto from "./Produto";
import Contador from "./Contador";
import Toggle from "./Toggle";
import ContadorProps from "./ContadorProps";

export default function App() {
  const nome = "Victor Hugo";
  return (
    //Usando Props
    <div>
      <Saudacao Cumprimento={`Olá, me chamo ${nome} e tenho 20 anos`} />
      <Saudacao Cumprimento={"Olá, me chamo Marta e tenho 19 anos"} />

      <h1>Produtos</h1>
      <Produto
        nome={"Adidas Yeezy 250"}
        preco={"R$ 850"}
        descricao={
          "O icônico tenis do rapper Kanye West em colaboração com a Adidas"
        }
      />
      <Produto
        nome={"New Balance 9060"}
        preco={"R$ 700"}
        descricao={"O tênis mais bonito da NB"}
      />
      <Produto
        nome={"New Balance Vison Racer"}
        preco={"R$ 500"}
        descricao={"Collab entre Jaden x New Balance"}
        /*Usando State*/
      />
      <Contador />
      <Toggle />
      <ContadorProps valorInicial={100}/>
    </div>
  );
}