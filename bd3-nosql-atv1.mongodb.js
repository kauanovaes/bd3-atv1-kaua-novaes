/* global use, db */
// MongoDB Playground
// 1ª Atividade de Banco de Dados 3 - Etec de Embu
// Curso: Desenvolvimento de Sistemas | Prof. Cristiano Correa de Moraes
//
// Banco: BD3-NoSQL-AtlasMongoDB
// Collection: bd3-nosql-atv1

use('BD3-NoSQL-AtlasMongoDB');

// ---------------------------------------------------------------------
// PASSO 1: inserir 10 alunos na collection "bd3-nosql-atv1"
// ---------------------------------------------------------------------
db.getCollection('bd3-nosql-atv1').insertMany([
  { cod_aluno: 1, cod_turma: 101, nome: 'Ana Beatriz Souza', cpf: '11122233301', rg: '111111111', telefone_aluno: '11987650001', telefone_responsavel: '11987650011', email: 'ana.souza@email.com', data_nascimento: new Date('2008-03-12') },
  { cod_aluno: 2, cod_turma: 101, nome: 'Bruno Henrique Lima', cpf: '11122233302', rg: '111111112', telefone_aluno: '11987650002', telefone_responsavel: '11987650012', email: 'bruno.lima@email.com', data_nascimento: new Date('2008-05-20') },
  { cod_aluno: 3, cod_turma: 102, nome: 'Camila Ferreira Alves', cpf: '11122233303', rg: '111111113', telefone_aluno: '11987650003', telefone_responsavel: '11987650013', email: 'camila.alves@email.com', data_nascimento: new Date('2007-11-02') },
  { cod_aluno: 4, cod_turma: 102, nome: 'Diego Martins Costa', cpf: '11122233304', rg: '111111114', telefone_aluno: '11987650004', telefone_responsavel: '11987650014', email: 'diego.costa@email.com', data_nascimento: new Date('2008-01-15') },
  { cod_aluno: 5, cod_turma: 103, nome: 'Eduarda Santos Rocha', cpf: '11122233305', rg: '111111115', telefone_aluno: '11987650005', telefone_responsavel: '11987650015', email: 'eduarda.rocha@email.com', data_nascimento: new Date('2007-09-08') },
  { cod_aluno: 6, cod_turma: 103, nome: 'Felipe Augusto Pereira', cpf: '11122233306', rg: '111111116', telefone_aluno: '11987650006', telefone_responsavel: '11987650016', email: 'felipe.pereira@email.com', data_nascimento: new Date('2008-07-30') },
  { cod_aluno: 7, cod_turma: 101, nome: 'Gabriela Nunes Ribeiro', cpf: '11122233307', rg: '111111117', telefone_aluno: '11987650007', telefone_responsavel: '11987650017', email: 'gabriela.ribeiro@email.com', data_nascimento: new Date('2007-12-25') },
  { cod_aluno: 8, cod_turma: 102, nome: 'Hugo Vinícius Barbosa', cpf: '11122233308', rg: '111111118', telefone_aluno: '11987650008', telefone_responsavel: '11987650018', email: 'hugo.barbosa@email.com', data_nascimento: new Date('2008-02-19') },
  { cod_aluno: 9, cod_turma: 103, nome: 'Isabela Cristina Gomes', cpf: '11122233309', rg: '111111119', telefone_aluno: '11987650009', telefone_responsavel: '11987650019', email: 'isabela.gomes@email.com', data_nascimento: new Date('2007-06-14') },
  { cod_aluno: 10, cod_turma: 101, nome: 'João Pedro Carvalho', cpf: '11122233310', rg: '111111120', telefone_aluno: '11987650010', telefone_responsavel: '11987650020', email: 'joao.carvalho@email.com', data_nascimento: new Date('2008-10-05') }
]);

// ---------------------------------------------------------------------
// PASSO 2: listar todos os alunos
// ---------------------------------------------------------------------
db.getCollection('bd3-nosql-atv1').find().toArray();

// ---------------------------------------------------------------------
// PASSO 3: listar um aluno pelo CPF, sem o campo "cod_aluno"
// ---------------------------------------------------------------------
db.getCollection('bd3-nosql-atv1').find(
  { cpf: '11122233301' },
  { projection: { cod_aluno: 0 } }
).toArray();

// ---------------------------------------------------------------------
// PASSO 4: listar um aluno pelo CPF, sem "cod_aluno" e sem "_id"
// ---------------------------------------------------------------------
db.getCollection('bd3-nosql-atv1').find(
  { cpf: '11122233301' },
  { projection: { cod_aluno: 0, _id: 0 } }
).toArray();
