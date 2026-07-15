// Order-to-WhatsApp helper. No WhatsApp Business API needed — this builds a
// wa.me "click to chat" link that opens WhatsApp with the order pre-filled,
// which the customer (or an auto-opened tab) sends to the store's number.

export const WHATSAPP_NUMBER = "923207854911"; // +92 320 7854911

function formatRs(value) {
  return `Rs ${Number(value).toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
}

export function buildOrderMessage({ shipping, items, subtotal, shippingFee, total }) {
  const lines = [
    "🛒 *New Order — Ali Makers*",
    "",
    `*Name:* ${shipping.name}`,
    `*Phone:* ${shipping.phone}`,
    `*Address:* ${shipping.address}, ${shipping.city}`,
    "",
    "*Items:*",
    ...items.map(
      (item, i) => `${i + 1}. ${item.name} × ${item.qty} — ${formatRs(item.price * item.qty)}`
    ),
    "",
    `Subtotal: ${formatRs(subtotal)}`,
    `Shipping: ${shippingFee === 0 ? "Free" : formatRs(shippingFee)}`,
    `*Total: ${formatRs(total)}*`,
    "",
    "Payment: Cash on Delivery",
  ];
  return lines.join("\n");
}

export function buildWhatsAppLink(message, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildGenericInquiryLink() {
  return buildWhatsAppLink("Hi Ali Makers! I have a question.");
}

export function buildQuotationRequestLink(productName) {
  return buildWhatsAppLink(`Hi Ali Makers! I'd like a quotation for: ${productName}`);
}
