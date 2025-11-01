export interface User {
  id: string;
  email: string;
  name: string;
  hasCompletedQuiz: boolean;
  hasPaidForResults: boolean;
  quizAnswers?: number[];
  createdAt: Date;
}

export interface QuizSession {
  id: string;
  userId: string;
  answers: number[];
  completedAt?: Date;
  isPaid: boolean;
}

export interface PaymentSession {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: 'stripe' | 'paypal' | 'mercadopago';
  createdAt: Date;
}

export interface QuizState {
  currentQuestion: number;
  answers: number[];
  isCompleted: boolean;
  showResults: boolean;
  isPaid: boolean;
}