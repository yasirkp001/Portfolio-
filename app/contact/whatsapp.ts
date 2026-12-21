export function whatsappLink(number: string, name: string, email: string, message: string) {
  const recipient = number.replace(/[\s()+-]/g, "");
  if (recipient && !/^[1-9]\d{6,14}$/.test(recipient)) {
    throw new Error("Invalid WhatsApp number");
  }
  const text = [
    `Hi Yasir, I’m ${name.trim()}. I found your portfolio.`,
    message.trim(),
    `Email: ${email.trim()}`,
  ].join("\n\n");
  return `https://wa.me/${recipient}?text=${encodeURIComponent(text)}`;
}
