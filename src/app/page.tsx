'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Target, 
  Star, 
  Users, 
  CheckCircle,
  ArrowRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { QuestionCard } from '@/components/custom/QuestionCard';
import { ProgressBar } from '@/components/custom/ProgressBar';
import { ResultCard } from '@/components/custom/ResultCard';
import { PaymentCard } from '@/components/custom/PaymentCard';
import { InstallPrompt } from '@/components/custom/InstallPrompt';
import { useQuiz } from '@/hooks/useQuiz';

export default function Home() {
  const {
    quizState,
    results,
    currentQuestion,
    progress,
    canGoBack,
    hasAnsweredCurrent,
    answerQuestion,
    goToPreviousQuestion,
    showResults,
    markAsPaid,
    resetQuiz,
  } = useQuiz();

  const [showPayment, setShowPayment] = useState(false);

  // Tela inicial
  if (!quizState.isCompleted && quizState.currentQuestion === 0 && !hasAnsweredCurrent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Descubra sua vocação profissional</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Profissão Ideal
              <span className="text-blue-600"> Premium</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Descubra sua vocação em minutos com o teste mais completo da internet
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                ✅ 25 perguntas científicas
              </Badge>
              <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">
                🧠 Análise de personalidade
              </Badge>
              <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
                🎯 Resultado personalizado
              </Badge>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Análise Científica</h3>
                <p className="text-gray-600">
                  Baseado em metodologias de psicologia ocupacional e análise de perfil comportamental
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Resultado Preciso</h3>
                <p className="text-gray-600">
                  Identifica suas profissões ideais com base em personalidade, habilidades e valores
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Relatório Completo</h3>
                <p className="text-gray-600">
                  Receba análise detalhada com pontos fortes, desafios e sugestões de carreira
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Card className="max-w-2xl mx-auto border-2 border-blue-200 shadow-xl">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Pronto para descobrir sua vocação?
                    </h2>
                    <p className="text-gray-600">
                      Responda 25 perguntas rápidas e descubra qual carreira combina perfeitamente com você
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-center space-x-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Teste completo disponível</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Resultado detalhado</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={() => answerQuestion(0)} // Inicia o quiz
                    size="lg"
                    className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-lg"
                  >
                    <div className="flex items-center space-x-2">
                      <span>Começar o Quiz Agora</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </Button>

                  <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>+10.000 pessoas já descobriram</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>95% de satisfação</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Install Prompt for PWA */}
        <InstallPrompt />
      </div>
    );
  }

  // Tela de pagamento
  if (showPayment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Quase lá! 🎉
            </h1>
            <p className="text-gray-600">
              Desbloqueie seu resultado completo e personalizado
            </p>
          </div>
          
          <PaymentCard 
            onPaymentSuccess={() => {
              markAsPaid();
              setShowPayment(false);
            }} 
          />
          
          <div className="text-center mt-6">
            <Button 
              variant="ghost" 
              onClick={() => setShowPayment(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              Voltar aos resultados
            </Button>
          </div>
        </div>
        
        {/* Install Prompt for PWA */}
        <InstallPrompt />
      </div>
    );
  }

  // Tela de resultados
  if (quizState.showResults) {
    const freeResult = results[0]; // Apenas o primeiro resultado para preview
    const isPaid = quizState.isPaid;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {isPaid ? 'Seu Resultado Completo' : 'Prévia do Seu Resultado'}
            </h1>
            <p className="text-gray-600">
              {isPaid 
                ? 'Análise completa baseada nas suas 25 respostas'
                : 'Veja um resumo do seu perfil profissional'
              }
            </p>
          </div>

          {!isPaid && (
            <Card className="mb-8 border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50">
              <CardContent className="p-6 text-center">
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-2">
                    <Star className="w-6 h-6 text-amber-500" />
                    <h3 className="text-xl font-semibold text-gray-900">
                      Resultado Gratuito (Prévia)
                    </h3>
                  </div>
                  
                  <p className="text-gray-700">
                    Você tem um <strong>perfil {freeResult?.title.toLowerCase()}</strong> com {freeResult?.matchPercentage}% de compatibilidade.
                  </p>
                  
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="text-sm text-gray-600 mb-4">
                      🔓 <strong>Desbloqueie agora por apenas $2.00:</strong>
                    </p>
                    <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
                      <div>✅ Top 4 profissões ideais</div>
                      <div>✅ Pontos fortes detalhados</div>
                      <div>✅ Desafios a superar</div>
                      <div>✅ Cursos recomendados</div>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setShowPayment(true)}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-3"
                  >
                    Ver Resultado Completo - $2.00
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6">
            {isPaid ? (
              // Mostrar todos os resultados para usuários pagos
              results.slice(0, 4).map((result, index) => (
                <ResultCard 
                  key={result.id} 
                  profile={result} 
                  rank={index + 1}
                  isPremium={true}
                />
              ))
            ) : (
              // Mostrar apenas preview para usuários gratuitos
              <ResultCard 
                profile={freeResult} 
                rank={1}
                isPremium={false}
              />
            )}
          </div>

          <div className="text-center mt-8 space-y-4">
            <Button 
              onClick={resetQuiz}
              variant="outline"
              className="mr-4"
            >
              Refazer Quiz
            </Button>
            
            {!isPaid && (
              <Button 
                onClick={() => setShowPayment(true)}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
              >
                Desbloquear Resultado Completo
              </Button>
            )}
          </div>
        </div>
        
        {/* Install Prompt for PWA */}
        <InstallPrompt />
      </div>
    );
  }

  // Tela do quiz
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header do Quiz */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Profissão Ideal Premium
          </h1>
          <p className="text-gray-600">
            Responda com sinceridade para obter o melhor resultado
          </p>
        </div>

        {/* Barra de Progresso */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Progresso
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round(progress)}%
            </span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Pergunta */}
        <div className="max-w-2xl mx-auto mb-8">
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={quizState.answers[quizState.currentQuestion]}
            onAnswer={answerQuestion}
          />
        </div>

        {/* Navegação */}
        <div className="max-w-2xl mx-auto flex justify-between">
          <Button
            variant="outline"
            onClick={goToPreviousQuestion}
            disabled={!canGoBack}
            className={canGoBack ? '' : 'invisible'}
          >
            Anterior
          </Button>
          
          <div className="text-center">
            <p className="text-sm text-gray-500">
              {quizState.currentQuestion + 1} de 25 perguntas
            </p>
          </div>
          
          <div className="w-20" /> {/* Spacer para centralizar */}
        </div>
      </div>
      
      {/* Install Prompt for PWA */}
      <InstallPrompt />
    </div>
  );
}