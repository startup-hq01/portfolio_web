export const formatRs = (value: number) => `Rs. ${new Intl.NumberFormat('en-LK').format(value)}`;

export const formatNumber = (value: number) => new Intl.NumberFormat('en-LK').format(value);

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const pad = (n: number) => String(n).padStart(2, '0');
