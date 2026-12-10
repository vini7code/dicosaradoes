// EDITE AQUI: textos do site e produtos. Salve o arquivo e atualize a página.
// Fotos: coloque os arquivos na pasta "fotos" e escreva o nome em "fotos" de cada produto.
const SITE = {
  empresa: "Discos de Arado",
  frase: "Ferro, fogo e trabalho feito à mão.",
  titulo: "Forjado para durar",
  sobre_titulo: "Feito à mão, feito para o trabalho",
  sobre_texto: "Conte aqui a história e a qualidade da sua fabricação.",
  whatsapp: "552499063449",            // só números, com 55 + DDD. Ex: "5524999999999"
  telefone: "",
  instagram: "",           // link completo
  facebook: "",
  rodape: "Todos os direitos reservados.",
  logo: "fotos/logo.png",  // opcional
  banner: "",              // opcional. Ex: "fotos/banner.jpg"
  depoimentos: []          // Ex: [{nome:"João", texto:"Ótimo produto."}]
};
const CATEGORIAS = ["Discos de arado", "Facas artesanais", "Fogões a lenha"];
const PRODUTOS = [
  { nome: "Disco de arado ", categoria: "Discos de arado", exemplo: true, destaque: true,
    resumo: "Produto de exemplo.", descricao: "Descrição de exemplo.",
    specs: { "Diâmetro": "26 pol", "Espessura": "6,3 mm" }, fotos: [] },
  { nome: "Faca artesanal (exemplo)", categoria: "Facas artesanais", exemplo: true, destaque: true,
    resumo: "Produto de exemplo.", descricao: "Descrição de exemplo.",
    specs: { "Lâmina": "8 pol", "Cabo": "Madeira" }, fotos: [] },
  { nome: "Fogão a lenha (exemplo)", categoria: "Fogões a lenha", exemplo: true, destaque: true,
    resumo: "Produto de exemplo.", descricao: "Descrição de exemplo.",
    specs: { "Chapa": "Ferro" }, fotos: [] }
  // Para adicionar um produto, copie um bloco acima e troque os dados. Para tirar da vitrine: disponivel: false
  // Exemplo com fotos: fotos: ["fotos/disco-26.jpg", "fotos/disco-26-lado.jpg"]
];
