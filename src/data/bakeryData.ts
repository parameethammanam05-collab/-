import { CategoryId, Order, Product } from '../types/bakery';

export const HERO_IMAGE = '/src/assets/images/hero_kaem_bakery_1796007071825.jpg';

export const FREE_DELIVERY_THRESHOLD = 1200;
export const STANDARD_DELIVERY_FEE = 80;

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'whole-cakes', label: 'เค้กปอนด์' },
  { id: 'tarts-slices', label: 'ทาร์ต & ชีสเค้ก' },
  { id: 'viennoiserie', label: 'ครัวซองต์ & ขนมปัง' },
  { id: 'gift-boxes', label: 'เซตของขวัญ & บราวนี่' },
  { id: 'beverages', label: 'เครื่องดื่มคู่ขนม' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'strawberry-shortcake',
    name: 'สตรอว์เบอร์รีครีมสดชอร์ตเค้ก',
    englishName: 'Fresh Strawberry Chantilly Shortcake',
    category: 'whole-cakes',
    categoryLabel: 'เค้กปอนด์',
    tagline: 'เค้กสปอนจ์วานิลลานุ่มเบา สอดไส้สตรอว์เบอร์รีสดและครีมฮอกไกโด',
    description:
      'เมนูซิกเนเจอร์ประจำร้านแก้มเบเกอร์รี่ เนื้อเค้กสปอนจ์สูตรญี่ปุ่นตีสดใหม่ทุกเช้า ตัดรสด้วยซอสสตรอว์เบอร์รีโฮมเมดและครีมนมสดฮอกไกโดแท้สูตรหวานน้อย',
    ingredients: ['ครีมนมสดฮอกไกโด', 'สตรอว์เบอร์รีสดเกรดพรีเมียม', 'ฝักวานิลลามาดากัสการ์', 'ไข่ไก่สดออร์แกนิก'],
    allergens: 'แป้งสาลี, ไข่ไก่, นมและผลิตภัณฑ์จากนม',
    leadTimeNote: 'อบสดใหม่ทุกวัน · สั่งด่วนล่วงหน้า 2 ชม.',
    image: '/src/assets/images/cake_strawberry_shortcake_1796007071687.jpg',
    highlightTag: 'ขายดีประจำร้าน',
    supportsInscription: true,
    variants: [
      { id: '1p', label: '1 ปอนด์ (เส้นผ่านศูนย์กลาง 6 นิ้ว)', price: 890, servings: '4–6 ท่าน' },
      { id: '2p', label: '2 ปอนด์ (เส้นผ่านศูนย์กลาง 8 นิ้ว)', price: 1590, servings: '8–12 ท่าน' },
      { id: '3p', label: '3 ปอนด์ (เส้นผ่านศูนย์กลาง 9 นิ้ว)', price: 2250, servings: '14–18 ท่าน' },
    ],
  },
  {
    id: 'basque-burnt-cheesecake',
    name: 'บาสก์เบิร์นชีสเค้กหน้าไหม้คาราเมล',
    englishName: 'Caramelized Basque Burnt Cheesecake',
    category: 'whole-cakes',
    categoryLabel: 'เค้กปอนด์',
    tagline: 'เนื้อครีมชีสฝรั่งเศสฉ่ำละมุนตรงกลาง หอมกลิ่นคาราเมลอบไฟแรง',
    description:
      'ใช้ครีมชีสแท้จากแคว้นนอร์มังดีผสมมาสคาร์โปเน่ อบด้วยอุณหภูมิสูงให้ผิวด้านนอกสีน้ำตาลทองหอมกรุ่น ขณะที่เนื้อด้านในยังคงความเนียนนุ่มละลายในปาก เสิร์ฟคู่แบล็กเบอร์รีสด',
    ingredients: ['ครีมชีสฝรั่งเศส', 'มาสคาร์โปเน่', 'วิปปิ้งครีมแท้', 'แบล็กเบอร์รีสด'],
    allergens: 'ไข่ไก่, นมและผลิตภัณฑ์จากนม',
    leadTimeNote: 'อบสดใหม่ทุกวัน · พร้อมส่งภายในวัน',
    image: '/src/assets/images/cake_basque_cheesecake_1796007072823.jpg',
    supportsInscription: true,
    variants: [
      { id: 'slice', label: 'แบบชิ้น (1/8 ปอนด์)', price: 185, servings: '1 ท่าน' },
      { id: '1p', label: '1 ปอนด์ (6 นิ้ว)', price: 950, servings: '4–6 ท่าน' },
      { id: '2p', label: '2 ปอนด์ (8 นิ้ว)', price: 1750, servings: '8–12 ท่าน' },
    ],
  },
  {
    id: 'belgian-dark-chocolate',
    name: 'ดาร์กช็อกโกแลตกานาชเค้ก 70%',
    englishName: '70% Belgian Dark Chocolate Ganache',
    category: 'whole-cakes',
    categoryLabel: 'เค้กปอนด์',
    tagline: 'มูสช็อกโกแลตเบลเยียมเข้มข้นสลับชั้นเค้กโกโก้เนื้อชุ่มฉ่ำ',
    description:
      'รังสรรค์จากดาร์กช็อกโกแลตแท้ 70% จากเบลเยียม เคลือบด้วยกานาชเงางามและราสป์เบอร์รีสด รสเข้มลึกกลมกล่อม ไม่หวานเลี่ยน เหมาะสำหรับผู้ที่ชื่นชอบช็อกโกแลตแท้',
    ingredients: ['ดาร์กช็อกโกแลตเบลเยียม 70%', 'เนยสดฝรั่งเศส', 'ผงโกโก้ดัตช์แท้', 'ราสป์เบอร์รีสด'],
    allergens: 'แป้งสาลี, ไข่ไก่, นม, เลซิตินจากถั่วเหลือง',
    leadTimeNote: 'อบสดใหม่ทุกวัน · แนะนำสั่งล่วงหน้า 3 ชม.',
    image: '/src/assets/images/box_chocolate_brownie_macaron_1796007072918.jpg',
    highlightTag: 'วัตถุดิบนำเข้า',
    supportsInscription: true,
    variants: [
      { id: '1p', label: '1 ปอนด์ (6 นิ้ว)', price: 980, servings: '4–6 ท่าน' },
      { id: '2p', label: '2 ปอนด์ (8 นิ้ว)', price: 1790, servings: '8–12 ท่าน' },
      { id: 'box-pair', label: 'เซตเค้ก 1 ปอนด์ + มาการอง 6 ชิ้น', price: 1380, servings: 'ชุดของขวัญ' },
    ],
  },
  {
    id: 'yuzu-meringue-tart',
    name: 'ทาร์ตยูซุเลมอนเมอแรงก์',
    englishName: 'Yuzu Citrus Meringue Tart',
    category: 'tarts-slices',
    categoryLabel: 'ทาร์ต & ชีสเค้ก',
    tagline: 'ครีมส้มยูซุเปรี้ยวสดชื่นบนฐานทาร์ตเนยกรอบ ท็อปเมอแรงก์เบิร์นไฟ',
    description:
      'ฐานแป้งทาร์ตอัลมอนด์อบกรอบหอมเนย เติมไส้ครีมส้มยูซุคั้นสดจากจังหวัดโคจิ ประเทศญี่ปุ่น ตัดรสกับสวิสเมอแรงก์เนื้อนุ่มเบาที่เบิร์นผิวพอหอม',
    ingredients: ['น้ำส้มยูซุแท้จากญี่ปุ่น', 'แป้งอัลมอนด์', 'เนยสด AOP', 'สวิสเมอแรงก์'],
    allergens: 'แป้งสาลี, ไข่ไก่, นม, อัลมอนด์',
    leadTimeNote: 'อบใหม่รอบเช้า 08:30 น. และบ่าย 13:30 น.',
    image: '/src/assets/images/cake_yuzu_lemon_tart_1796007072904.jpg',
    supportsInscription: false,
    variants: [
      { id: 'single', label: '1 ชิ้น (ขนาด 3.5 นิ้ว)', price: 175, servings: '1 ท่าน' },
      { id: 'box4', label: 'กล่อง 4 ชิ้น', price: 660, servings: '4 ท่าน' },
      { id: 'whole', label: 'ทาร์ตขนาดใหญ่ 7 นิ้ว', price: 890, servings: '6–8 ท่าน' },
    ],
  },
  {
    id: 'french-butter-croissant',
    name: 'ครัวซองต์เนยสดฝรั่งเศส AOP',
    englishName: 'Artisanal French Butter Croissant',
    category: 'viennoiserie',
    categoryLabel: 'ครัวซองต์ & ขนมปัง',
    tagline: 'แป้งพับ 27 ชั้นกรอบนอกโพรงสวยด้านใน หอมเนย Isigny Sainte-Mère',
    description:
      'หมักแป้งนาน 48 ชั่วโมงด้วยอุณหภูมิควบคุม รีดพับกับเนยแท้เกรด AOP จากแคว้นนอร์มังดีจนได้โพรงรังผึ้งโปร่งเบา ผิวกรอบสีทองอร่ามและหอมเนยตั้งแต่คำแรก',
    ingredients: ['เนยสด Isigny AOP', 'แป้งขนมปังฝรั่งเศส T55', 'ยีสต์ธรรมชาติ', 'เกลือทะเลเกอรองด์'],
    allergens: 'แป้งสาลี, นมและผลิตภัณฑ์จากนม',
    leadTimeNote: 'อบร้อนจากเตาทุกวัน 08:00 น. และ 13:00 น.',
    image: '/src/assets/images/pastry_butter_croissant_1796007072633.jpg',
    highlightTag: 'อบใหม่ 2 รอบ/วัน',
    supportsInscription: false,
    variants: [
      { id: 'single', label: '1 ชิ้น', price: 95, servings: '1 ท่าน' },
      { id: 'box4', label: 'กล่อง 4 ชิ้น (ราคาพิเศษ)', price: 360, servings: '4 ชิ้น' },
      { id: 'box6', label: 'กล่อง 6 ชิ้น (พร้อมคู่มืออุ่นร้อน)', price: 520, servings: '6 ชิ้น' },
    ],
  },
  {
    id: 'matcha-basque-slice',
    name: 'อุจิมัทฉะบาสก์ชีสเค้ก',
    englishName: 'Uji Matcha Basque Cheesecake',
    category: 'tarts-slices',
    categoryLabel: 'ทาร์ต & ชีสเค้ก',
    tagline: 'ชีสเค้กเนื้อนุ่มผสานชาเขียวมัทฉะเกรดพิธีชงชาจากเมืองอุจิ',
    description:
      'คัดสรรผงมัทฉะแท้สายพันธุ์ซามิโดริจากเกียวโตให้กลิ่นหอมอูมามิและสีเขียวมรกตธรรมชาติ ผสมผสานกับครีมชีสเนื้อเนียน อบแบบกึ่งสุกเพื่อสัมผัสครีมมี่',
    ingredients: ['ผงอุจิมัทฉะแท้', 'ครีมชีสฝรั่งเศส', 'วิปปิ้งครีมสด', 'น้ำตาลทรายไม่ฟอกสี'],
    allergens: 'ไข่ไก่, นมและผลิตภัณฑ์จากนม',
    leadTimeNote: 'พร้อมจัดส่งทุกวัน',
    illustration: 'matcha-basque',
    supportsInscription: true,
    variants: [
      { id: 'slice', label: 'แบบชิ้น', price: 195, servings: '1 ท่าน' },
      { id: '1p', label: '1 ปอนด์ (6 นิ้ว)', price: 1050, servings: '4–6 ท่าน' },
    ],
  },
  {
    id: 'salted-shio-pan',
    name: 'ชิโอะปังเนยเค็มเกลือสมุทร',
    englishName: 'Sea Salt Butter Shio Pan',
    category: 'viennoiserie',
    categoryLabel: 'ครัวซองต์ & ขนมปัง',
    tagline: 'ขนมปังเกลือญี่ปุ่นฐานกรอบฉ่ำเนยแท้ โรยเกลือฟลอร์เดอเซล',
    description:
      'ขนมปังเนื้อเหนียวนุ่มสอดไส้เนยเค็มแท้ทั้งก้อนที่ละลายซึมลงสู่ฐานกระทะจนกรอบหอม โรยหน้าด้วยเกลือสมุทรเกรดละเอียดให้รสเค็มมันกลมกล่อม',
    ingredients: ['เนยเค็มฝรั่งเศส', 'แป้งญี่ปุ่นสูตรนุ่ม', 'เกลือ Fleur de Sel', 'น้ำผึ้งดอกลำไย'],
    allergens: 'แป้งสาลี, นมและผลิตภัณฑ์จากนม',
    leadTimeNote: 'อบสดใหม่ทุกวัน วันละ 3 รอบ',
    illustration: 'shio-pan',
    supportsInscription: false,
    variants: [
      { id: 'pair', label: 'ชุด 2 ชิ้น', price: 150, servings: '2 ชิ้น' },
      { id: 'box6', label: 'กล่อง 6 ชิ้น', price: 420, servings: '6 ชิ้น' },
    ],
  },
  {
    id: 'financier-macaron-box',
    name: 'เซตฟินองเซียอัลมอนด์และบราวนี่ฟัดจ์',
    englishName: 'Brown Butter Financier & Fudge Brownie Box',
    category: 'gift-boxes',
    categoryLabel: 'เซตของขวัญ & บราวนี่',
    tagline: 'ขนมชิ้นเล็กอบเนยน้ำตาลไหม้และบราวนี่เนื้อหนึบในกล่องผูกริบบิ้น',
    description:
      'ชุดขนมสำหรับมอบเป็นของขวัญหรือจัดเบรกประชุม ประกอบด้วยฟินองเซียอัลมอนด์กลิ่นเบิร์นบัตเตอร์ ฟัดจ์บราวนี่ช็อกโกแลตเข้มข้น และมาการองรสวานิลลา-ราสป์เบอร์รี',
    ingredients: ['เนยไหม้ Brown Butter', 'ผงอัลมอนด์อบ', 'ดาร์กช็อกโกแลต 70%', 'ถั่วพีแคนอบ'],
    allergens: 'แป้งสาลี, ไข่ไก่, นม, อัลมอนด์, พีแคน',
    leadTimeNote: 'จัดชุดพร้อมการ์ดอวยพรฟรี',
    illustration: 'financier-box',
    supportsInscription: false,
    variants: [
      { id: 'box8', label: 'กล่องของขวัญ 8 ชิ้น', price: 480, servings: '8 ชิ้น' },
      { id: 'box16', label: 'กล่องใหญ่ 16 ชิ้น', price: 920, servings: '16 ชิ้น' },
    ],
  },
  {
    id: 'craft-tea-coldbrew',
    name: 'ชาไทยสกัดเย็นและคราฟต์ลาเต้ขวดแก้ว',
    englishName: 'Artisanal Thai Tea & Cold Brew Bottle',
    category: 'beverages',
    categoryLabel: 'เครื่องดื่มคู่ขนม',
    tagline: 'ชาไทยคัดใบชา 3 สายพันธุ์สกัดเย็น สูตรกลมกล่อมจับคู่เบเกอรี่',
    description:
      'ชงสดใหม่ทุกเช้าในขวดแก้วขนาด 250 มล. ไม่ใส่สีสังเคราะห์และสารกันบูด แช่เย็นพร้อมดื่มคู่กับครัวซองต์หรือเค้กปอนด์',
    ingredients: ['ใบชาอัสสัมและชาซีลอน', 'นมพาสเจอร์ไรส์สด', 'เมล็ดกาแฟแม่จันใต้คั่วกลาง'],
    allergens: 'นม (เฉพาะเมนูชาไทยและลาเต้)',
    leadTimeNote: 'บรรจุขวดแก้วแช่เย็น เก็บได้ 4 วัน',
    illustration: 'thai-tea-coldbrew',
    supportsInscription: false,
    variants: [
      { id: 'thai-tea', label: 'ชาไทยสกัดเย็น (250 มล.)', price: 110, servings: '1 ขวด' },
      { id: 'dirty-latte', label: 'กาแฟลาเต้เย็นสูตรร้าน (250 มล.)', price: 120, servings: '1 ขวด' },
      { id: 'pair-set', label: 'แพ็กคู่ 2 ขวด (ชาไทย + ลาเต้)', price: 215, servings: '2 ขวด' },
    ],
  },
];

export const KITCHEN_METRICS = [
  {
    value: '2 รอบ/วัน',
    label: 'อบสดใหม่ตามรอบ',
    detail: 'รอบเช้า 08:00 น. และรอบบ่าย 13:00 น. ไม่มีขนมค้างคืน',
  },
  {
    value: '100% AOP',
    label: 'เนยแท้และวัตถุดิบคัดสรร',
    detail: 'ไม่ใช้มาการีน ไม่ใส่ไขมันทรานส์ และไม่ใส่สารกันบูด',
  },
  {
    value: '4.9 / 5.0',
    label: 'ความพึงพอใจจากลูกค้า',
    detail: 'จากออเดอร์เค้กวันเกิดและจัดเลี้ยงกว่า 1,200 คำสั่งซื้อในกรุงเทพฯ',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'สั่งสตรอว์เบอร์รีชอร์ตเค้ก 2 ปอนด์พร้อมเขียนหน้าเค้กวันเกิดคุณแม่ เนื้อเค้กนุ่มเบามาก ครีมหวานกำลังดี คุณแม่ทานได้หลายชิ้นโดยไม่เลี่ยน และจัดส่งตรงเวลาเป๊ะครับ',
    author: 'คุณธนากร วงศ์สุวรรณ',
    role: 'ลูกค้าประจำ · สั่งซื้อเค้กวันเกิดย่านทองหล่อ',
  },
  {
    quote:
      'ใช้บริการกล่องฟินองเซียและครัวซองต์จากแก้มเบเกอร์รี่สำหรับจัดเบรกประชุมลูกค้า 20 กล่อง แพ็กเกจเรียบหรู ขนมยังกรอบหอมเนยทุกชิ้น ประทับใจมากค่ะ',
    author: 'คุณณัฐวดี ศิริวัฒน์',
    role: 'ผู้จัดการฝ่ายสื่อสารองค์กร · สั่งจัดเลี้ยงองค์กร',
  },
];

export const SAMPLE_ORDERS: Order[] = [
  {
    orderNumber: 'KM-2600',
    createdAt: '29 พ.ย. 2569 · 10:15 น.',
    status: 'baking',
    items: [
      {
        cartItemId: 'sample-1',
        productId: 'strawberry-shortcake',
        productName: 'สตรอว์เบอร์รีครีมสดชอร์ตเค้ก',
        image: '/src/assets/images/cake_strawberry_shortcake_1796007071687.jpg',
        variantId: '1p',
        variantLabel: '1 ปอนด์ (เส้นผ่านศูนย์กลาง 6 นิ้ว)',
        unitPrice: 890,
        quantity: 1,
        inscription: 'Happy Birthday คุณแม่',
        includeCandles: true,
      },
      {
        cartItemId: 'sample-2',
        productId: 'french-butter-croissant',
        productName: 'ครัวซองต์เนยสดฝรั่งเศส AOP',
        image: '/src/assets/images/pastry_butter_croissant_1796007072633.jpg',
        variantId: 'box4',
        variantLabel: 'กล่อง 4 ชิ้น (ราคาพิเศษ)',
        unitPrice: 360,
        quantity: 1,
      },
    ],
    subtotal: 1250,
    deliveryFee: 0,
    total: 1250,
    deliveryMethod: 'delivery',
    deliverySlot: 'วันนี้ · รอบบ่าย 14:00 – 17:00 น.',
    paymentMethod: 'promptpay',
    customer: {
      name: 'คุณปารมี ธรรมนาม',
      phone: '089-412-8890',
      address: '88/12 ซอยสุขุมวิท 49 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ',
      postalCode: '10110',
    },
  },
];
