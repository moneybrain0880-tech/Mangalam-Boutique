import type { CategoryKey, Language, ProductCategory } from '../types/store';

export interface Translations {
  bagAria: string;
  bagLabel: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubtext: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroLookbookCaption: string;
  catalogueHeading: string;
  catalogueSubheading: string;
  showingCount: (count: number) => string;
  categories: Record<CategoryKey, string>;
  categoryTags: Record<ProductCategory, string>;
  sizeLabel: string;
  freeSizeBlouseLabel: string;
  stitchingLabel: string;
  stitchingHelper: string;
  sizeOrStitchingLabel: string;
  quickView: string;
  addToBag: string;
  addedToBag: string;
  whatsappOrderShort: string;
  whatsappOrderFull: string;
  saveAmount: (amount: string) => string;
  offPercent: (pct: number) => string;
  mrpLabel: string;
  inclTaxes: string;
  quantityLabel: string;
  sizeGuideToggle: string;
  sizeGuideNote: string;
  sizeGuideHeaders: { size: string; bust: string; waist: string; hip: string };
  detailLabels: {
    fabric: string;
    work: string;
    includes: string;
    occasion: string;
    care: string;
  };
  customFitNote: string;
  closeLabel: string;
  fullScreen: {
    viewAria: string;
    zoomIn: string;
    zoomOut: string;
    showDetails: string;
    hideDetails: string;
    prevAria: string;
    nextAria: string;
  };
  cart: {
    title: string;
    itemCount: (n: number) => string;
    emptyTitle: string;
    emptyText: string;
    browseCta: string;
    sizePrefix: string;
    removeAria: string;
    customerHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    subtotal: string;
    savings: string;
    delivery: string;
    deliveryValue: string;
    total: string;
    sendWhatsApp: string;
    copyMessage: string;
    copied: string;
    noPrepayNote: string;
    dispatchedTitle: string;
    dispatchedBody: string;
    clearBag: string;
    viewBagBar: string;
    viewPreview: string;
    hidePreview: string;
  };
  assurance: {
    title: string;
    items: Array<{ number: string; heading: string; body: string }>;
  };
  footer: {
    visitLabel: string;
    orderLineLabel: string;
    whatsappBtn: string;
    shippingNote: string;
    rights: string;
  };
  toast: {
    added: (title: string) => string;
    viewBag: string;
    copied: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    bagAria: 'शॉपिंग बैग खोलें',
    bagLabel: 'बैग',
    heroEyebrow: 'वेडिंग व फेस्टिव एडिशन • नवीन शाहदरा',
    heroHeadline: 'शादी और त्योहारों का शाही कलेक्शन — सीधे WhatsApp पर ऑर्डर करें',
    heroSubtext: 'रेडी-टू-वियर साड़ियां, ब्राइडल लहंगे और डिजाइनर सूट्स • बुटीक से सीधा आपके घर',
    heroCtaPrimary: 'कलेक्शन देखें',
    heroCtaSecondary: 'WhatsApp पर पूछें',
    heroLookbookCaption: 'चुनिंदा ब्राइडल व फेस्टिव डिज़ाइन',
    catalogueHeading: 'हमारा खास कलेक्शन',
    catalogueSubheading: 'अपना पसंदीदा डिज़ाइन और साइज चुनें — 1 टैप में सीधे WhatsApp पर बुक करें',
    showingCount: (count) => `${count} डिज़ाइन उपलब्ध`,
    categories: {
      all: 'सभी',
      jewellery: 'ब्राइडल व फेस्टिव ज्वेलरी',
      party: 'पार्टी व फेस्टिव वियर',
      printed: 'प्रिंटेड सूट',
      sarees: 'साड़ी',
      lehengas: 'लहंगा',
      suits: 'सूट व अनारकली',
      pashmina: 'विंटर व पश्मीना कलेक्शन',
      cotton: 'कॉटन सूट',
    },
    categoryTags: {
      jewellery: 'ब्राइडल व फेस्टिव ज्वेलरी',
      party: 'पार्टी व फेस्टिव वियर',
      printed: 'प्रिंटेड सूट / कॉटन व फेस्टिव वियर',
      sarees: 'साड़ी',
      lehengas: 'लहंगा',
      suits: 'सूट व अनारकली',
      pashmina: 'विंटर व पश्मीना कलेक्शन',
      cotton: 'कॉटन सूट',
    },
    sizeLabel: 'साइज चुनें:',
    freeSizeBlouseLabel: 'फ्री साइज • ब्लाउज:',
    stitchingLabel: 'स्टिचिंग विकल्प:',
    stitchingHelper: 'फ्री साइज सूट सेट',
    sizeOrStitchingLabel: 'स्टिचिंग / साइज चुनें:',
    quickView: 'क्विक व्यू',
    addToBag: '+ बैग में जोड़ें',
    addedToBag: '✓ बैग में जोड़ा गया',
    whatsappOrderShort: '1-Tap WhatsApp ऑर्डर',
    whatsappOrderFull: '1-Tap WhatsApp पर ऑर्डर करें',
    saveAmount: (amount) => `${amount} बचत`,
    offPercent: (pct) => `${pct}% छूट`,
    mrpLabel: 'MRP',
    inclTaxes: 'सभी टैक्स सहित • बुटीक डायरेक्ट प्राइस',
    quantityLabel: 'मात्रा:',
    sizeGuideToggle: 'साइज गाइड देखें (इंच में)',
    sizeGuideNote: 'कस्टम ऑल्टरेशन व फिटिंग के लिए WhatsApp पर संपर्क करें।',
    sizeGuideHeaders: { size: 'साइज', bust: 'बस्ट', waist: 'कमर', hip: 'हिप' },
    detailLabels: {
      fabric: 'फैब्रिक',
      work: 'कढ़ाई / वर्क',
      includes: 'सेट में शामिल',
      occasion: 'अवसर',
      care: 'देखभाल',
    },
    customFitNote: 'स्टोर से सीधी क्वालिटी जांच और कस्टम फिटिंग सहायता उपलब्ध।',
    closeLabel: 'बंद करें',
    fullScreen: {
      viewAria: 'फुल स्क्रीन में देखें',
      zoomIn: 'ज़ूम इन',
      zoomOut: 'ज़ूम आउट',
      showDetails: 'विवरण व साइज',
      hideDetails: 'विवरण छिपाएं',
      prevAria: 'पिछला डिज़ाइन',
      nextAria: 'अगला डिज़ाइन',
    },
    cart: {
      title: 'आपका शॉपिंग बैग',
      itemCount: (n) => `${n} ${n === 1 ? 'आइटम' : 'आइटम'}`,
      emptyTitle: 'आपका बैग अभी खाली है',
      emptyText: 'शादी व त्योहारों के लिए हमारी खूबसूरत साड़ियां, लहंगे और सूट्स देखें।',
      browseCta: 'कलेक्शन देखें',
      sizePrefix: 'साइज',
      removeAria: 'आइटम हटाएं',
      customerHeading: 'डिलीवरी विवरण',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'जैसे: प्रिया शर्मा',
      addressLabel: 'शहर / पूरा पता',
      addressPlaceholder: 'जैसे: शाहदरा, दिल्ली - 110032',
      subtotal: 'उप-योग',
      savings: 'ऑफर बचत',
      delivery: 'डिलीवरी',
      deliveryValue: 'WhatsApp पर कन्फर्म',
      total: 'कुल राशि',
      sendWhatsApp: 'WhatsApp पर ऑर्डर भेजें',
      copyMessage: 'ऑर्डर मैसेज कॉपी करें',
      copied: 'मैसेज कॉपी हो गया ✓',
      noPrepayNote: 'अभी कोई ऑनलाइन पेमेंट नहीं — उपलब्धता व पेमेंट डिटेल्स WhatsApp पर कन्फर्म होंगी।',
      dispatchedTitle: 'WhatsApp ऑर्डर मैसेज तैयार है',
      dispatchedBody: 'यदि WhatsApp स्वतः नहीं खुला, तो नीचे से मैसेज कॉपी करके +91 87438 29322 पर भेज दें।',
      clearBag: 'बैग खाली करें',
      viewBagBar: 'बैग देखें',
      viewPreview: 'WhatsApp मैसेज देखें',
      hidePreview: 'मैसेज छिपाएं',
    },
    assurance: {
      title: 'मंगलम् बुटीक से ऑर्डर करना बेहद आसान है',
      items: [
        {
          number: '01.',
          heading: 'डिज़ाइन व साइज चुनें',
          body: 'हर आउटफिट की स्पष्ट फोटो, फैब्रिक विवरण और बुटीक डायरेक्ट कीमत देखें।',
        },
        {
          number: '02.',
          heading: '1-टैप WhatsApp बुकिंग',
          body: 'बिना लॉगिन या लंबे फॉर्म के सीधे हमारे बुटीक WhatsApp पर ऑर्डर भेजें।',
        },
        {
          number: '03.',
          heading: 'पैन-इंडिया सुरक्षित डिलीवरी',
          body: 'नवीन शाहदरा, दिल्ली से सीधे पूरे भारत में डिस्पैच व स्टोर पिकअप की सुविधा।',
        },
      ],
    },
    footer: {
      visitLabel: 'बुटीक पता',
      orderLineLabel: 'सीधा WhatsApp ऑर्डर',
      whatsappBtn: 'WhatsApp पर बात करें',
      shippingNote: 'पूरे भारत में डिलीवरी • बुटीक पिकअप उपलब्ध',
      rights: '© 2026 मंगलम् बुटीक। सर्वाधिकार सुरक्षित।',
    },
    toast: {
      added: (title) => `"${title}" बैग में जोड़ा गया`,
      viewBag: 'बैग देखें',
      copied: 'ऑर्डर मैसेज कॉपी हो गया',
    },
  },
  en: {
    bagAria: 'Open shopping bag',
    bagLabel: 'Bag',
    heroEyebrow: 'Wedding & Festive Edition • Naveen Shahdara',
    heroHeadline: 'Royal Wedding & Festive Collection — Order in 1 Tap on WhatsApp',
    heroSubtext: 'Ready-to-wear sarees, bridal lehengas & designer suits • Direct from our boutique',
    heroCtaPrimary: 'Explore Collection',
    heroCtaSecondary: 'Chat on WhatsApp',
    heroLookbookCaption: 'Curated Bridal & Festive Highlights',
    catalogueHeading: 'Signature Collection',
    catalogueSubheading: 'Choose your outfit and size — reserve instantly via 1-tap WhatsApp order',
    showingCount: (count) => `${count} ${count === 1 ? 'design' : 'designs'} available`,
    categories: {
      all: 'All',
      jewellery: 'Bridal & Festive Jewellery',
      party: 'Party & Festive Wear',
      printed: 'Printed Suits',
      sarees: 'Sarees',
      lehengas: 'Lehengas',
      suits: 'Suits & Anarkali',
      pashmina: 'Winter & Pashmina Collection',
      cotton: 'Cotton Suits',
    },
    categoryTags: {
      jewellery: 'Bridal & Festive Jewellery',
      party: 'Party & Festive Wear',
      printed: 'Printed Suits / Cotton & Festive Wear',
      sarees: 'Sarees',
      lehengas: 'Lehengas',
      suits: 'Suits & Anarkali',
      pashmina: 'Winter & Pashmina Collection',
      cotton: 'Cotton Suits',
    },
    sizeLabel: 'Select Size:',
    freeSizeBlouseLabel: 'Free Size • Blouse:',
    stitchingLabel: 'Stitching Option:',
    stitchingHelper: 'Free Size Suit Set',
    sizeOrStitchingLabel: 'Stitching / Size:',
    quickView: 'Quick View',
    addToBag: '+ Add to Bag',
    addedToBag: '✓ Added to Bag',
    whatsappOrderShort: '1-Tap WhatsApp Order',
    whatsappOrderFull: '1-Tap Order on WhatsApp',
    saveAmount: (amount) => `Save ${amount}`,
    offPercent: (pct) => `${pct}% off`,
    mrpLabel: 'MRP',
    inclTaxes: 'Incl. of all taxes • Direct boutique price',
    quantityLabel: 'Quantity:',
    sizeGuideToggle: 'View Size Guide (inches)',
    sizeGuideNote: 'Message us on WhatsApp for custom alterations and fitting help.',
    sizeGuideHeaders: { size: 'Size', bust: 'Bust', waist: 'Waist', hip: 'Hip' },
    detailLabels: {
      fabric: 'Fabric',
      work: 'Craft & Work',
      includes: 'Set Includes',
      occasion: 'Occasion',
      care: 'Care',
    },
    customFitNote: 'Hand-checked at our Delhi boutique with tailoring support on request.',
    closeLabel: 'Close',
    fullScreen: {
      viewAria: 'View full screen',
      zoomIn: 'Zoom in',
      zoomOut: 'Reset zoom',
      showDetails: 'Details & Size',
      hideDetails: 'Hide Details',
      prevAria: 'Previous outfit',
      nextAria: 'Next outfit',
    },
    cart: {
      title: 'Your Shopping Bag',
      itemCount: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
      emptyTitle: 'Your shopping bag is empty',
      emptyText: 'Explore our handcrafted sarees, bridal lehengas, and festive suits.',
      browseCta: 'Browse Collection',
      sizePrefix: 'Size',
      removeAria: 'Remove item',
      customerHeading: 'Delivery Details',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Priya Sharma',
      addressLabel: 'City / Full Address',
      addressPlaceholder: 'e.g. Shahdara, Delhi - 110032',
      subtotal: 'Subtotal',
      savings: 'Offer Savings',
      delivery: 'Shipping',
      deliveryValue: 'Confirmed on WhatsApp',
      total: 'Total Amount',
      sendWhatsApp: 'Send Order on WhatsApp',
      copyMessage: 'Copy Order Message',
      copied: 'Order Message Copied ✓',
      noPrepayNote: 'No upfront payment needed — confirm availability & payment directly on WhatsApp.',
      dispatchedTitle: 'WhatsApp order ready',
      dispatchedBody: 'If WhatsApp did not open automatically, copy the message below and send it to +91 87438 29322.',
      clearBag: 'Clear Bag',
      viewBagBar: 'View Bag',
      viewPreview: 'Preview message',
      hidePreview: 'Hide preview',
    },
    assurance: {
      title: 'Effortless Boutique Ordering',
      items: [
        {
          number: '01.',
          heading: 'Select Design & Size',
          body: 'Browse full-length lookbook shots, fabric notes, and direct boutique pricing.',
        },
        {
          number: '02.',
          heading: '1-Tap WhatsApp Booking',
          body: 'Skip account sign-ups — send a ready-formatted order straight to our team.',
        },
        {
          number: '03.',
          heading: 'Pan-India Safe Dispatch',
          body: 'Packed carefully from Naveen Shahdara, Delhi with store pickup also available.',
        },
      ],
    },
    footer: {
      visitLabel: 'Visit Our Boutique',
      orderLineLabel: 'Direct WhatsApp Desk',
      whatsappBtn: 'Chat on WhatsApp',
      shippingNote: 'Pan-India Delivery • In-Store Pickup Available',
      rights: '© 2026 Mangalam Boutique. All rights reserved.',
    },
    toast: {
      added: (title) => `Added "${title}" to bag`,
      viewBag: 'View Bag',
      copied: 'Order message copied',
    },
  },
};
