export class Weight {
    constructor(
        private pesos: number[]) {
    }
    getPesos(): number[] {
        return this.pesos;
    }
}

export class Answer {
    constructor(
        private nome: string,
        private resposta: string[]) {
    }
    public getResposta(): string[] {
        return this.resposta;
    }
}

export class Exam {
    constructor(
        private weight: Weight, 
        private answer: Answer, 
        private exams: Array<Answer>) {
    }

    public addExam(exam: Answer): void {
        this.exams.push(exam);
    }

    private calcularNota(respostaAluno: Answer): number {
        const respostasAluno = respostaAluno.getResposta();
        const respostasOficiais = this.answer.getResposta();
        const pesos = this.weight.getPesos();

        return respostasAluno.reduce((total, resp, indice) => {
            if (resp === respostasOficiais[indice]) {
                return total + (pesos[indice] || 0);
            }
            return total;
        }, 0);
    }

    public avg(): number {
        if (this.exams.length === 0) return 0;
        const notas = this.exams.map(prova => this.calcularNota(prova));
        const soma = notas.reduce((acumulador, atual) => acumulador + atual, 0);
        return soma / this.exams.length;
    }

    public min(): number {
        if (this.exams.length === 0) return 0;
        const notas = this.exams.map(prova => this.calcularNota(prova));
        return Math.min(...notas);
    }

    public max(): number {
        if (this.exams.length === 0) return 0;
        const notas = this.exams.map(prova => this.calcularNota(prova));
        return Math.max(...notas);
    }
}
