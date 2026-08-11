import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Baby,
  Bone,
  Brain,
  Crown,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  Wrench,
  Zap,
} from 'lucide-react';

export type Service = {
  name: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    name: 'Root Canal Treatment',
    description:
      'Painless, single-sitting root canal therapy that saves your natural tooth and relieves deep-decay pain.',
    image:
      'https://images.pexels.com/photos/6682780/pexels-photo-6682780.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Syringe,
  },
  {
    name: 'Teeth Whitening',
    description:
      'Safe, professional whitening that brightens your smile by several shades in a single visit.',
    image:
      'https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Sparkles,
  },
  {
    name: 'Braces & Aligners',
    description:
      'Traditional braces and clear aligners to straighten teeth and correct bite with precision.',
    image:
      'https://images.pexels.com/photos/3762404/pexels-photo-3762404.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Bone,
  },
  {
    name: 'Dental Implants',
    description:
      'Permanent, natural-looking tooth replacements that restore full chewing function and confidence.',
    image:
      'https://images.pexels.com/photos/6682918/pexels-photo-6682918.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Wrench,
  },
  {
    name: 'Cavity Filling',
    description:
      'Tooth-coloured composite fillings that seal decay and blend seamlessly with your natural smile.',
    image:
      'https://images.pexels.com/photos/6682756/pexels-photo-6682756.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: ShieldCheck,
  },
  {
    name: 'Tooth Extraction',
    description:
      'Gentle, surgical and simple extractions — including wisdom teeth — with minimal discomfort.',
    image:
      'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Activity,
  },
  {
    name: 'Kids Dentistry',
    description:
      'Friendly, fear-free dental care for children in a warm, playful and reassuring environment.',
    image:
      'https://images.pexels.com/photos/3762404/pexels-photo-3762404.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Baby,
  },
  {
    name: 'Cosmetic Dentistry',
    description:
      'Veneers, smile design and aesthetic corrections crafted for a flawless, natural-looking smile.',
    image:
      'https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=900',
    icon: Crown,
  },
];

export type ServiceCategory = {
  id: string;
  label: string;
  icon: LucideIcon;
  items: { name: string; desc: string }[];
};

export const serviceMenu: ServiceCategory[] = [
  {
    id: 'general',
    label: 'General Dentistry',
    icon: Stethoscope,
    items: [
      { name: 'Routine Checkups', desc: 'Comprehensive oral examinations to catch problems early.' },
      { name: 'Professional Cleaning', desc: 'Scaling and polishing to remove plaque and tartar buildup.' },
      { name: 'Cavity Fillings', desc: 'Tooth-coloured composite restorations for decayed teeth.' },
      { name: 'Gum Care', desc: 'Treatment for bleeding gums and early-stage gum disease.' },
    ],
  },
  {
    id: 'cosmetic',
    label: 'Cosmetic Dentistry',
    icon: Sparkles,
    items: [
      { name: 'Teeth Whitening', desc: 'In-clinic whitening for a brighter, radiant smile.' },
      { name: 'Veneers', desc: 'Ultra-thin porcelain shells to perfect tooth shape and shade.' },
      { name: 'Smile Design', desc: 'Customised digital smile makeovers tailored to your face.' },
      { name: 'Tooth Jewellery', desc: 'Safe, removable tooth gems for a sparkle on special occasions.' },
    ],
  },
  {
    id: 'ortho',
    label: 'Orthodontics',
    icon: Bone,
    items: [
      { name: 'Metal Braces', desc: 'Reliable, precise alignment for all ages and cases.' },
      { name: 'Clear Aligners', desc: 'Invisible, removable aligners for discreet straightening.' },
      { name: 'Retainers', desc: 'Post-treatment retainers to keep your smile perfectly aligned.' },
      { name: 'Bite Correction', desc: 'Treatment for overbite, underbite and crossbite issues.' },
    ],
  },
  {
    id: 'surgical',
    label: 'Surgical',
    icon: Syringe,
    items: [
      { name: 'Tooth Extractions', desc: 'Simple and surgical extractions, including wisdom teeth.' },
      { name: 'Dental Implants', desc: 'Permanent titanium implants to replace missing teeth.' },
      { name: 'Bone Grafting', desc: 'Restoring jawbone density for implant support.' },
      { name: 'Wisdom Tooth Surgery', desc: 'Safe removal of impacted or painful wisdom teeth.' },
    ],
  },
  {
    id: 'pediatric',
    label: 'Pediatric Dentistry',
    icon: Baby,
    items: [
      { name: 'Child Checkups', desc: 'Gentle, friendly exams to keep little smiles healthy.' },
      { name: 'Fluoride Treatment', desc: 'Strengthens enamel and prevents cavities in children.' },
      { name: 'Sealants', desc: 'Protective coatings on molars to block decay.' },
      { name: 'Habit Counselling', desc: 'Guidance on thumb-sucking and oral habits.' },
    ],
  },
  {
    id: 'emergency',
    label: 'Emergency Dental Care',
    icon: Zap,
    items: [
      { name: 'Severe Toothache', desc: 'Same-day relief for acute dental pain.' },
      { name: 'Broken Tooth', desc: 'Urgent repair and restoration of fractured teeth.' },
      { name: 'Knocked-Out Tooth', desc: 'Emergency re-implantation when handled quickly.' },
      { name: 'Dental Trauma', desc: 'Care for injuries to teeth, gums and lips.' },
    ],
  },
];

export type WhyCard = { title: string; description: string; icon: LucideIcon };

export const whyCards: WhyCard[] = [
  {
    title: 'Painless Treatment',
    description:
      'Advanced anaesthesia and gentle techniques make every procedure comfortable and anxiety-free.',
    icon: HeartPulse,
  },
  {
    title: 'Advanced Technology',
    description:
      'Digital X-rays, laser dentistry and 3D smile design for precise, efficient and modern care.',
    icon: Microscope,
  },
  {
    title: 'Experienced Dentists',
    description:
      'A team of qualified BDS & MDS specialists with over a decade of trusted clinical expertise.',
    icon: Brain,
  },
  {
    title: 'Hygienic & Sterile Environment',
    description:
      'Hospital-grade sterilisation protocols and single-use disposables for your complete safety.',
    icon: ShieldCheck,
  },
  {
    title: 'Affordable Packages',
    description:
      'Transparent pricing and family dental plans that make premium care genuinely accessible.',
    icon: Sparkles,
  },
  {
    title: 'Emergency Care Available',
    description:
      'Same-day emergency appointments, including Sundays, because toothache never waits.',
    icon: Zap,
  },
];

export type Doctor = {
  name: string;
  qualifications: string;
  specialization: string;
  experience: string;
  awards: string[];
  image: string;
};

export const doctors: Doctor[] = [
  {
    name: 'Dr. Anjali Sharma',
    qualifications: 'BDS, MDS (Prosthodontics)',
    specialization: 'Cosmetic & Implant Dentistry',
    experience: '14+ years',
    awards: ['Best Cosmetic Dentist Award, Rajasthan 2023', 'Fellowship in Implantology, ICOI'],
    image:
      'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Dr. Rohit Verma',
    qualifications: 'BDS, MDS (Oral Surgery)',
    specialization: 'Oral & Maxillofacial Surgery',
    experience: '12+ years',
    awards: ['Excellence in Oral Surgery, 2022', 'Member, Association of Oral Surgeons (India)'],
    image:
      'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Dr. Priya Mehta',
    qualifications: 'BDS, MDS (Orthodontics)',
    specialization: 'Braces & Clear Aligners',
    experience: '10+ years',
    awards: ['Certified Invisalign Provider', 'Young Achiever Award, IDA Rajasthan'],
    image:
      'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export type GalleryImage = { src: string; alt: string; tall?: boolean };

export const galleryImages: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/6682918/pexels-photo-6682918.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Modern dental treatment room with advanced equipment',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/6682780/pexels-photo-6682780.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Dentist performing a root canal procedure',
  },
  {
    src: 'https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Patient showing a bright white smile after whitening',
  },
  {
    src: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Dental chair and sterilised instruments in clinic',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Female dentist smiling in the clinic',
  },
  {
    src: 'https://images.pexels.com/photos/6682756/pexels-photo-6682756.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Close-up of cavity filling with composite material',
  },
  {
    src: 'https://images.pexels.com/photos/3845639/pexels-photo-3845639.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Happy patient after smile transformation',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/3762404/pexels-photo-3762404.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Child receiving gentle dental care',
  },
  {
    src: 'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Male dentist consulting with a patient',
  },
];

export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Kavita Jain',
    location: 'Sawai Madhopur',
    rating: 5,
    initials: 'KJ',
    text: 'I was terrified of root canal treatment, but Dr. Anjali made it completely painless. The clinic is spotless and the staff are so reassuring. I genuinely did not feel a thing!',
  },
  {
    name: 'Mukesh Saini',
    location: 'Ranthambore',
    rating: 5,
    initials: 'MS',
    text: 'Got my dental implants done here after years of avoiding dentists. The whole process was smooth, transparent and far more affordable than I expected. Highly recommend.',
  },
  {
    name: 'Sneha Rathore',
    location: 'Sawai Madhopur',
    rating: 5,
    initials: 'SR',
    text: 'My kids actually look forward to their dental visits now. Dr. Priya is so patient and kind with children. The clinic feels more like a spa than a dental office.',
  },
  {
    name: 'Hemant Gupta',
    location: 'Tonk',
    rating: 5,
    initials: 'HG',
    text: 'Had a dental emergency on a Sunday and they saw me within the hour. Professional, calm and genuinely caring. This is how every clinic should be run.',
  },
  {
    name: 'Pooja Choudhary',
    location: 'Sawai Madhopur',
    rating: 5,
    initials: 'PC',
    text: 'My smile design completely changed my confidence. The before and after is unbelievable. The team explained every step and made me feel comfortable throughout.',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Karauli',
    rating: 5,
    initials: 'RK',
    text: 'Best dental clinic in the region. Modern equipment, honest advice and no unnecessary treatments. They fixed what two other dentists had got wrong.',
  },
];

export type Stat = { value: number; suffix: string; label: string; decimals?: number };

export const stats: Stat[] = [
  { value: 10, suffix: '+', label: 'Years of Trusted Care' },
  { value: 15000, suffix: '+', label: 'Happy Patients' },
  { value: 50, suffix: '+', label: 'Smile Transformations Monthly' },
  { value: 4.9, suffix: '★', label: 'Average Rating', decimals: 1 },
  { value: 100, suffix: '%', label: 'Painless Treatment Focus' },
];

export type Offer = { title: string; description: string; tag: string };

export const offers: Offer[] = [
  {
    title: 'Free First Consultation',
    description: 'Your first visit and oral examination is completely free. Get an honest assessment with zero pressure.',
    tag: 'For New Patients',
  },
  {
    title: 'Teeth Whitening Package',
    description: 'Save up to 25% on our professional in-clinic whitening sessions this season. Brighten your smile in one visit.',
    tag: 'Limited Time',
  },
  {
    title: 'Family Dental Care Plans',
    description: 'Comprehensive annual cover for the whole family — checkups, cleaning and fillings included at one flat price.',
    tag: 'Best Value',
  },
  {
    title: 'Senior Citizen Discounts',
    description: 'Special 15% discount on all treatments for senior citizens. Because caring for our elders is part of who we are.',
    tag: 'Always On',
  },
];

export type Tech = { title: string; description: string; icon: LucideIcon };

export const technologies: Tech[] = [
  {
    title: 'Digital X-Rays',
    description: 'Low-radiation digital imaging for instant, crystal-clear diagnostics with up to 80% less exposure.',
    icon: Microscope,
  },
  {
    title: 'Laser Dentistry',
    description: 'Painless, bloodless soft-tissue procedures with faster healing and zero stitches in most cases.',
    icon: Zap,
  },
  {
    title: '3D Smile Design',
    description: 'Preview your new smile digitally before treatment begins — see the result before you commit.',
    icon: Sparkles,
  },
  {
    title: 'Pain-Free Anaesthesia',
    description: 'Computer-controlled delivery and topical numbing for injections you barely feel at all.',
    icon: HeartPulse,
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'Is dental treatment really painless at your clinic?',
    a: 'Yes. We use advanced, computer-controlled anaesthesia and gentle techniques that make procedures remarkably comfortable. Most patients are surprised at how little they feel. For anxious patients, we also offer sedation options after a consultation.',
  },
  {
    q: 'Do you accept walk-in patients or do I need an appointment?',
    a: 'We strongly recommend booking an appointment to minimise your waiting time, but we do accept walk-ins during clinic hours. For emergencies, call us on +91 8955377472 and we will prioritise your case, including on Sundays.',
  },
  {
    q: 'How long does a root canal treatment take?',
    a: 'Most root canals are completed in a single sitting of 45–90 minutes, depending on the tooth and severity. Complex cases may require a second visit. Your dentist will give you a clear timeline after your first examination.',
  },
  {
    q: 'Do you offer insurance or cashless treatment?',
    a: 'We accept all major dental insurance providers and assist with claim paperwork. Cashless treatment is available with select partners — please share your insurance details when booking so we can confirm coverage.',
  },
  {
    q: 'How do I care for my teeth after a procedure?',
    a: 'Every patient receives a personalised aftercare plan. In general, avoid hard or hot foods for a few hours, maintain gentle brushing, and use any prescribed rinse or medication as directed. We are always a call away if you have concerns during recovery.',
  },
  {
    q: 'What is your emergency dental policy?',
    a: 'Dental emergencies are seen the same day, including Sundays by appointment. If you have severe pain, swelling, a broken tooth or a knocked-out tooth, call us immediately on +91 8955377472. Quick action can often save a tooth.',
  },
  {
    q: 'Are dental implants suitable for everyone?',
    a: 'Most adults with healthy gums and adequate jawbone are good candidates for implants. During your consultation, we assess bone density, gum health and medical history to confirm suitability and plan the treatment.',
  },
  {
    q: 'How often should I visit the dentist?',
    a: 'We recommend a checkup and professional cleaning every six months for most people. Patients with gum disease, implants or ongoing treatment may need more frequent visits — your dentist will advise a schedule tailored to you.',
  },
];

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Service Menu', href: '#service-menu' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];
