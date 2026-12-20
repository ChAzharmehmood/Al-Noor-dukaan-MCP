export type PageRoute = 'home' | 'mcp' | 'agent';

export type ProductCategory = 'all' | 'nuts' | 'fruits' | 'gifts';

export interface ProductCrop {
  /** Percentage X center on source hero image */
  xPercent: number;
  /** Percentage Y center on source hero image */
  yPercent: number;
  /** Zoom factor to frame the single hammered brass bowl */
  scale: number;
}

export interface ProductItem {
  id: string;
  name: string;
  urduName: string;
  category: Exclude<ProductCategory, 'all'>;
  price: number;
  unit: string;
  stockStatus: 'In Stock' | 'Limited Stock';
  origin: string;
  note: string;
  image?: string;
  /** Optional focused crop inside the hero spread photograph */
  heroCrop?: ProductCrop;
  /** Bespoke studio botanical plate identifier for specialty harvests */
  botanicalKey?: 'kishmish' | 'chilgoza' | 'makhana';
  alt: string;
  promptHint: string;
}

export const IMAGES = {
  heroSpread: '/src/assets/images/hero_al_noor_spread_1797752286332.jpg',
  almonds: '/src/assets/images/product_badam_almonds_1797752286626.jpg',
  pistachios: '/src/assets/images/product_pista_pistachios_1797752287062.jpg',
  giftBox: '/src/assets/images/product_gift_box_1797752285930.jpg',
  shopInterior: '/src/assets/images/shop_bazaar_interior_1797752288420.jpg',
  agentAvatar: '/src/assets/images/ai_robot_avatar_1797753822461.jpg',
} as const;

export const PRODUCTS: ProductItem[] = [
  {
    id: 'badam',
    name: 'Badam (Almonds)',
    urduName: 'بادام',
    category: 'nuts',
    price: 2800,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Whole American',
    note: 'Crisp, sweet kernels sorted daily for baking and gifting.',
    image: IMAGES.almonds,
    alt: 'Close-up of whole golden-brown Badam almonds in a dark stoneware bowl on travertine stone',
    promptHint: 'Mujhe 1 kg badam order karna hai',
  },
  {
    id: 'kaju',
    name: 'Kaju (Cashews)',
    urduName: 'کاجو',
    category: 'nuts',
    price: 3400,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'W240 Roasted',
    note: 'Creamy whole cashews lightly roasted without excess salt.',
    image: IMAGES.heroSpread,
    heroCrop: { xPercent: 54, yPercent: 28, scale: 3.7 },
    alt: 'Whole creamy Kaju cashews displayed in a hammered antique brass bowl',
    promptHint: 'Mujhe 1 kg kaju order karna hai',
  },
  {
    id: 'akhrot',
    name: 'Akhrot (Walnuts)',
    urduName: 'اخروٹ',
    category: 'nuts',
    price: 2200,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Swat Valley',
    note: 'Oil-rich mountain walnut halves with bright amber tone.',
    image: IMAGES.heroSpread,
    heroCrop: { xPercent: 76, yPercent: 64, scale: 3.4 },
    alt: 'Fresh Akhrot walnut halves brimming inside a hammered brass bowl',
    promptHint: 'Mujhe 1 kg akhrot order karna hai',
  },
  {
    id: 'pista',
    name: 'Pista (Pistachios)',
    urduName: 'پستہ',
    category: 'nuts',
    price: 3600,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Iranian Split',
    note: 'Vibrant emerald kernels roasted gently in natural shells.',
    image: IMAGES.pistachios,
    alt: 'Close-up of roasted Iranian Pista pistachios with green kernels in a brass-rimmed ceramic bowl',
    promptHint: 'Mujhe 1 kg pista order karna hai',
  },
  {
    id: 'khajoor',
    name: 'Khajoor (Dates)',
    urduName: 'کھجور',
    category: 'fruits',
    price: 1200,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Soft Selected',
    note: 'Glossy caramel-soft dates ideal for daily energy and hospitality.',
    image: IMAGES.heroSpread,
    heroCrop: { xPercent: 52, yPercent: 56, scale: 3.4 },
    alt: 'Glossy dark amber Khajoor dates piled in a rustic stoneware bowl',
    promptHint: 'Mujhe 1 kg khajoor order karna hai',
  },
  {
    id: 'kishmish',
    name: 'Kishmish (Raisins)',
    urduName: 'کشمش',
    category: 'fruits',
    price: 900,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Sundarkhani Gold',
    note: 'Sun-dried golden seedless raisins with balanced honey sweetness.',
    botanicalKey: 'kishmish',
    alt: 'Botanical studio illustration of golden Sundarkhani Kishmish raisins',
    promptHint: 'Mujhe 1 kg kishmish order karna hai',
  },
  {
    id: 'anjeer',
    name: 'Anjeer (Dried Figs)',
    urduName: 'انجیر',
    category: 'fruits',
    price: 2600,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Mountain Garland',
    note: 'Plump, fiber-rich figs cured naturally for tender chew.',
    image: IMAGES.heroSpread,
    heroCrop: { xPercent: 36, yPercent: 40, scale: 3.45 },
    alt: 'Plump Anjeer dried figs resting inside a small hammered brass bowl',
    promptHint: 'Mujhe 1 kg anjeer order karna hai',
  },
  {
    id: 'khubani',
    name: 'Khubani (Dried Apricots)',
    urduName: 'خوبانی',
    category: 'fruits',
    price: 1400,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Hunza Harvest',
    note: 'Bright tangy-sweet orchard apricots packed airtight for freshness.',
    image: IMAGES.heroSpread,
    heroCrop: { xPercent: 66, yPercent: 41, scale: 3.55 },
    alt: 'Golden orange Khubani dried apricots arranged inside a dark ceramic bowl',
    promptHint: 'Mujhe 1 kg khubani order karna hai',
  },
  {
    id: 'chilgoza',
    name: 'Chilgoza (Pine Nuts)',
    urduName: 'چلغوزہ',
    category: 'nuts',
    price: 6500,
    unit: '/kg',
    stockStatus: 'Limited Stock',
    origin: 'Waziristan Roasted',
    note: 'Signature slender pine nuts roasted fresh in small winter batches.',
    botanicalKey: 'chilgoza',
    alt: 'Botanical studio illustration of roasted Waziristan Chilgoza pine nuts',
    promptHint: 'Chilgoza stock mein hai? Mujhe rate batayein',
  },
  {
    id: 'makhana',
    name: 'Makhana (Fox Nuts)',
    urduName: 'مکھانہ',
    category: 'nuts',
    price: 1800,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'Light Puffed',
    note: 'Airy, crunchy lotus seeds ready for roasting with ghee or kheer.',
    botanicalKey: 'makhana',
    alt: 'Botanical studio illustration of puffed white Makhana fox nuts',
    promptHint: 'Mujhe 1 kg makhana order karna hai',
  },
  {
    id: 'mixed-dry-fruits',
    name: 'Mixed Dry Fruits',
    urduName: 'مکس ڈرائی فروٹس',
    category: 'gifts',
    price: 2500,
    unit: '/kg',
    stockStatus: 'In Stock',
    origin: 'House Blend',
    note: 'Balanced blend of almonds, cashews, walnuts, pistachios, and raisins.',
    image: IMAGES.heroSpread,
    alt: 'Assorted bowls of Al-Noor Mixed Dry Fruits including almonds, cashews, walnuts, dates, figs, and pistachios',
    promptHint: 'Mujhe 1 kg mixed dry fruits order karna hai',
  },
  {
    id: 'gift-box-medium',
    name: 'Gift Box Medium',
    urduName: 'گفٹ باکس میڈیم',
    category: 'gifts',
    price: 3500,
    unit: 'each',
    stockStatus: 'In Stock',
    origin: 'Emerald Keepsake',
    note: 'Six-section emerald rigid box with gold clasp for weddings and Eid.',
    image: IMAGES.giftBox,
    alt: 'Emerald-green luxury dry fruit keepsake gift box opened to reveal six compartments of nuts, dates, figs, and apricots',
    promptHint: 'Mujhe ek Gift Box Medium order karna hai',
  },
];

export const GALLERY_ITEMS = [
  {
    src: IMAGES.heroSpread,
    alt: 'Signature brass bowl collection of assorted dry fruits and nuts on deep emerald linen',
    title: 'Seasonal Brass Collection',
    subtitle: 'Hand-graded harvests',
  },
  {
    src: IMAGES.almonds,
    alt: 'Golden whole almonds resting on warm travertine stone',
    title: 'Whole Badam Reserve',
    subtitle: 'Sweet & oil-rich',
  },
  {
    src: IMAGES.pistachios,
    alt: 'Split Iranian pistachios in a handmade brass-rimmed bowl',
    title: 'Roasted Pista',
    subtitle: 'Lightly salted daily',
  },
  {
    src: IMAGES.giftBox,
    alt: 'Deep green keepsake gift box tied with satin ribbon',
    title: 'Bespoke Gifting',
    subtitle: 'Weddings & corporate',
  },
  {
    src: IMAGES.shopInterior,
    alt: 'Interior of Al-Noor Dry Fruits House with teak shelves and woven burlap sacks',
    title: 'Blue Area Boutique',
    subtitle: 'Shop #12, Islamabad',
  },
];

export const MCP_TOOLS = [
  {
    name: 'search_shop_policies',
    category: 'Unstructured RAG',
    description: 'Searches shop policies, timings, delivery fees, and FAQs stored in the vector store.',
    iconKey: 'book' as const,
    samplePrompt: 'Dukaan kitne baje khulti hai?',
  },
  {
    name: 'check_price_and_stock',
    category: 'Structured RAG',
    description: 'Reads live product prices per kg and current inventory directly from Google Sheets.',
    iconKey: 'sheet' as const,
    samplePrompt: 'Badam ka rate aur stock batao',
  },
  {
    name: 'book_order',
    category: 'Order Workflow',
    description: 'Collects customer name, phone, address, and city, then logs the order into Sheets.',
    iconKey: 'package' as const,
    samplePrompt: 'Mujhe 1 kg kaju order karna hai',
  },
  {
    name: 'record_sale',
    category: 'Ledger Sync',
    description: 'Appends completed counter or online sales to maintain an accurate daily sales book.',
    iconKey: 'receipt' as const,
    samplePrompt: 'Aaj 3 kg pista 10800 mein bika, sale record karo',
  },
  {
    name: 'record_expense',
    category: 'Ledger Sync',
    description: 'Records supplier stock purchases and daily shop expenses in real time.',
    iconKey: 'wallet' as const,
    samplePrompt: 'Aaj packing par 1500 kharcha hua, expense record karo',
  },
  {
    name: 'compare_market_prices',
    category: 'Live Web Search',
    description: 'Checks current Pakistan market prices via Tavily search to benchmark competitiveness.',
    iconKey: 'globe' as const,
    samplePrompt: 'Market mein kaju ka rate kya hai?',
  },
  {
    name: 'calculator',
    category: 'Utility Tool',
    description: 'Computes exact weights, bulk discounts up to 15%, delivery charges, and totals.',
    iconKey: 'calc' as const,
    samplePrompt: '2.5 kg badam 2800 per kg ke hisab se kitne ke hue?',
  },
  {
    name: 'current_datetime',
    category: 'Utility Tool',
    description: 'Returns accurate Pakistan date and time to check opening hours and Jumma break.',
    iconKey: 'clock' as const,
    samplePrompt: 'Abhi Pakistan mein kya time hai?',
  },
  {
    name: 'send_order_confirmation',
    category: 'Messaging',
    description: 'Dispatches a formatted order receipt email to the customer or shop owner via Gmail.',
    iconKey: 'mail' as const,
    samplePrompt: 'Mere order ki confirmation email bhejo',
  },
];

export const ARCH_NODES = [
  {
    id: 'customer',
    label: 'Customer',
    sublabel: 'WhatsApp / Website',
    role: 'Shoppers ask about rates, opening timings, market comparisons, or place orders in Roman Urdu or English.',
  },
  {
    id: 'agent',
    label: 'AI Agent',
    sublabel: 'Gemini',
    role: 'Understands user intent, maintains session memory, plans which tool calls are needed, and drafts warm replies.',
  },
  {
    id: 'client',
    label: 'MCP Client',
    sublabel: 'Protocol Bridge',
    role: 'Discovers available tools dynamically from the server and sends structured JSON-RPC tool invocations.',
  },
  {
    id: 'server',
    label: 'MCP Server',
    sublabel: 'n8n Workflow',
    role: 'Exposes all 9 Al-Noor shop capabilities over a single standardized USB-like endpoint for any AI client.',
  },
  {
    id: 'tools',
    label: 'Tools Layer',
    sublabel: '9 Shop Functions',
    role: 'Validates parameters for RAG policy lookup, stock reads, order booking, sales, expenses, math, and web search.',
  },
  {
    id: 'backends',
    label: 'Data Backends',
    sublabel: 'Sheets · Vector · Gmail · Tavily',
    role: 'Persists orders and ledger tabs in Google Sheets, searches 18 FAQ chunks, sends Gmail confirmations, and queries live web rates.',
  },
];

export const SHOP_DETAILS = {
  address: 'Shop #12, Main Bazaar, Blue Area, Islamabad',
  phone: '+92-300-1234567',
  whatsappHref: 'https://wa.me/923001234567',
  timings: [
    { day: 'Monday – Thursday', hours: '10:00 AM – 9:00 PM' },
    { day: 'Friday', hours: '10:00 AM – 9:00 PM (Jumma break 12:30 – 2:30 PM)' },
    { day: 'Saturday', hours: '10:00 AM – 10:00 PM' },
    { day: 'Sunday', hours: '11:00 AM – 7:00 PM' },
  ],
  delivery: [
    { region: 'Islamabad / Rawalpindi', fee: 'Rs 200' },
    { region: 'Other Cities Across Pakistan', fee: 'Rs 350' },
    { region: 'Orders Above Rs 5,000', fee: 'Free Delivery' },
  ],
};
