export const SITE_INFO = {
  regNo: 'F 3344 (PBN)',
  phone: '9075603718',
  secondaryPhone: '9420576080',
  whatsappUrl: 'https://wa.me/919075603718',
  email: 'shreesadguruomkarnathvvp@gmail.com',
  annadanFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSd3t8Qbq7KIqW5PczH1KJxuAFd-z2kkC6M6ZXRKf1L4gy8KQQ/viewform?usp=header',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shri+Sadguru+Omkarnath+Ved+Vidyalaya+Vedant+Nagar+Karegaon+Parbhani+Maharashtra+431401',
  bank: {
    holder: 'Shri Omkareshwar Pratisthan',
    accountNumber: '078110110001408',
    ifsc: 'BKID0000781',
    branch: 'BOI Karegaon Branch, Solapur, Maharashtra – 431401',
  },
} as const;

export const NAV_SECTION_IDS = [
  'home',
  'about',
  'activities',
  'annadan',
  'gallery',
  'contact',
] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export const LEADERSHIP_PHOTOS = [
  '/images/org/founder-padmakar-joshi.jpg',
  '/images/org/acharya-narhari-joshi.jpg',
] as const;

export const FACULTY_PROFILES = [
  { id: 'narhari-joshi', photo: '/images/org/acharya-narhari-joshi.jpg', initials: 'NJ' },
  { id: 'sumit-joshi', photo: '/images/org/teacher-sumit-joshi.jpg', initials: 'SJ' },
  { id: 'vedant-joshi', photo: '/images/org/teacher-vedant-joshi.jpg', initials: 'VJ' },
  { id: 'yash-thigale', photo: null, initials: 'YT' },
  { id: 'aditi-joshi', photo: null, initials: 'AJ' },
  { id: 'gajanan-kale', photo: null, initials: 'GK' },
] as const;

export const ACTIVITY_MEDIA = [
  { id: 'vedadhyayan', category: 'vedic', image: '/images/org/vedadhyayan-class.jpg' },
  { id: 'sanskrit-karmakanda', category: 'vedic', image: '/images/org/sanskrit-class.jpg' },
  { id: 'yoga-sandhya', category: 'vedic', image: '/images/org/yoga-practice.jpg' },
  { id: 'gaushala', category: 'gaushala', image: '/images/org/goseva.jpg' },
  { id: 'yajna-katha-trees', category: 'festivals', image: '/images/org/yajna.jpg' },
  { id: 'annual-festivals', category: 'festivals', image: '/images/org/guru-purnima-1.jpg' },
] as const;

export const GALLERY_MEDIA = [
  { id: 'hero-group', src: '/images/org/hero-group.jpg', category: 'campus' },
  { id: 'building', src: '/images/org/building.jpg', category: 'campus' },
  { id: 'campus-view', src: '/images/org/campus-view.jpg', category: 'campus' },
  { id: 'study-hall-session', src: '/images/org/study-hall-session.jpg', category: 'classes' },
  { id: 'vedadhyayan-class', src: '/images/org/vedadhyayan-class.jpg', category: 'classes' },
  { id: 'gurukul-study', src: '/images/org/gurukul-study.jpg', category: 'classes' },
  { id: 'sanskrit-class', src: '/images/org/sanskrit-class.jpg', category: 'classes' },
  { id: 'sandhyavandan', src: '/images/org/sandhyavandan.jpg', category: 'classes' },
  { id: 'yoga-practice', src: '/images/org/yoga-practice.jpg', category: 'classes' },
  { id: 'yoga-exercise', src: '/images/org/yoga-exercise.jpg', category: 'classes' },
  { id: 'hostel-chhatravas', src: '/images/org/hostel-chhatravas.jpg', category: 'campus' },
  { id: 'bhojanalaya-annadan', src: '/images/org/bhojanalaya-annadan.jpg', category: 'campus' },
  { id: 'library-granthalaya', src: '/images/org/library-granthalaya.jpg', category: 'campus' },
  { id: 'study-room', src: '/images/org/study-room.jpg', category: 'campus' },
  { id: 'playground-campus', src: '/images/org/playground-campus.jpg', category: 'campus' },
  { id: 'goseva', src: '/images/org/goseva.jpg', category: 'gaushala' },
  { id: 'gopujan', src: '/images/org/gopujan.jpg', category: 'gaushala' },
  { id: 'yajna', src: '/images/org/yajna.jpg', category: 'festivals' },
  { id: 'bhagavat-katha', src: '/images/org/bhagavat-katha.jpg', category: 'festivals' },
  { id: 'tree-plantation', src: '/images/org/tree-plantation.jpg', category: 'festivals' },
  { id: 'guru-purnima-1', src: '/images/org/guru-purnima-1.jpg', category: 'festivals' },
  { id: 'guru-purnima-2', src: '/images/org/guru-purnima-2.jpg', category: 'festivals' },
] as const;

export type GalleryPhotoId = (typeof GALLERY_MEDIA)[number]['id'];
export type ActivityCardId = (typeof ACTIVITY_MEDIA)[number]['id'];

export const BOARD_PHONES = [
  [{ display: '98220 44995', tel: '+919822044995' }],
  [{ display: '9689615858', tel: '+919689615858' }],
  [
    { display: '9075603718', tel: '+919075603718' },
    { display: '9420576080', tel: '+919420576080' },
  ],
] as const;
