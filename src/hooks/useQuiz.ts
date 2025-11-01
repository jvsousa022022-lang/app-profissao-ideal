'use client';

import { useState, useEffect } from 'react';
import { QuizState } from '@/lib/types';
import { questions, calculateResults, CareerProfile } from '@/lib/quiz-data';
import { saveToLocalStorage, getFromLocalStorage } from '@/lib/utils';

const QUIZ_STORAGE_KEY = 'profissao-ideal-quiz';
const PAYMENT_STORAGE_KEY = 'profissao-ideal-payment';

export function useQuiz() {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    isCompleted: false,
    showResults: false,
    isPaid: false,
  });

  const [results, setResults] = useState<CareerProfile[]>([]);

  // Carregar estado do localStorage
  useEffect(() => {
    const savedQuiz = getFromLocalStorage(QUIZ_STORAGE_KEY, null);
    const savedPayment = getFromLocalStorage(PAYMENT_STORAGE_KEY, false);
    
    if (savedQuiz) {
      setQuizState(prev => ({ ...prev, ...savedQuiz, isPaid: savedPayment }));
      
      if (savedQuiz.isCompleted && savedQuiz.answers.length === questions.length) {
        const calculatedResults = calculateResults(savedQuiz.answers);
        setResults(calculatedResults);
      }
    }
  }, []);

  // Salvar estado no localStorage
  useEffect(() => {
    saveToLocalStorage(QUIZ_STORAGE_KEY, quizState);
  }, [quizState]);

  const answerQuestion = (answerIndex: number) => {
    setQuizState(prev => {
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentQuestion] = answerIndex;
      
      const isLastQuestion = prev.currentQuestion === questions.length - 1;
      
      if (isLastQuestion) {
        const calculatedResults = calculateResults(newAnswers);
        setResults(calculatedResults);
        
        return {
          ...prev,
          answers: newAnswers,
          isCompleted: true,
          showResults: true,
        };
      }
      
      return {
        ...prev,
        answers: newAnswers,
        currentQuestion: prev.currentQuestion + 1,
      };
    });
  };

  const goToQuestion = (questionIndex: number) => {
    if (questionIndex >= 0 && questionIndex < questions.length) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: questionIndex,
        showResults: false,
      }));
    }
  };

  const goToPreviousQuestion = () => {
    setQuizState(prev => ({
      ...prev,
      currentQuestion: Math.max(0, prev.currentQuestion - 1),
      showResults: false,
    }));
  };

  const showResults = () => {
    setQuizState(prev => ({
      ...prev,
      showResults: true,
    }));
  };

  const markAsPaid = () => {
    setQuizState(prev => ({
      ...prev,
      isPaid: true,
    }));
    saveToLocalStorage(PAYMENT_STORAGE_KEY, true);
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: [],
      isCompleted: false,
      showResults: false,
      isPaid: false,
    });
    setResults([]);
    saveToLocalStorage(QUIZ_STORAGE_KEY, null);
    saveToLocalStorage(PAYMENT_STORAGE_KEY, false);
  };

  const progress = quizState.isCompleted 
    ? 100 
    : ((quizState.currentQuestion + 1) / questions.length) * 100;

  const currentQuestion = questions[quizState.currentQuestion];
  const canGoBack = quizState.currentQuestion > 0;
  const hasAnsweredCurrent = quizState.answers[quizState.currentQuestion] !== undefined;

  return {
    quizState,
    results,
    currentQuestion,
    progress,
    canGoBack,
    hasAnsweredCurrent,
    answerQuestion,
    goToQuestion,
    goToPreviousQuestion,
    showResults,
    markAsPaid,
    resetQuiz,
  };
}