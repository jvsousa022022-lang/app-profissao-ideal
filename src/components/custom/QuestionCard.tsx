'use client';

import { Question } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  selectedAnswer?: number;
  onAnswer: (answerIndex: number) => void;
  className?: string;
}

export function QuestionCard({ 
  question, 
  selectedAnswer, 
  onAnswer, 
  className 
}: QuestionCardProps) {
  return (
    <Card className={cn("w-full max-w-2xl mx-auto", className)}>
      <CardContent className="p-6 space-y-6">
        <div className="text-center space-y-2">
          <div className="text-sm font-medium text-blue-600">
            Pergunta {question.id} de 25
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight">
            {question.question}
          </h2>
        </div>
        
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className={cn(
                "w-full p-4 h-auto text-left justify-start transition-all duration-200",
                "hover:scale-[1.02] hover:shadow-md",
                selectedAnswer === index 
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg" 
                  : "hover:bg-blue-50 hover:border-blue-300"
              )}
              onClick={() => onAnswer(index)}
            >
              <div className="flex items-center space-x-3">
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium",
                  selectedAnswer === index 
                    ? "border-white bg-white text-blue-600" 
                    : "border-gray-300"
                )}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="text-sm md:text-base">{option.text}</span>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}