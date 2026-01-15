const pessoa = {
  nome: "João da Silva",
  cpf: "123.456.789-00",
  endereco: "Rua das Flores, 100",
  cidade: "Rio de Janeiro"
};

const servico = {
  descricao: "Serviço de manutenção de sistemas",
  valor: 1500,
  prazo: "30 dias"
};

const textoContrato = `
Pelo presente contrato, ${pessoa.nome}, inscrito no CPF ${pessoa.cpf},
residente no endereço ${pessoa.endereco}, na cidade de ${pessoa.cidade},
contrata o seguinte serviço: ${servico.descricao}.

O serviço será prestado no prazo de ${servico.prazo}, pelo valor total de
R$ ${servico.valor}, conforme acordado entre as partes.

Ambas as partes declaram estar de acordo com os termos apresentados neste contrato.
`;

const contratoDiv = document.getElementById("contrato");
contratoDiv.textContent = textoContrato;
