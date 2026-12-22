import type { Product, ProductSizeOption } from '../types/store';

export const BRAND_CONFIG = {
  logoUrl: 'https://i.postimg.cc/hPS2JbWt/IMG-20261202-142514.png',
  whatsappNumber: '918743829322',
  displayPhone: '+91 87438 29322',
  name: {
    hi: 'मंगलम् बुटीक',
    en: 'Mangalam Boutique',
  },
  locationSubtitle: {
    hi: 'नवीन शाहदरा, दिल्ली • पैन-इंडिया डिलीवरी',
    en: 'Naveen Shahdara, Delhi • Pan-India Delivery',
  },
  address: {
    hi: 'E-9 पंचशील गार्डन, नवीन शाहदरा, दिल्ली - 110032',
    en: 'E-9 Panchsheel Garden, Naveen Shahdara, Delhi - 110032',
  },
  addressExactEn: 'E-9 Panchsheel Garden, Naveen Shahdara, Delhi - 110032',
  hours: {
    hi: 'प्रतिदिन सुबह 11:00 – रात 8:30 बजे',
    en: 'Open Daily, 11:00 AM – 8:30 PM',
  },
  credit: 'Powered by VerveLaunch',
} as const;

const STANDARD_SIZES: ProductSizeOption[] = [
  { code: 'S', label: { hi: 'S (36")', en: 'S' } },
  { code: 'M', label: { hi: 'M (38")', en: 'M' } },
  { code: 'L', label: { hi: 'L (40")', en: 'L' } },
  { code: 'XL', label: { hi: 'XL (42")', en: 'XL' } },
];

const SAREE_BLOUSE_SIZES: ProductSizeOption[] = [
  { code: 'Free-S', label: { hi: 'फ्री साइज (ब्लाउज: S)', en: 'Free Size (Blouse: S)' } },
  { code: 'Free-M', label: { hi: 'फ्री साइज (ब्लाउज: M)', en: 'Free Size (Blouse: M)' } },
  { code: 'Free-L', label: { hi: 'फ्री साइज (ब्लाउज: L)', en: 'Free Size (Blouse: L)' } },
  { code: 'Free-XL', label: { hi: 'फ्री साइज (ब्लाउज: XL)', en: 'Free Size (Blouse: XL)' } },
];

const SUIT_STITCHING_OPTIONS: ProductSizeOption[] = [
  {
    code: 'Unstitched',
    shortLabel: { hi: 'अनस्टिच्ड', en: 'Unstitched' },
    label: { hi: 'अनस्टिच्ड सूट सेट', en: 'Unstitched Suit Set' },
  },
  {
    code: 'Semi-Stitched',
    shortLabel: { hi: 'सेमी-स्टिच्ड', en: 'Semi-Stitched' },
    label: { hi: 'सेमी-स्टिच्ड सूट सेट', en: 'Semi-Stitched Suit Set' },
  },
];

const SUIT_SIZE_AND_STITCHING_OPTIONS: ProductSizeOption[] = [
  ...SUIT_STITCHING_OPTIONS,
  ...STANDARD_SIZES,
];

export const SIZE_GUIDE_ROWS = [
  { size: 'S', bust: '36"', waist: '30"', hip: '38"' },
  { size: 'M', bust: '38"', waist: '32"', hip: '40"' },
  { size: 'L', bust: '40"', waist: '34"', hip: '42"' },
  { size: 'XL', bust: '42"', waist: '36"', hip: '44"' },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'black-paisley-scalloped-pashmina',
    sku: 'MB-504',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/hth8rSMC/IMG-20261222-151826.png',
    images: [
      'https://i.postimg.cc/hth8rSMC/IMG-20261222-151826.png',
      'https://i.postimg.cc/1t0Dt45z/IMG-20261222-151620.png',
      'https://i.postimg.cc/hPtVDSkZ/IMG-20261222-151559.png',
    ],
    imageFit: 'cover',
    price: 950,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'ब्लैक पैस्ले स्कैलप्ड बॉर्डर पश्मीना सूट',
      en: 'Black Paisley Scalloped Border Pashmina Suit',
    },
    description: {
      hi: 'बारीक पैस्ले नेकलाइन कढ़ाई और खूबसूरत पीच-गोल्ड स्कैलप्ड दामन बॉर्डर के साथ गर्म ब्लैक पश्मीना सूट, प्लेन मैचिंग पजामी और पैस्ले बॉर्डर दुपट्टा।',
      en: 'Warm black pashmina suit featuring an embroidered paisley neckline and peach-gold scalloped daman border, paired with solid matching trousers and a paisley-bordered dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म प्रीमियम पश्मीना', en: 'Soft warm premium Pashmina' },
      work: { hi: 'पैस्ले नेकलाइन कढ़ाई व पीच-गोल्ड स्कैलप्ड दामन बॉर्डर', en: 'Embroidered paisley neckline & peach-gold scalloped daman border' },
      includes: { hi: 'पश्मीना कुर्ता + प्लेन मैचिंग पजामी + पैस्ले बॉर्डर दुपट्टा', en: 'Pashmina kurta, solid matching trousers & paisley-bordered dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, पारिवारिक अवसर व एलिगेंट विंटर वियर', en: 'Winter festive occasions, family gatherings & elegant winter wear' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'peacock-teal-paisley-pashmina',
    sku: 'MB-503',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/yxBXXcrJ/IMG-20261222-152103.png',
    images: [
      'https://i.postimg.cc/yxBXXcrJ/IMG-20261222-152103.png',
      'https://i.postimg.cc/nrkKdr6T/IMG-20261222-152046.png',
    ],
    imageFit: 'cover',
    price: 950,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'पीकॉक टील पैस्ले पश्मीना सूट',
      en: 'Peacock Teal Paisley Pashmina Suit',
    },
    description: {
      hi: 'बारीक पैस्ले नेकलाइन कढ़ाई और खूबसूरत पीच-गोल्ड स्कैलप्ड दामन बॉर्डर के साथ गर्म पीकॉक टील पश्मीना सूट, प्लेन मैचिंग पजामी और पैस्ले बॉर्डर दुपट्टा।',
      en: 'Warm peacock teal pashmina suit featuring an embroidered paisley neckline and peach-gold scalloped daman border, paired with solid matching trousers and a paisley-bordered dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म प्रीमियम पश्मीना', en: 'Soft warm premium Pashmina' },
      work: { hi: 'पैस्ले नेकलाइन कढ़ाई व पीच-गोल्ड स्कैलप्ड दामन बॉर्डर', en: 'Embroidered paisley neckline & peach-gold scalloped daman border' },
      includes: { hi: 'पश्मीना कुर्ता + प्लेन मैचिंग पजामी + पैस्ले बॉर्डर दुपट्टा', en: 'Pashmina kurta, solid matching trousers & paisley-bordered dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, पारिवारिक अवसर व एलिगेंट विंटर वियर', en: 'Winter festive occasions, family gatherings & elegant winter wear' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'dusty-rose-floral-vneck-pashmina',
    sku: 'MB-502',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/439zDBDZ/IMG-20261222-151943.png',
    images: [
      'https://i.postimg.cc/439zDBDZ/IMG-20261222-151943.png',
      'https://i.postimg.cc/FFgxFC7Q/IMG-20261222-151958.png',
      'https://i.postimg.cc/mkw3dk0D/IMG-20261222-152016.png',
    ],
    imageFit: 'cover',
    price: 950,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'डस्टी रोज़ फ्लोरल वी-नेक पश्मीना सूट',
      en: 'Dusty Rose Floral V-Neck Pashmina Suit',
    },
    description: {
      hi: 'खूबसूरत ऑल-ओवर फ्लोरल प्रिंट और डिज़ाइनर वी-नेक बॉर्डर के साथ गर्म डस्टी रोज़ पश्मीना सूट, प्लेन मैचिंग पजामी और फ्लोरल बॉर्डर दुपट्टा।',
      en: 'Warm dusty-rose pashmina suit featuring an all-over floral print and detailed V-neck border, paired with solid matching trousers and a floral-bordered dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म प्रीमियम पश्मीना', en: 'Soft warm premium Pashmina' },
      work: { hi: 'ऑल-ओवर फ्लोरल प्रिंट व डिज़ाइनर वी-नेक बॉर्डर', en: 'All-over floral print with detailed V-neck border' },
      includes: { hi: 'पश्मीना कुर्ता + प्लेन मैचिंग पजामी + फ्लोरल बॉर्डर दुपट्टा', en: 'Pashmina kurta, solid matching trousers & floral-bordered dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, पारिवारिक अवसर व एलिगेंट विंटर वियर', en: 'Winter festive occasions, family gatherings & elegant winter wear' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'rust-maroon-scalloped-pashmina',
    sku: 'MB-501',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/3wvgsnsJ/IMG-20261222-151803.png',
    images: [
      'https://i.postimg.cc/3wvgsnsJ/IMG-20261222-151803.png',
      'https://i.postimg.cc/6601bpVc/IMG-20261222-153415.png',
      'https://i.postimg.cc/RVpKqk9x/IMG-20261222-151534.png',
    ],
    imageFit: 'cover',
    price: 950,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'रस्ट मरून स्कैलप्ड बॉर्डर पश्मीना सूट',
      en: 'Rust Maroon Scalloped Border Pashmina Suit',
    },
    description: {
      hi: 'खूबसूरत टील और गोल्ड फ्लोरल स्कैलप्ड दामन बॉर्डर के साथ गर्म रस्ट-मरून पश्मीना सूट, प्लेन मैचिंग पजामी और पैस्ले प्रिंट दुपट्टा।',
      en: 'Warm rust-maroon pashmina suit featuring an ornate teal and gold floral scalloped daman border, paired with solid matching trousers and a paisley-printed dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म प्रीमियम पश्मीना', en: 'Soft warm premium Pashmina' },
      work: { hi: 'टील और गोल्ड फ्लोरल स्कैलप्ड दामन बॉर्डर व पैस्ले प्रिंट', en: 'Ornate teal & gold floral scalloped daman border with paisley print' },
      includes: { hi: 'पश्मीना कुर्ता + प्लेन मैचिंग पजामी + पैस्ले प्रिंट दुपट्टा', en: 'Pashmina kurta, solid matching trousers & paisley-printed dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, पारिवारिक अवसर व एलिगेंट विंटर वियर', en: 'Winter festive occasions, family gatherings & elegant winter wear' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'mustard-gold-woven-kani-pashmina',
    sku: 'MB-401',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/C1hhCh0D/1796731130783-2.jpg',
    imageFit: 'cover',
    price: 950,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'मस्टर्ड गोल्ड वूवन कानी पश्मीना सूट',
      en: 'Mustard Gold Woven Kani Pashmina Suit',
    },
    description: {
      hi: 'खूबसूरत कानी पैस्ले बॉर्डर के साथ गर्म मस्टर्ड-गोल्ड पश्मीना सूट, मैचिंग पैंट और हैवी शॉल दुपट्टा।',
      en: 'Warm mustard-gold pashmina suit featuring intricate antique paisley woven borders, matching trousers, and heavy Kani shawl dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'गर्म प्रीमियम वूवन कानी पश्मीना', en: 'Warm premium woven Kani Pashmina' },
      work: { hi: 'एंटीक कानी पैस्ले वूवन बॉर्डर', en: 'Intricate antique paisley woven borders' },
      includes: { hi: 'पश्मीना कुर्ता + मैचिंग पैंट + हैवी कानी शॉल दुपट्टा', en: 'Pashmina kurta, matching trousers & heavy Kani shawl dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, पारिवारिक अवसर व एलिगेंट विंटर वियर', en: 'Winter festive occasions, family gatherings & elegant winter wear' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'dusty-coral-georgette-party-suit',
    sku: 'MB-402',
    category: 'party',
    imageUrl: 'https://i.postimg.cc/mrbfJm5K/1796723295387-2.jpg',
    imageFit: 'cover',
    price: 2700,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'डस्टी कोरल जॉर्जेट हैवी वर्क पार्टी सूट',
      en: 'Dusty Coral Georgette Heavy Work Party Suit',
    },
    description: {
      hi: 'बारीक सिल्वर-व्हाइट फ्लोरल कढ़ाई के साथ डस्टी कोरल जॉर्जेट पार्टी वियर सूट, मैचिंग पैंट और स्कैलप्ड बॉर्डर दुपट्टा।',
      en: 'Designer dusty coral georgette party wear suit with intricate silver-white floral embroidery, matching trousers, and scalloped border dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'प्रीमियम फ्लोई जॉर्जेट (सॉफ्ट लाइनिंग सहित)', en: 'Premium flowy Georgette with soft lining' },
      work: { hi: 'बारीक सिल्वर-व्हाइट फ्लोरल कढ़ाई व स्कैलप्ड बॉर्डर', en: 'Intricate silver-white floral embroidery & scalloped border' },
      includes: { hi: 'एम्ब्रॉयडर्ड कुर्ता + मैचिंग पैंट + स्कैलप्ड बॉर्डर दुपट्टा', en: 'Embroidered kurta, matching trousers & scalloped border dupatta' },
      occasion: { hi: 'पार्टी, संगीत, सगाई व शादी के कार्यक्रम', en: 'Parties, Sangeet, Engagement & Wedding festivities' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'sage-mint-georgette-party-suit',
    sku: 'MB-403',
    category: 'party',
    imageUrl: 'https://i.postimg.cc/P5bnSgSd/1796731201518-2.jpg',
    imageFit: 'cover',
    price: 2700,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'सेज मिंट जॉर्जेट हैवी वर्क पार्टी सूट',
      en: 'Sage Mint Georgette Heavy Work Party Suit',
    },
    description: {
      hi: 'हैवी फ्लोरल नेकलाइन कढ़ाई के साथ सेज-मिंट जॉर्जेट पार्टी वियर सूट, मैचिंग पैंट और कढ़ाईदार दुपट्टा।',
      en: 'Elegant sage-mint georgette party wear suit adorned with heavy floral neckline embroidery, matching pants, and scalloped embroidered dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'प्रीमियम फ्लोई जॉर्जेट (सॉफ्ट लाइनिंग सहित)', en: 'Premium flowy Georgette with soft lining' },
      work: { hi: 'हैवी फ्लोरल नेकलाइन कढ़ाई व स्कैलप्ड एम्ब्रॉयडरी', en: 'Heavy floral neckline embroidery & scalloped work' },
      includes: { hi: 'एम्ब्रॉयडर्ड कुर्ता + मैचिंग पैंट + कढ़ाईदार दुपट्टा', en: 'Embroidered kurta, matching pants & scalloped embroidered dupatta' },
      occasion: { hi: 'मेहंदी, रिसेप्शन, फेस्टिव पार्टी व सगाई', en: 'Mehendi, Reception, Festive Parties & Engagement' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'rani-magenta-georgette-party-suit',
    sku: 'MB-404',
    category: 'party',
    imageUrl: 'https://i.postimg.cc/7Z1rKFKk/1796731239960.jpg',
    imageFit: 'cover',
    price: 2700,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'रानी मैजेंटा जॉर्जेट हैवी वर्क पार्टी सूट',
      en: 'Rani Magenta Georgette Heavy Work Party Suit',
    },
    description: {
      hi: 'शानदार सिल्वर-व्हाइट फ्लोरल वर्क के साथ रानी-मैजेंटा जॉर्जेट पार्टी वियर सूट, मैचिंग पैंट और स्कैलप्ड बॉर्डर दुपट्टा।',
      en: 'Vibrant rani-magenta georgette party wear suit featuring rich silver-white floral work, matching trousers, and scalloped border dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'प्रीमियम फ्लोई जॉर्जेट (सॉफ्ट लाइनिंग सहित)', en: 'Premium flowy Georgette with soft lining' },
      work: { hi: 'रिच सिल्वर-व्हाइट फ्लोरल वर्क व स्कैलप्ड बॉर्डर', en: 'Rich silver-white floral embroidery & scalloped border' },
      includes: { hi: 'एम्ब्रॉयडर्ड कुर्ता + मैचिंग पैंट + स्कैलप्ड बॉर्डर दुपट्टा', en: 'Embroidered kurta, matching trousers & scalloped border dupatta' },
      occasion: { hi: 'शादी, संगीत, करवा चौथ व ग्रैंड फेस्टिव पार्टी', en: 'Weddings, Sangeet, Karwa Chauth & Festive Parties' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'anisha-floral-rust-3804',
    sku: '3804',
    category: 'printed',
    imageUrl: 'https://i.postimg.cc/NM2SKqq5/1796723245870-2.jpg',
    imageFit: 'cover',
    price: 1400,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'अनीशा फ्लोरल रस्ट सूट (3804)',
      en: 'Anisha Floral Rust Suit (3804)',
    },
    description: {
      hi: 'खूबसूरत फ्लोरल प्रिंट के साथ रस्ट ऑरेंज स्ट्रेट-कट सूट, मैचिंग पैंट और प्रिंटेड दुपट्टा।',
      en: 'Warm rust burnt-orange straight-cut suit with intricate botanical floral prints, matching trousers, and printed dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट प्रीमियम कॉटन फेस्टिव ब्लेंड', en: 'Soft premium cotton festive blend' },
      work: { hi: 'बारीक बॉटैनिकल फ्लोरल प्रिंट', en: 'Intricate botanical floral prints' },
      includes: { hi: 'स्ट्रेट-कट कुर्ता + मैचिंग पैंट + प्रिंटेड दुपट्टा', en: 'Straight-cut kurta, matching trousers & printed dupatta' },
      occasion: { hi: 'त्योहार, डे-फंक्शन, ऑफिस व पारिवारिक अवसर', en: 'Festive wear, daytime functions, office & gatherings' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold hand wash or dry clean' },
    },
  },
  {
    id: 'anisha-floral-ivory-3803',
    sku: '3803',
    category: 'printed',
    imageUrl: 'https://i.postimg.cc/VkW2bQGP/1796723248645-2.jpg',
    imageFit: 'cover',
    price: 1400,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'अनीशा फ्लोरल आइवरी सूट (3803)',
      en: 'Anisha Floral Ivory Suit (3803)',
    },
    description: {
      hi: 'गुलाबी और क्रिमसन फ्लोरल प्रिंट के साथ आइवरी-बेज स्ट्रेट-कट सूट, मैचिंग पैंट और दुपट्टा।',
      en: 'Soft ivory-beige straight-cut suit featuring rose and crimson floral bouquet prints, matching pants, and printed dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट प्रीमियम कॉटन फेस्टिव ब्लेंड', en: 'Soft premium cotton festive blend' },
      work: { hi: 'रोज़ व क्रिमसन फ्लोरल बुके प्रिंट', en: 'Rose and crimson floral bouquet prints' },
      includes: { hi: 'स्ट्रेट-कट कुर्ता + मैचिंग पैंट + प्रिंटेड दुपट्टा', en: 'Straight-cut kurta, matching pants & printed dupatta' },
      occasion: { hi: 'त्योहार, पूजा, डे-फंक्शन व ऑफिस वियर', en: 'Festive wear, puja, daytime events & office wear' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold hand wash or dry clean' },
    },
  },
  {
    id: 'anisha-floral-emerald-3801',
    sku: '3801',
    category: 'printed',
    imageUrl: 'https://i.postimg.cc/tC0cSC8Q/1796723047936-2.jpg',
    imageFit: 'cover',
    price: 1400,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'अनीशा फ्लोरल एमराल्ड ग्रीन सूट (3801)',
      en: 'Anisha Floral Emerald Suit (3801)',
    },
    description: {
      hi: 'ओकर और पीच फ्लोरल प्रिंट के साथ एमराल्ड ग्रीन स्ट्रेट-कट सूट, मैचिंग पैंट और दुपट्टा।',
      en: 'Deep emerald green straight-cut suit with ochre and peach floral prints, matching trousers, and printed dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट प्रीमियम कॉटन फेस्टिव ब्लेंड', en: 'Soft premium cotton festive blend' },
      work: { hi: 'ओकर और पीच फ्लोरल प्रिंट', en: 'Ochre and peach botanical floral prints' },
      includes: { hi: 'स्ट्रेट-कट कुर्ता + मैचिंग पैंट + प्रिंटेड दुपट्टा', en: 'Straight-cut kurta, matching trousers & printed dupatta' },
      occasion: { hi: 'मेहंदी, त्योहार, ऑफिस व पारिवारिक अवसर', en: 'Mehendi, festive wear, office & family functions' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold hand wash or dry clean' },
    },
  },
  {
    id: 'anisha-floral-midnight-3802',
    sku: '3802',
    category: 'printed',
    imageUrl: 'https://i.postimg.cc/zBsxc0tQ/1796723148006-2.jpg',
    imageFit: 'cover',
    price: 1400,
    badge: {
      hi: 'न्यू अराइवल',
      en: 'New Arrival',
    },
    badgeTone: 'gold',
    title: {
      hi: 'अनीशा फ्लोरल मिडनाइट ब्लैक सूट (3802)',
      en: 'Anisha Floral Midnight Suit (3802)',
    },
    description: {
      hi: 'कोरल और ब्लश फ्लोरल प्रिंट के साथ चारकोल-ब्लैक स्ट्रेट-कट सूट, मैचिंग पैंट और दुपट्टा।',
      en: 'Charcoal-black straight-cut suit adorned with coral and blush botanical prints, matching trousers, and printed dupatta.',
    },
    sizes: SUIT_SIZE_AND_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट प्रीमियम कॉटन फेस्टिव ब्लेंड', en: 'Soft premium cotton festive blend' },
      work: { hi: 'कोरल और ब्लश बॉटैनिकल फ्लोरल प्रिंट', en: 'Coral and blush botanical floral prints' },
      includes: { hi: 'स्ट्रेट-कट कुर्ता + मैचिंग पैंट + प्रिंटेड दुपट्टा', en: 'Straight-cut kurta, matching trousers & printed dupatta' },
      occasion: { hi: 'ईवनिंग पार्टी, त्योहार, ऑफिस व कैजुअल वियर', en: 'Evening gatherings, festive, office & smart wear' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold hand wash or dry clean' },
    },
  },
  {
    id: 'royal-purple-anarkali',
    sku: 'MB-101',
    category: 'suits',
    imageUrl: 'https://i.postimg.cc/Yqks6BFP/b-IQj80Dv-Yi3a-Pt-Pkaez-Id-2.jpg',
    price: 2499,
    title: {
      hi: 'रॉयल पर्पल गोल्ड-एम्ब्रॉयडर्ड अनारकली गाउन',
      en: 'Royal Purple Gold-Embroidered Anarkali Gown',
    },
    description: {
      hi: 'खूबसूरत गोल्डन फ्लोरल बेल कढ़ाई और स्वीटहार्ट नेकलाइन वाला फ्लोर-लेंथ अनारकली गाउन—शादी व पार्टी के लिए परफेक्ट।',
      en: 'Floor-length deep purple Anarkali gown featuring intricate metallic gold floral vine embroidery and a sweetheart neckline.',
    },
    sizes: STANDARD_SIZES,
    defaultSizeCode: 'M',
    details: {
      fabric: { hi: 'रिच जॉर्जेट-सिल्क ब्लेंड (सॉफ्ट लाइनिंग सहित)', en: 'Rich Georgette-Silk Blend with soft lining' },
      work: { hi: 'मेटैलिक गोल्ड फ्लोरल बेल कढ़ाई', en: 'Metallic gold floral vine embroidery' },
      includes: { hi: 'फ्लोर-लेंथ अनारकली गाउन (मैचिंग फिटिंग)', en: 'Floor-length embroidered Anarkali gown' },
      occasion: { hi: 'शादी, रिसेप्शन, संगीत व फेस्टिव पार्टी', en: 'Wedding, Reception, Sangeet & Festive Parties' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'hot-pink-silk-saree',
    sku: 'MB-102',
    category: 'sarees',
    imageUrl: 'https://i.postimg.cc/nh3gVSCg/b-At-H1XRvup-Oai-Gp4Mkv-O08-2.jpg',
    price: 1800,
    badge: {
      hi: 'रेडी-टू-वियर',
      en: 'Ready to Wear',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'हॉट पिंक रेडी-टू-वियर सिल्क साड़ी और ब्रोकेड ब्लाउज',
      en: 'Hot Pink Ready-to-Wear Silk Saree with Brocade Blouse',
    },
    description: {
      hi: 'पर्पल-गोल्ड फ्लोरल ब्रोकेड ब्लाउज के साथ शानदार हॉट पिंक सिल्क साड़ी—पहनने में आसान और बेहद एलिगेंट लुक।',
      en: 'Vibrant hot pink silk saree paired with an ornate purple-and-gold floral brocade blouse—effortless drape and festive charm.',
    },
    isFreeSizeSaree: true,
    sizes: SAREE_BLOUSE_SIZES,
    defaultSizeCode: 'Free-M',
    details: {
      fabric: { hi: 'प्रीमियम सिल्क साड़ी व ब्रोकेड ब्लाउज', en: 'Lustrous Silk saree with woven brocade blouse' },
      work: { hi: 'प्री-प्लीटेड ड्रेप, पर्पल-गोल्ड फ्लोरल ब्रोकेड', en: 'Pre-pleated drape & purple-gold floral brocade' },
      includes: { hi: 'रेडी-टू-वियर साड़ी + स्टिच्ड ब्रोकेड ब्लाउज', en: 'Ready-to-wear saree & tailored brocade blouse' },
      occasion: { hi: 'पूजा, करवा चौथ, मेहंदी व शादी समारोह', en: 'Puja, Karwa Chauth, Festive & Wedding Events' },
      care: { hi: 'ड्राई क्लीन की सलाह', en: 'Dry clean recommended' },
    },
  },
  {
    id: 'ivory-printed-lehenga-offer',
    sku: 'MB-103',
    category: 'lehengas',
    imageUrl: 'https://i.postimg.cc/4xwk7NFF/9Ip-VWx-JPV8w4G1ru-Bh-AOw-W-2.jpg',
    price: 2000,
    mrp: 3200,
    badge: {
      hi: 'वेडिंग सीजन ऑफर ✨',
      en: 'Wedding Season Offer ✨',
    },
    badgeTone: 'gold',
    title: {
      hi: 'आइवरी प्रिंटेड लहंगा और सेज-गोल्ड ऑर्गेंजा दुपट्टा सेट',
      en: 'Ivory Motif Printed Lehenga & Sage-Gold Organza Dupatta Set',
    },
    description: {
      hi: 'वेडिंग सीजन स्पेशल डिस्काउंट रेट! गोल्ड फ्लोरल बॉर्डर लहंगा, टाई-शोल्डर चोली और हल्के ऑर्गेंजा दुपट्टे का ट्रेंडी सेट।',
      en: 'Wedding season special rate! Contemporary ivory motif lehenga with gold floral hem, tie-shoulder choli & sage-gold organza dupatta.',
    },
    sizes: STANDARD_SIZES,
    defaultSizeCode: 'M',
    details: {
      fabric: { hi: 'चंदेरी सिल्क लहंगा व शीयर ऑर्गेंजा दुपट्टा', en: 'Chanderi Silk lehenga with sheer organza dupatta' },
      work: { hi: 'आइवरी मोटिफ प्रिंट व गोल्ड फ्लोरल बॉर्डर', en: 'Ivory motif print with gold floral hem border' },
      includes: { hi: 'फ्लेयर्ड लहंगा + टाई-शोल्डर चोली + ऑर्गेंजा दुपट्टा', en: 'Flared lehenga, tie-shoulder choli & organza dupatta' },
      occasion: { hi: 'डे वेडिंग, हल्दी, संगीत व ब्राइड्समेड लुक', en: 'Day Wedding, Haldi, Sangeet & Bridesmaid Look' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'teal-paisley-lehenga',
    sku: 'MB-104',
    category: 'lehengas',
    imageUrl: 'https://i.postimg.cc/ht0gL0h1/a-X2CJp-Xy-U6O4j-VZ2QKZk-Ti-2.jpg',
    price: 3299,
    title: {
      hi: 'टील पैस्ले प्रिंटेड लहंगा और रेड फ्लोरल चोली सेट',
      en: 'Teal Paisley Printed Lehenga & Red Floral Choli Set',
    },
    description: {
      hi: 'खूबसूरत हैंडक्राफ्टेड लटकन और घेरदार टील-ब्लू पैस्ले स्कर्ट के साथ कंट्रास्ट रेड फ्लोरल चोली—मेहंदी व संगीत के लिए खास।',
      en: 'Rich teal-blue paisley flared lehenga with handcrafted side latkan tassels paired with a vibrant red-and-gold floral choli.',
    },
    sizes: STANDARD_SIZES,
    defaultSizeCode: 'M',
    details: {
      fabric: { hi: 'आर्ट सिल्क घेरदार स्कर्ट व रिच प्रिंटेड चोली', en: 'Art Silk flared skirt with vibrant printed choli' },
      work: { hi: 'पैस्ले प्रिंट, गोल्ड बॉर्डर व हैंडक्राफ्टेड लटकन', en: 'Paisley motif print with handcrafted side latkans' },
      includes: { hi: 'लहंगा स्कर्ट + कंट्रास्ट रेड चोली + मैचिंग लटकन', en: 'Flared lehenga, contrast red choli & latkan tassels' },
      occasion: { hi: 'मेहंदी, संगीत, गरबा व फेस्टिवल', en: 'Mehendi, Sangeet, Garba & Festive Gatherings' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'ivory-gold-bridal-lehenga',
    sku: 'MB-105',
    category: 'lehengas',
    imageUrl: 'https://i.postimg.cc/L4rH2Xrh/9riz20Tmjllb9h-Gj-Jq1k4h-3.jpg',
    price: 4499,
    badge: {
      hi: 'ब्राइडल स्पेशल',
      en: 'Bridal Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'आइवरी-गोल्ड ओम्ब्रे हेवी एम्ब्रॉयडर्ड ब्राइडल लहंगा',
      en: 'Ivory & Gold Ombre Heavy Embroidered Bridal Lehenga',
    },
    description: {
      hi: 'मोतियों की झालर वाली चोली, बारीक जरी कढ़ाई और स्कैलप्ड दुपट्टे के साथ शाही आइवरी-गोल्ड ब्राइडल लहंगा सेट।',
      en: 'Regal ivory-to-gold ombre bridal lehenga set with pearl-fringe choli, intricate zari embroidery & scalloped net dupatta.',
    },
    sizes: STANDARD_SIZES,
    defaultSizeCode: 'M',
    details: {
      fabric: { hi: 'ब्राइडल नेट व सिल्क ओम्ब्रे (कैन-कैन सपोर्ट)', en: 'Bridal Silk-Net Ombre with structured flare' },
      work: { hi: 'बारीक जरी कढ़ाई, मोती झालर व स्कैलप्ड बॉर्डर', en: 'Heavy zari embroidery, pearl fringe & scalloped edge' },
      includes: { hi: 'हेवी लहंगा + पर्ल-फ्रिंज चोली + स्कैलप्ड दुपट्टा', en: 'Bridal lehenga, pearl-fringe choli & scalloped net dupatta' },
      occasion: { hi: 'ब्राइडल, सगाई, रिसेप्शन व शाही शादी', en: 'Bridal, Engagement, Reception & Royal Weddings' },
      care: { hi: 'केवल प्रोफेशनल ड्राई क्लीन', en: 'Professional dry clean only' },
    },
  },
  {
    id: 'maroon-banarasi-salwar-suit',
    sku: 'MB-106',
    category: 'suits',
    imageUrl: 'https://i.postimg.cc/8PKjRD3N/8E4UBh8Nmgp1idvl-L0v-Jj-2.jpg',
    price: 2199,
    title: {
      hi: 'मैरून बनारसी जरी सिल्क सलवार सूट सेट',
      en: 'Maroon Banarasi Zari Silk Salwar Suit Set',
    },
    description: {
      hi: 'गले, बाजू और दामन पर पारंपरिक गोल्डन बनारसी जरी बॉर्डर के साथ रिच मैरून सिल्क कुर्ता और सलवार सेट।',
      en: 'Rich deep maroon silk straight kurta and salwar adorned with traditional woven gold zari borders on neckline, sleeves & hem.',
    },
    sizes: STANDARD_SIZES,
    defaultSizeCode: 'M',
    details: {
      fabric: { hi: 'पारंपरिक बनारसी सिल्क ब्लेंड', en: 'Traditional Banarasi silk blend' },
      work: { hi: 'वोवन गोल्ड जरी बॉर्डर (गला, बाजू व दामन)', en: 'Woven gold zari borders on neck, sleeves & hem' },
      includes: { hi: 'स्ट्रेट कुर्ता + मैचिंग सलवार सेट', en: 'Straight zari-border kurta & matching salwar' },
      occasion: { hi: 'त्योहार, पूजा, पारिवारिक समारोह व गिफ्टिंग', en: 'Festivals, Puja, Family Functions & Gifting' },
      care: { hi: 'केवल ड्राई क्लीन', en: 'Dry clean only' },
    },
  },
  {
    id: 'navy-blue-bandhani-pashmina',
    sku: 'MB-201',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/HsNdVpqb/a-TJf65FRf-Eudk-FRR1-r-q-H-2.jpg',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'नेवी ब्लू बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Navy Blue Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'गहरे नेवी ब्लू रंग में खूबसूरत बांधनी और रंगीन बॉर्डर प्रिंट वाला गर्म सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और प्रिंटेड दुपट्टे के साथ।',
      en: 'Warm semi-woolen Pashmina Bandhani suit set in deep navy blue with colourful geometric neckline & border print, matching bottom, and printed dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'बांधनी व रंगीन ज्योमेट्रिक नेकलाइन-बॉर्डर प्रिंट', en: 'Bandhani & colourful geometric neckline/border print' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + प्रिंटेड दुपट्टा', en: 'Kurta fabric, matching bottom & printed dupatta' },
      occasion: { hi: 'सर्दियों का डेली वियर, ऑफिस व कैजुअल आउटिंग', en: 'Winter daily wear, office & casual gatherings' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'emerald-green-bandhani-pashmina',
    sku: 'MB-202',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/dQbKYWrm/b-V48c-IOqzv-F3f1y3e-Ks4ia-2.jpg',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'एमराल्ड ग्रीन बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Emerald Green Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'एमराल्ड ग्रीन रंग में पारंपरिक बांधनी प्रिंट वाला गर्म सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और लटकन वाले बांधनी दुपट्टे के साथ।',
      en: 'Rich emerald bottle-green semi-woolen Pashmina suit featuring traditional Bandhani diamond motifs, matching trousers, and tasselled Bandhani dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'पारंपरिक बांधनी डायमंड मोटिफ प्रिंट व लटकन', en: 'Traditional Bandhani diamond motifs & tassels' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + टैसेल दुपट्टा', en: 'Kurta fabric, matching bottom & tasselled dupatta' },
      occasion: { hi: 'सर्दियों के त्योहार, डेली वियर व गिफ्टिंग', en: 'Winter festive, daily wear & gifting' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'crimson-maroon-bandhani-pashmina',
    sku: 'MB-203',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/WzJS8w4J/9prk-S9OOAh-Y9i4ha-XTL4ON-2.jpg',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'मरून बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Crimson Maroon Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'आकर्षक मरून रंग में बारीक बांधनी प्रिंट वाला सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और खूबसूरत बॉर्डर वाले दुपट्टे के साथ।',
      en: 'Festive crimson-maroon semi-woolen Pashmina suit with intricate Bandhani print, matching bottom, and paisley-bordered dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'बारीक बांधनी प्रिंट व पैस्ले बॉर्डर दुपट्टा', en: 'Intricate Bandhani print & paisley-bordered dupatta' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + प्रिंटेड दुपट्टा', en: 'Kurta fabric, matching bottom & bordered dupatta' },
      occasion: { hi: 'पूजा, विंटर फेस्टिव व पारिवारिक अवसर', en: 'Puja, winter festive & family gatherings' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'olive-green-bandhani-pashmina',
    sku: 'MB-204',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/C15cBgTz/alv-ADKUe7o-H3p-O-GPy-Pk-Cr-2.jpg',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'ऑलिव ग्रीन बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Olive Green Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'क्लासिक ऑलिव ग्रीन रंग में ज्योमेट्रिक बांधनी प्रिंट वाला सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और दुपट्टे के साथ।',
      en: 'Elegant olive-green semi-woolen Pashmina suit with classic geometric Bandhani print, matching bottom, and tasselled dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'क्लासिक ज्योमेट्रिक बांधनी प्रिंट', en: 'Classic geometric Bandhani print with tassels' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + टैसेल दुपट्टा', en: 'Kurta fabric, matching bottom & tasselled dupatta' },
      occasion: { hi: 'ऑफिस वियर, डेली वियर व विंटर आउटिंग', en: 'Office wear, daily wear & winter outings' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'wine-magenta-bandhani-pashmina',
    sku: 'MB-205',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/1Xg7TZvS/9ge-Ot-LBa1V25v-HLB4Fkk-Wc.png',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'वाइन मैजेंटा बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Wine Magenta Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'खूबसूरत वाइन-मैजेंटा रंग में पारंपरिक बांधनी प्रिंट वाला विंटर सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और दुपट्टे के साथ।',
      en: 'Rich wine-magenta semi-woolen Pashmina winter suit with traditional Bandhani motifs, matching bottom, and paisley-bordered dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'पारंपरिक बांधनी मोटिफ व पैस्ले बॉर्डर', en: 'Traditional Bandhani motifs & paisley border' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + प्रिंटेड दुपट्टा', en: 'Kurta fabric, matching bottom & bordered dupatta' },
      occasion: { hi: 'विंटर पार्टी, त्योहार व डेली एलिगेंट वियर', en: 'Winter gatherings, festivals & everyday elegance' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'mustard-yellow-bandhani-pashmina',
    sku: 'MB-206',
    category: 'pashmina',
    imageUrl: 'https://i.postimg.cc/cHdNV6nV/a9Zp-c-VSv-S43q-ILy-XHy-OOB.png',
    imageFit: 'contain',
    price: 700,
    badge: {
      hi: 'विंटर स्पेशल',
      en: 'Winter Special',
    },
    badgeTone: 'maroon',
    title: {
      hi: 'मस्टर्ड येलो बांधनी सेमी-वूलन पश्मीना सूट',
      en: 'Mustard Yellow Bandhani Semi-Woolen Pashmina Suit',
    },
    description: {
      hi: 'वाइब्रेंट मस्टर्ड येलो रंग में ऑल-ओवर बांधनी प्रिंट वाला सेमी-वूलन पश्मीना सूट, मैचिंग बॉटम और दुपट्टे के साथ।',
      en: 'Vibrant mustard-yellow semi-woolen Pashmina suit with all-over Bandhani print, matching trousers, and tasselled Bandhani dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: 'सॉफ्ट गर्म सेमी-वूलन पश्मीना', en: 'Soft warm Semi-Woolen Pashmina' },
      work: { hi: 'ऑल-ओवर बांधनी प्रिंट व लटकन दुपट्टा', en: 'All-over Bandhani print & tasselled dupatta' },
      includes: { hi: 'कुर्ता फैब्रिक + मैचिंग बॉटम + टैसेल दुपट्टा', en: 'Kurta fabric, matching bottom & tasselled dupatta' },
      occasion: { hi: 'हल्दी, पूजा, बसंत व सर्दियों का कैजुअल वियर', en: 'Haldi, puja, festive mornings & winter wear' },
      care: { hi: 'हल्के ठंडे पानी से हैंड वॉश या ड्राई क्लीन', en: 'Gentle cold wash or dry clean' },
    },
  },
  {
    id: 'black-beige-block-print-cotton',
    sku: 'MB-207',
    category: 'cotton',
    imageUrl: 'https://i.postimg.cc/pXmtNwmF/1796462243408.png',
    imageFit: 'contain',
    price: 1400,
    badge: {
      hi: 'प्योर कॉटन',
      en: 'Pure Cotton',
    },
    badgeTone: 'gold',
    title: {
      hi: 'ब्लैक एंड बेज ब्लॉक-प्रिंट कॉटन सूट',
      en: 'Black & Beige Block-Print Pure Cotton Suit',
    },
    description: {
      hi: 'प्रीमियम ब्लैक और बेज रंग में पारंपरिक ब्लॉक-प्रिंट प्योर कॉटन सूट सेट, प्रिंटेड पैंट और हैवी बॉर्डर वाले कॉटन दुपट्टे के साथ।',
      en: 'Premium black and beige traditional block-printed pure cotton suit set with printed straight pants and heavily bordered cotton dupatta.',
    },
    isUnstitchedSet: true,
    sizes: SUIT_STITCHING_OPTIONS,
    defaultSizeCode: 'Unstitched',
    details: {
      fabric: { hi: '100% प्रीमियम प्योर कॉटन', en: '100% Premium Pure Cotton' },
      work: { hi: 'पारंपरिक हैंड-स्टाइल ब्लॉक प्रिंट व हैवी बॉर्डर', en: 'Traditional block print with heavily bordered dupatta' },
      includes: { hi: 'कॉटन कुर्ता + प्रिंटेड स्ट्रेट पैंट + कॉटन दुपट्टा', en: 'Cotton kurta fabric, printed pant fabric & bordered dupatta' },
      occasion: { hi: 'ऑफिस, डे-फंक्शन, समर व ऑल-सीजन वियर', en: 'Office, daytime functions & all-season wear' },
      care: { hi: 'अलग से हल्के ठंडे पानी में धोएं', en: 'Gentle cold hand wash separately' },
    },
  },
];

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);

export const getSizeLabel = (product: Product, sizeCode: string, lang: 'hi' | 'en'): string => {
  const found = product.sizes.find((s) => s.code === sizeCode);
  return found ? found.label[lang] : sizeCode;
};

export const getShortSizeDisplay = (option: ProductSizeOption, lang: 'hi' | 'en'): string => {
  if (option.shortLabel) return option.shortLabel[lang];
  return option.code.startsWith('Free-') ? option.code.replace('Free-', '') : option.code;
};
