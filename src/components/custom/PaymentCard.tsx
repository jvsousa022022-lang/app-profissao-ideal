'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  CreditCard, 
  Shield, 
  CheckCircle, 
  Star,
  Lock,
  Zap
} from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface PaymentCardProps {
  onPaymentSuccess: () => void;
}

export function PaymentCard({ onPaymentSuccess }: PaymentCardProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      // Simular pagamento para demonstração
      await new Promise(resolve => setTimeout(resolve, 2000));
      onPaymentSuccess();
    } catch (error) {
      console.error('Erro no pagamento:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="border-2 border-blue-200 shadow-xl">
        <CardHeader className="text-center bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Desbloqueie Seu Resultado Completo
          </CardTitle>
          <div className="flex items-center justify-center space-x-2 mt-2">
            <span className="text-3xl font-bold text-blue-600">
              {formatCurrency(2.00)}
            </span>
            <Badge className="bg-green-500 hover:bg-green-600">
              Pagamento único
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center">
              <Star className="w-5 h-5 text-yellow-500 mr-2" />
              O que você receberá:
            </h3>
            
            <div className="space-y-3">
              {[
                'Análise completa do seu perfil profissional',
                'Top 4 profissões mais compatíveis com você',
                'Lista detalhada de pontos fortes e desafios',
                'Sugestões de carreiras e cursos específicos',
                'Relatório personalizado para download'
              ].map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center">
              <Shield className="w-5 h-5 text-blue-600 mr-2" />
              Pagamento Seguro
            </h3>

            <div className="space-y-3">
              <Button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processando...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Pagar Agora - {formatCurrency(2.00)}</span>
                  </div>
                )}
              </Button>

              <div className="text-center">
                <div className="text-xs text-gray-500 space-y-1">
                  <p>🔒 Pagamento 100% seguro e criptografado</p>
                  <p>💳 Aceitamos cartões de crédito e débito</p>
                  <p>⚡ Acesso liberado instantaneamente</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-center text-sm text-gray-600">
              <p className="font-medium">Garantia de Satisfação</p>
              <p>Se não ficar satisfeito, devolvemos seu dinheiro em até 7 dias.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}