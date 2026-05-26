import { CONFIG } from '@/data/config';
import type { CartItem } from '@/types';

export function generateWhatsAppUrl(items: CartItem[]): string {
  const phone = CONFIG.phone.replace(/\D/g, '');
  const message = encodeURIComponent(generateOrderMessage(items));
  return `https://wa.me/${phone}?text=${message}`;
}

export function generateSingleItemWhatsAppUrl(productName: string, price: string): string {
  const phone = CONFIG.phone.replace(/\D/g, '');
  const message = encodeURIComponent(
    `${CONFIG.whatsappMessage}\n\n• ${productName} - ${price}\n\nThank you!`
  );
  return `https://wa.me/${phone}?text=${message}`;
}

function generateOrderMessage(items: CartItem[]): string {
  if (items.length === 0) return CONFIG.whatsappMessage;

  const lines = items.map(
    (item) => `• ${item.product.name} x${item.quantity} - ${item.product.priceFormatted}`
  );

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalFormatted = `$${total.toFixed(2)}`;

  return `${CONFIG.whatsappMessage}\n\n${lines.join('\n')}\n\nTotal: ${totalFormatted}\n\nSpecial instructions: [Your message here]`;
}
