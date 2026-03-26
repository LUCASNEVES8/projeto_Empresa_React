import Card from "../components/Card";

export default function Home() {
  const dados = [
    {
      imagem: "https://picsum.photos/300?1",
      titulo: "Soluções Cloud",
      descricao: "Infraestrutura moderna e escalável"
    },
    {
      imagem: "https://picsum.photos/300?2",
      titulo: "DevOps",
      descricao: "Automação e entrega contínua"
    },
    {
      imagem: "https://picsum.photos/300?3",
      titulo: "Segurança",
      descricao: "Proteção de dados e sistemas"
    }
  ];

  return (
    <>
      <h1>Bem-vindo</h1>
      <div className="grid">
        {dados.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </div>
    </>
  );
}