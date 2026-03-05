Construindo módulos

Assim como objetos, módulos também são reis! Utilizar módulos
facilita a entrega de código, como bibliotecas reutilizáveis.

Nesta atividade, você deve praticar a construção de módulos! Para
isso será utilizado o mesmo contexto de atividades anteriores.

Esta atividade será dividia em três partes de objetivos!

Cadastro de clientes...

Imagine que você foi contratado(a) para desenvolver um módulo que
possa criar objetos dos tipos empresa, cliente, telefone e endereço.

O módulo deve ser desenvolvido com base nos exemplos em
seguida...

Cliente

O cpf de um cliente deve ser algo que não pode mudar, após sua
criação. Portanto, o atributo deve ser privado.

Um cliente pode ter uma lista de telefones, que pode crescer
ou diminuir.

A classe telefone não deve possuir atributos privados.

Esta classe servirá para criar objetos que serão usados em clientes e
na empresa.

Endereço

A classe endereço não deve possuir atributos privados.

Esta classe servirá para criar objetos que serão usados em clientes e
na empresa.

Empresa

O cnpj de uma empresa é algo que não deve mudar após a criação do
objeto. Por isso, este atributo deve ser privado na classe empresa.

Objetivos, parte 1

No módulo desenvolvido deverão existir métodos construtores para
cada tipo de objeto. Este módulo deverá ser do tipo ES6.

Para cada atributo privado, deverão existir métodos de acesso get.

Este módulo deverá estar disponível em alguma plataforma de
versionamento na web, como o github, por exemplo.

Para cada atributo, deverão existir métodos que permitam recuperar
o valor do atributo em caixa alta e caixa baixa.

Objetivos, parte 2

O módulo deve ser testado!

Um outro módulo deverá ser usado para importar o que foi criado.
Com importação do ES6.

Neste módulo de teste, crie uma empresa e atribua a ela um
endereço e pelo menos dois telefones.

Além disso, crie cinco clientes, cada um com seu endereço e dois
telefones. Estes clientes devem ser colocados dentro do conjunto de
clientes da empresa.

Objetivos, parte 3
Por fim, seu módulo de teste deve ser capaz de gerar uma descrição
da empresa e de seus clientes.
