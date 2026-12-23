export const siteUrl = "https://washfixservice.in";
export const siteName = "Wash Fix Service Chennai";
export const sitePhone = "+919445959685";
export const siteEmail = "washfixchennai@gmail.com";

export function getWhatsAppUrl(
  message = "Hi Wash Fix Service Chennai, I want to book a washing machine repair."
) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919445959685";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
