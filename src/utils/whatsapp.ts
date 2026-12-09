import { BRAND_CONFIG, getProductById, getSizeLabel } from '../data/products';
import type { CartItem, CustomerDetails, Language, Product } from '../types/store';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatINRPlain(amount: number): string {
  return amount.toLocaleString('en-IN');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatOptionDescriptor(product: Product, sizeCode: string, lang: Language): string {
  const value = getSizeLabel(product, sizeCode, lang);
  const isStitchingChoice =
    product.isUnstitchedSet || sizeCode === 'Unstitched' || sizeCode === 'Semi-Stitched';
  if (isStitchingChoice) {
    return lang === 'hi' ? `स्टिचिंग: ${value}` : `Option: ${value}`;
  }
  return `Size: ${value}`;
}

export function buildSingleOrderMessage(
  product: Product,
  sizeCode: string,
  quantity: number,
  lang: Language,
): string {
  const optionText = formatOptionDescriptor(product, sizeCode, lang);
  const lineTotal = product.price * quantity;

  if (lang === 'hi') {
    return [
      'नमस्ते मंगलम् बुटीक! 🙏 मैं यह ऑर्डर बुक करना चाहती हूँ:',
      `1. ${product.title.hi} (${optionText}) x ${quantity} — ₹${formatINRPlain(lineTotal)}`,
      `कुल राशि: ₹${formatINRPlain(lineTotal)}`,
      'कृपया उपलब्धता और पेमेंट डिटेल्स कन्फर्म करें। ✨',
    ].join('\n');
  }

  return [
    'Hello Mangalam Boutique! 🙏 I would like to book this order:',
    `1. ${product.title.en} (${optionText}) x ${quantity} — ₹${formatINRPlain(lineTotal)}`,
    `Total Amount: ₹${formatINRPlain(lineTotal)}`,
    'Please confirm availability and payment details. ✨',
  ].join('\n');
}

export function buildCartOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  lang: Language,
): string {
  const resolvedLines: string[] = [];
  let total = 0;

  items.forEach((item, index) => {
    const product = getProductById(item.productId);
    if (!product) return;
    const optionText = formatOptionDescriptor(product, item.sizeCode, lang);
    const lineTotal = product.price * item.quantity;
    total += lineTotal;
    resolvedLines.push(
      `${index + 1}. ${product.title[lang]} (${optionText}) x ${item.quantity} — ₹${formatINRPlain(lineTotal)}`,
    );
  });

  const cleanName = customer.name.trim();
  const cleanAddress = customer.address.trim();

  if (lang === 'hi') {
    return [
      'नमस्ते मंगलम् बुटीक! 🙏 मैं यह ऑर्डर बुक करना चाहती हूँ:',
      ...resolvedLines,
      `कुल राशि: ₹${formatINRPlain(total)}`,
      `नाम: ${cleanName || '—'}`,
      `शहर/पता: ${cleanAddress || '—'}`,
      'कृपया उपलब्धता और पेमेंट डिटेल्स कन्फर्म करें। ✨',
    ].join('\n');
  }

  return [
    'Hello Mangalam Boutique! 🙏 I would like to book this order:',
    ...resolvedLines,
    `Total Amount: ₹${formatINRPlain(total)}`,
    `Name: ${cleanName || '—'}`,
    `City/Address: ${cleanAddress || '—'}`,
    'Please confirm availability and payment details. ✨',
  ].join('\n');
}

export function buildGeneralInquiryUrl(lang: Language): string {
  const msg =
    lang === 'hi'
      ? 'नमस्ते मंगलम् बुटीक! 🙏 मुझे आपके वेडिंग और फेस्टिव कलेक्शन के बारे में जानकारी चाहिए।'
      : 'Hello Mangalam Boutique! 🙏 I would like to enquire about your wedding and festive collection.';
  return buildWhatsAppUrl(msg);
}
