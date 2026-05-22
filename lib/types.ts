export type Question = {
  question: string;
  options: string[];
  correctIndex: number;
};

export type Quiz = {
  id: string;
  title: string;
  questions: Question[];
  createdAt: string;
};

export type Submission = {
  id?: string;
  quizId: string;
  participantName: string;
  answers: number[];
  score: number;
  submittedAt: string;
};
