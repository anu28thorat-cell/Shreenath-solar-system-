import heroSolarHouse from '../assets/images/hero_indian_solar_house_1798220041824.jpg';
import residentialSolar from '../assets/images/solar_residential_rooftop_1798220040507.jpg';
import commercialSolar from '../assets/images/solar_commercial_rooftop_1798220041444.jpg';
import industrialSolar from '../assets/images/solar_industrial_plant_1798220041301.jpg';
import netMeteringTech from '../assets/images/solar_net_metering_tech_1798220041926.jpg';
import greenEnergyEarth from '../assets/images/green_energy_earth_1798220042254.jpg';

export const BRAND = {
  name: 'SHRINATH SOLAR',
  tagline: 'BRIGHT ENERGY... BETTER TOMORROW...',
  marathiTagline: 'सूर्याची ऊर्जा, आपल्या घरासाठी...',
  aboutTagline: 'तुमची सोबत... सूर्य ऊर्जेच्या उज्ज्वल भविष्याकडे!',
  founder: 'Amit Pawar',
  founderDesignation: 'Founder - Shrinath Solar',
  phoneDisplay: '9075236975',
  phoneHref: 'tel:+919075236975',
  whatsappBase: 'https://wa.me/919075236975',
  locationShort: 'Karad, Satara',
  locationFull: 'Karad, Satara, Maharashtra, India',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Karad%2C+Satara%2C+Maharashtra%2C+India',
  logoSrc: '/assets/brand/shrinath-logo-clean.png',
  founderPhotoSrc: '/assets/brand/amit-pawar-founder.jpg',
  heroImage: heroSolarHouse,
  earthImage: greenEnergyEarth,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Subsidy', href: '#subsidy' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export type ServiceItem = {
  id: string;
  number: string;
  titleMr: string;
  subtitleEn: string;
  descriptionMr: string;
  image?: string;
  whatsappMessage: string;
  iconKey: 'home' | 'building' | 'factory' | 'gauge' | 'compass' | 'wrench';
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    number: '01',
    titleMr: 'घरगुती सोलर सिस्टीम',
    subtitleEn: 'Residential Solar System',
    descriptionMr: 'घरे व बंगल्यांसाठी विश्वासार्ह रूफटॉप सोलर सिस्टीम. वीज बिलात बचत व PM सूर्य घर योजनेच्या प्रक्रियेस संपूर्ण मार्गदर्शन.',
    image: residentialSolar,
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला घरगुती सोलर सिस्टीमबद्दल माहिती आणि कोटेशन हवे आहे.',
    iconKey: 'home',
  },
  {
    id: 'commercial',
    number: '02',
    titleMr: 'व्यावसायिक सोलर प्रोजेक्ट',
    subtitleEn: 'Commercial Solar Project',
    descriptionMr: 'दुकाने, ऑफिसेस, हॉटेल्स, शाळा आणि रुग्णालयांसाठी उच्च कार्यक्षमतेचे व्यावसायिक सोलर प्रकल्प.',
    image: commercialSolar,
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला व्यावसायिक सोलर प्रोजेक्टबद्दल माहिती हवी आहे.',
    iconKey: 'building',
  },
  {
    id: 'industrial',
    number: '03',
    titleMr: 'औद्योगिक सोलर प्रकल्प',
    subtitleEn: 'Industrial Solar Plant',
    descriptionMr: 'कारखाने, गोदामे आणि औद्योगिक शेडसाठी टिकाऊ व मोठ्या क्षमतेचे रूफटॉप सोलर इंस्टॉलेशन.',
    image: industrialSolar,
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला औद्योगिक सोलर प्रकल्पाबद्दल तांत्रिक माहिती व कोटेशन हवे आहे.',
    iconKey: 'factory',
  },
  {
    id: 'net-metering',
    number: '04',
    titleMr: 'नेट मीटरिंग सुविधा',
    subtitleEn: 'Net Metering Facility',
    descriptionMr: 'अतिरिक्त तयार होणारी सौर वीज ग्रीडमध्ये पाठवण्यासाठी नेट मीटरिंग अर्ज, समन्वय आणि जोडणीची संपूर्ण मदत.',
    image: netMeteringTech,
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला नेट मीटरिंग सुविधेबद्दल माहिती हवी आहे.',
    iconKey: 'gauge',
  },
  {
    id: 'guidance',
    number: '05',
    titleMr: 'संपूर्ण तांत्रिक मार्गदर्शन',
    subtitleEn: 'Complete Technical Guidance',
    descriptionMr: 'तुमच्या मासिक वीज वापरानुसार व छताच्या जागेनुसार अचूक सिस्टीम क्षमता, डिझाईन आणि गुंतवणूक सल्ला.',
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला सोलर सिस्टीम निवडण्यासाठी तांत्रिक मार्गदर्शन हवे आहे.',
    iconKey: 'compass',
  },
  {
    id: 'maintenance',
    number: '06',
    titleMr: 'इंस्टॉलेशन ते मेंटेनन्स सर्व सेवा',
    subtitleEn: 'Installation to Maintenance',
    descriptionMr: 'साइट निरीक्षण, सुरक्षित इंस्टॉलेशन, वायरिंग, तपासणी आणि इंस्टॉलेशननंतरच्या देखभाल सपोर्टची एकाच ठिकाणी सेवा.',
    whatsappMessage: 'नमस्कार श्रीनाथ सोलर, मला सोलर इंस्टॉलेशन व मेंटेनन्स सेवेबद्दल माहिती हवी आहे.',
    iconKey: 'wrench',
  },
];

export const BENEFITS = [
  {
    titleMr: 'वीज बिलात मोठी बचत',
    detailEn: 'Significant reduction in monthly electricity bills',
  },
  {
    titleMr: 'वीज दरवाढीपासून कायमची सुटका',
    detailEn: 'Long-term protection from rising grid electricity tariffs',
  },
  {
    titleMr: 'पर्यावरणासाठी स्वच्छ ऊर्जा',
    detailEn: 'Clean, silent, renewable power generated from sunlight',
  },
  {
    titleMr: '25+ वर्ष टिकणारी गुंतवणूक',
    detailEn: 'Durable long-term energy asset for your property',
  },
  {
    titleMr: 'घर, दुकान, शेतासाठी उत्तम सुरक्षितता',
    detailEn: 'Dependable energy security for homes, shops, and farms',
  },
] as const;

export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'industrial';

export type ProjectItem = {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabelMr: string;
  titleMr: string;
  descriptionMr: string;
  image: string;
  alt: string;
  noteMr: string;
};

export const PROJECT_CATEGORIES: { id: ProjectCategory; labelMr: string; labelEn: string }[] = [
  { id: 'all', labelMr: 'सर्व प्रकल्प', labelEn: 'All' },
  { id: 'residential', labelMr: 'घरगुती प्रकल्प', labelEn: 'Residential' },
  { id: 'commercial', labelMr: 'व्यावसायिक प्रकल्प', labelEn: 'Commercial' },
  { id: 'industrial', labelMr: 'औद्योगिक प्रकल्प', labelEn: 'Industrial' },
];

export const GALLERY_ITEMS: ProjectItem[] = [
  {
    id: 'res-1',
    category: 'residential',
    categoryLabelMr: 'घरगुती प्रकल्प',
    titleMr: 'घरगुती रूफटॉप सोलर सिस्टीम',
    descriptionMr: 'आधुनिक भारतीय घराच्या छतावरील सोलर पॅनेल रचना — सुरक्षित फ्रेमिंग आणि जास्तीत जास्त सूर्यप्रकाशाचा वापर.',
    image: residentialSolar,
    alt: 'Residential rooftop solar panels on a modern Indian home',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
  {
    id: 'res-2',
    category: 'residential',
    categoryLabelMr: 'घरगुती प्रकल्प',
    titleMr: 'इन्व्हर्टर आणि नेट मीटरिंग जोडणी',
    descriptionMr: 'स्वच्छ वायरिंग, ग्रीड-टाय इन्व्हर्टर आणि डिजिटल नेट मीटरची सुरक्षित स्थापना.',
    image: netMeteringTech,
    alt: 'Solar grid-tie inverter and digital net meter setup',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
  {
    id: 'com-1',
    category: 'commercial',
    categoryLabelMr: 'व्यावसायिक प्रकल्प',
    titleMr: 'व्यावसायिक इमारत सोलर अ‍ॅरे',
    descriptionMr: 'दुकाने, ऑफिसेस आणि व्यावसायिक इमारतींच्या सपाट छतावरील मोठ्या क्षमतेची सोलर पॅनेल रचना.',
    image: commercialSolar,
    alt: 'Commercial building flat rooftop solar array installation',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
  {
    id: 'ind-1',
    category: 'industrial',
    categoryLabelMr: 'औद्योगिक प्रकल्प',
    titleMr: 'औद्योगिक शेड व कारखाना सोलर प्रकल्प',
    descriptionMr: 'औद्योगिक मेटल-शीट शेडवरील सुरक्षित माउंटिंग आणि तांत्रिक निरीक्षणासह सोलर प्लांट.',
    image: industrialSolar,
    alt: 'Industrial factory rooftop solar plant with technician inspection',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
  {
    id: 'res-3',
    category: 'residential',
    categoryLabelMr: 'घरगुती प्रकल्प',
    titleMr: 'संपूर्ण बंगला रूफटॉप सोलर',
    descriptionMr: 'घराच्या आर्किटेक्चरला शोभणारे आणि उन्हापासून अतिरिक्त संरक्षण देणारे सोलर पॅनेल.',
    image: heroSolarHouse,
    alt: 'Modern Indian bungalow equipped with rooftop solar panels',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
  {
    id: 'ind-2',
    category: 'industrial',
    categoryLabelMr: 'औद्योगिक प्रकल्प',
    titleMr: 'स्वच्छ ऊर्जा आणि हरित विकास',
    descriptionMr: 'निसर्गाशी सुसंगत, प्रदूषणमुक्त आणि दीर्घकाळ चालणारे सौर ऊर्जा प्रकल्प.',
    image: greenEnergyEarth,
    alt: 'Solar panels alongside lush green rolling landscape',
    noteMr: 'संदर्भ छायाचित्र · प्रत्यक्ष कंपनी प्रकल्पाचे फोटो जोडण्यासाठी सज्ज',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    titleMr: 'Site Visit – निरीक्षण',
    descriptionMr: 'तुमच्या छताची जागा, दिशा, सावली आणि वीज वापराची प्रत्यक्ष पाहणी.',
    iconKey: 'search' as const,
  },
  {
    step: '02',
    titleMr: 'योग्य सिस्टीम डिझाईन व कोटेशन',
    descriptionMr: 'गरजेनुसार योग्य सोलर क्षमता, स्पष्ट डिझाईन आणि पारदर्शक कोटेशन.',
    iconKey: 'calculator' as const,
  },
  {
    step: '03',
    titleMr: 'सबसिडी फॉर्म भरण्यास मदत',
    descriptionMr: 'PM सूर्य घर योजनेतील कागदपत्रे आणि ऑनलाइन अर्ज प्रक्रियेत मार्गदर्शन.',
    iconKey: 'fileCheck' as const,
  },
  {
    step: '04',
    titleMr: 'प्रोफेशनल इंस्टॉलेशन',
    descriptionMr: 'सुरक्षित माउंटिंग स्ट्रक्चर, दर्जेदार वायरिंग आणि अचूक कमिशनिंग.',
    iconKey: 'wrench' as const,
  },
  {
    step: '05',
    titleMr: 'नेट मीटरिंग आणि सपोर्ट',
    descriptionMr: 'नेट मीटरिंग जोडणीसाठी समन्वय आणि पुढील तांत्रिक सपोर्ट.',
    iconKey: 'zap' as const,
  },
];

export const TRUST_PILLARS = [
  {
    titleMr: 'प्रोफेशनल इंस्टॉलेशन',
    subtitleEn: 'Professional Installation',
    descriptionMr: 'योग्य स्ट्रक्चर, सुरक्षित केबलिंग आणि नियमांनुसार काटेकोर स्थापना प्रक्रिया.',
  },
  {
    titleMr: 'गुणवत्तापूर्ण सेवा',
    subtitleEn: 'Quality Service',
    descriptionMr: 'साइट व्हिजिटपासून इंस्टॉलेशननंतरच्या देखभाल सपोर्टपर्यंत विश्वासार्ह सेवा.',
  },
  {
    titleMr: 'संपूर्ण तांत्रिक मार्गदर्शन',
    subtitleEn: 'Technical Guidance',
    descriptionMr: 'प्रत्येक ग्राहकाच्या गरजेनुसार प्रामाणिक सल्ला आणि योग्य सिस्टीम निवडण्यात मदत.',
  },
] as const;
