// Configuração de pagamentos
// Para usar em produção, configure as variáveis de ambiente necessárias

export const PAYMENT_CONFIG = {
  amount: 2.00,
  currency: 'USD',
  description: 'Profissão Ideal Premium - Resultado Completo',
  successUrl: '/success',
  cancelUrl: '/cancel',
};

// Simulação de pagamento para demonstração
export async function createPaymentIntent(amount: number, currency: string = 'usd') {
  // Em produção, isso seria uma chamada para sua API backend
  // que criaria um pagamento no sistema escolhido
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 'payment_demo_' + Date.now(),
        amount: amount * 100,
        currency,
        status: 'requires_payment_method',
      });
    }, 1000);
  });
}

// Simulação de confirmação de pagamento
export async function confirmPayment(paymentId: string) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: paymentId,
        status: 'succeeded',
        amount_received: PAYMENT_CONFIG.amount * 100,
      });
    }, 2000);
  });
}