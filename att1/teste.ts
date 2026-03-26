import { Weight, Answer, Exam } from './gabarito.js';

const pesos = new Weight([2, 2, 2, 2, 2]);

const gabaritoOficial = new Answer("Gabarito Oficial", ["a", "b", "c", "d", "a"]);

const exame = new Exam(pesos, gabaritoOficial, []);

const aluno1 = new Answer("Alice", ["a", "b", "c", "d", "a"]);
const aluno2 = new Answer("Bob", ["a", "b", "a", "c", "d"]);
const aluno3 = new Answer("Carlos", ["d", "c", "b", "a", "a"]);

exame.addExam(aluno1);
exame.addExam(aluno2);
exame.addExam(aluno3);

console.log("=== Resultados do Exame ===");
console.log(`Média da turma: ${exame.avg().toFixed(2)}`);
console.log(`Maior nota: ${exame.max()}`);
console.log(`Menor nota: ${exame.min()}`);
