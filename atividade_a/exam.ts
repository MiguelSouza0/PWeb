class Weight {
  private points: number[];

  constructor(points: number[]) {
    this.points = points;
  }

  getPoint(index: number): number {
    return this.points[index] ?? 0;
  }

  getTotal(): number {
    return this.points.reduce((sum, point) => sum + point, 0);
  }
}

class Answer {
  private student: string;
  private options: string[];

  constructor(student: string, options: string[]) {
    this.student = student;
    this.options = options;
  }

  getStudent(): string {
    return this.student;
  }

  getOption(index: number): string {
    return this.options[index] ?? '';
  }

  size(): number {
    return this.options.length;
  }
}

class Exam {
  private discipline: string;
  private weight: Weight;
  private answer: Answer;
  private answers: Answer[];

  constructor(discipline: string, weight: Weight, answer: Answer) {
    this.discipline = discipline;
    this.weight = weight;
    this.answer = answer;
    this.answers = [];
  }

  addAnswer(answer: Answer): void {
    this.answers.push(answer);
  }

  grade(answer: Answer): number {
    let score = 0;

    for (let i = 0; i < this.answer.size(); i++) {
      if (answer.getOption(i) === this.answer.getOption(i)) {
        score += this.weight.getPoint(i);
      }
    }

    return score;
  }

  show(): string {
    const header = `${this.discipline} (total: ${this.weight.getTotal()} pontos)`;
    const lines = this.answers.map(
      answer => `${answer.getStudent().padEnd(15, '.')}${this.grade(answer).toFixed(1)}`
    );

    return [header, ...lines].join('\n');
  }
}

const weight = new Weight([2, 2, 2, 2, 2]);
const gabarito = new Answer('Gabarito', ['a', 'b', 'a', 'c', 'd']);

const exam = new Exam('Programacao Web', weight, gabarito);

exam.addAnswer(new Answer('Miguel', ['a', 'b', 'b', 'b', 'b']));
exam.addAnswer(new Answer('Ana', ['a', 'b', 'a', 'c', 'd']));
exam.addAnswer(new Answer('Joao', ['b', 'c', 'd', 'a', 'a']));

console.log(exam.show());
