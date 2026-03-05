// cadastro.js
export class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;
  }
  getDdd() { return this.ddd; }
  setDdd(valor) { this.ddd = valor; }
  getNumero() { return this.numero; }
  setNumero(valor) { this.numero = valor; }
}

export class Endereco {
  constructor(estado, cidade, rua, numero) {
    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = String(numero);
  }
  getEstado() { return this.estado; }
  setEstado(valor) { this.estado = valor; }
  getCidade() { return this.cidade; }
  setCidade(valor) { this.cidade = valor; }
  getRua() { return this.rua; }
  setRua(valor) { this.rua = valor; }
  getNumero() { return this.numero; }
  setNumero(valor) { this.numero = String(valor); }
}

export class Cliente {
  #cpf;
  constructor(nome, cpf, endereco) {
    this.nome = nome;
    this.#cpf = cpf;
    this.endereco = endereco;
    this.telefones = new Set();
  }
  getCpf() { return this.#cpf; }
  getNome() { return this.nome; }
  setNome(valor) { this.nome = valor; }
  getEndereco() { return this.endereco; }
  setEndereco(valor) { this.endereco = valor; }
  getTelefones() { return this.telefones; }
  adicionarTelefone(telefone) {
    this.telefones.add(telefone);
  }
}

export class Empresa {
  #cnpj;
  constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
    this.razaoSocial = razaoSocial;
    this.nomeFantasia = nomeFantasia;
    this.#cnpj = cnpj;
    this.endereco = endereco;
    this.clientes = new Set();
    this.telefones = new Set();
  }
  getCnpj() { return this.#cnpj; }
  getRazaoSocial() { return this.razaoSocial; }
  setRazaoSocial(valor) { this.razaoSocial = valor; }
  getNomeFantasia() { return this.nomeFantasia; }
  setNomeFantasia(valor) { this.nomeFantasia = valor; }
  getEndereco() { return this.endereco; }
  setEndereco(valor) { this.endereco = valor; }
  getClientes() { return this.clientes; }
  getTelefones() { return this.telefones; }
  adicionarCliente(cliente) {
    this.clientes.add(cliente);
  }
  adicionarTelefone(telefone) {
    this.telefones.add(telefone);
  }
  detalhe() {
    let texto = `Razão Social: ${this.razaoSocial}\n`;
    texto += `Nome fantasia: ${this.nomeFantasia}\n`;
    texto += `============================================\n\n`;
    this.clientes.forEach(cliente => {
      texto += `Nome: ${cliente.getNome()}\n`;
      const end = cliente.getEndereco();
      texto += `Estado: ${end.getEstado()} cidade: ${end.getCidade()} rua: ${end.getRua()} numero: ${end.getNumero()}\n`;
      cliente.getTelefones().forEach(tel => {
        texto += `ddd: ${tel.getDdd()} numero: ${tel.getNumero()}\n`;
      });
      texto += `\n`;
    });
    return texto;
  }
}