import { COMPANY_INFO } from '../data/companyInfo';
import { CartItem, CustomerDetails, Product } from '../types';

export const formatNaira = (amount: number): string => {
  return '₦' + amount.toLocaleString('en-NG');
};

export const createWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
};

export const getProductWhatsAppLink = (product: Product): string => {
  const message = `Hello Bichtech! 👋\n\nI am interested in buying from your store:\n*Product:* ${product.name}\n*Condition:* ${product.condition}\n*Price:* ${formatNaira(product.price)}\n*Warranty:* ${product.specs.warranty}\n\nIs this currently available at your *Er 9 Makama Road, Unguwar Kanawa, Kaduna* shop for immediate purchase/pickup?`;
  return createWhatsAppUrl(message);
};

export const getCartCheckoutWhatsAppLink = (
  items: CartItem[],
  customer: CustomerDetails,
  subtotal: number,
  deliveryFee: number,
  total: number,
  orderId: string
): string => {
  let itemListText = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}* (x${item.quantity}) - ${formatNaira(item.product.price * item.quantity)} [${item.product.condition}]`
    )
    .join('\n');

  const deliveryText =
    customer.deliveryMethod === 'pickup'
      ? '🏬 *In-Store Pickup* at Er 9 Makama Road, Unguwar Kanawa, Kaduna'
      : `🚚 *Doorstep Delivery* to: ${customer.address} (${customer.areaInKaduna || 'Kaduna'})`;

  const paymentText =
    customer.paymentMethod === 'bank_transfer'
      ? '💳 Bank Transfer (Proof will be attached)'
      : customer.paymentMethod === 'pay_on_pickup'
      ? '💵 Pay at Makama Road Shop'
      : '💬 Discuss on WhatsApp';

  const message = `🛍️ *NEW ORDER - BICHTECH KADUNA*
*Order Ref:* #${orderId}
*Date:* ${new Date().toLocaleDateString('en-GB')}

📋 *ITEMS ORDERED:*
${itemListText}

💰 *Subtotal:* ${formatNaira(subtotal)}
🚚 *Delivery Fee:* ${deliveryFee > 0 ? formatNaira(deliveryFee) : 'FREE (Store Pickup)'}
💎 *TOTAL AMOUNT:* ${formatNaira(total)}

👤 *CUSTOMER DETAILS:*
• Name: ${customer.fullName}
• Phone: ${customer.phone}
• Method: ${deliveryText}
• Payment Choice: ${paymentText}
${customer.notes ? `• Notes: ${customer.notes}` : ''}

Please confirm stock availability and send payment account details to finalize! 🙏`;

  return createWhatsAppUrl(message);
};

export const getCustomQuoteWhatsAppLink = (
  gadgetType: string,
  budget: string,
  purpose: string,
  desiredSpecs: string,
  customerName: string
): string => {
  const message = `Hello Bichtech Computers! 💻\n\nI need a custom recommendation / price quote for:\n• *Item Type:* ${gadgetType}\n• *Budget Range:* ${budget}\n• *Usage Purpose:* ${purpose} (e.g. Programming, Gaming, Office, Video Editing)\n• *Specific Specs Needed:* ${desiredSpecs}\n• *My Name:* ${customerName}\n\nWhat options do you have in stock at your Makama Road Kaduna shop?`;
  return createWhatsAppUrl(message);
};

export const getStoreVisitWhatsAppLink = (): string => {
  const message = `Hello Bichtech! 👋 I would like to visit your physical shop at *Er 9 Makama Road, Unguwar Kanawa, Kaduna* today. Please send me directions and confirm you are open.`;
  return createWhatsAppUrl(message);
};
