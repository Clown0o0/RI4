
import { Telefone, Endereco, Cliente, Empresa } from './cadastro.js';

const endEmpresa = new Endereco("SP", "São José dos Campos", "Av Andrómeda", "123");
const telEmpresa1 = new Telefone("12", "999999999");
const telEmpresa2 = new Telefone("12", "888888888");

const empresa = new Empresa("ABC LTDA", "Mercado Peixes GLUB GLUB", "12.345.678/0001-99", endEmpresa);
empresa.adicionarTelefone(telEmpresa1);
empresa.adicionarTelefone(telEmpresa2);

const end1 = new Endereco("SP", "São José dos Campos", "Av Andrómeda", "456");
const cliente1 = new Cliente("Rudolph Claus", "111.111.111-11", end1);
cliente1.adicionarTelefone(new Telefone("12", "99999999"));
cliente1.adicionarTelefone(new Telefone("12", "88888888"));
empresa.adicionarCliente(cliente1);

const end2 = new Endereco("SP", "São Paulo", "Av. Paulista", "789");
const cliente2 = new Cliente("Vinicius Lopez", "222.222.222-22", end2);
cliente2.adicionarTelefone(new Telefone("21", "88888888"));
cliente2.adicionarTelefone(new Telefone("21", "77777777"));
empresa.adicionarCliente(cliente2);

const end3 = new Endereco("SP", "São José dos Campos", "Av São João", "1011");
const cliente3 = new Cliente("Isabelo Submarino", "333.333.333-33", end3);
cliente3.adicionarTelefone(new Telefone("12", "77777777"));
cliente3.adicionarTelefone(new Telefone("12", "66666666"));
empresa.adicionarCliente(cliente3);

const end4 = new Endereco("SP", "São José dos Campos", "Av Andrómeda", "1213");
const cliente4 = new Cliente("Igor Martinhos", "444.444.444-44", end4);
cliente4.adicionarTelefone(new Telefone("12", "66666666"));
cliente4.adicionarTelefone(new Telefone("12", "55555555"));
empresa.adicionarCliente(cliente4);

const end5 = new Endereco("SP", "São José dos Campos", "Av Andrómeda", "1415");
const cliente5 = new Cliente("Vinicius Konochi", "555.555.555-55", end5);
cliente5.adicionarTelefone(new Telefone("12", "55555555"));
cliente5.adicionarTelefone(new Telefone("12", "44444444"));
empresa.adicionarCliente(cliente5);

console.log(empresa.detalhe());
console.log("Total de clientes: " + empresa.getClientes().size);