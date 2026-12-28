export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Book Appointment', href: '#reservation' },
  { label: 'Location', href: '#location' },
];

export const SERVICE_CATEGORIES = [
  'All',
  'Joint Replacement',
  'Fracture & Trauma',
  'Sports & Ligament',
  'Bone & Pain Care',
];

export const SERVICES_DATA = [
  // Joint Replacement
  {
    name: 'Joint Replacement Surgery',
    category: 'Joint Replacement',
    description: 'Comprehensive primary and revision joint arthroplasty for severe joint degeneration.',
  },
  {
    name: 'Knee Replacement Surgery',
    category: 'Joint Replacement',
    description: 'Total and partial knee replacement focused on natural alignment and faster mobility.',
  },
  {
    name: 'Shoulder Replacement Surgery',
    category: 'Joint Replacement',
    description: 'Anatomic and reverse shoulder arthroplasty for advanced arthritis or complex fractures.',
  },
  {
    name: 'Elbow Replacement',
    category: 'Joint Replacement',
    description: 'Targeted elbow joint reconstruction to restore pain-free daily arm movement.',
  },

  // Fracture & Trauma
  {
    name: 'Broken Collar Bone Surgery',
    category: 'Fracture & Trauma',
    description: 'Precision clavicle fixation for displaced fractures to ensure proper shoulder mechanics.',
  },
  {
    name: 'Broken Shoulder Surgery',
    category: 'Fracture & Trauma',
    description: 'Surgical stabilization of proximal humerus and shoulder girdle fractures.',
  },
  {
    name: 'Broken Wrist Surgery',
    category: 'Fracture & Trauma',
    description: 'Anatomic plate fixation for distal radius and wrist fractures preserving grip strength.',
  },
  {
    name: 'Broken Hand Surgery',
    category: 'Fracture & Trauma',
    description: 'Delicate metacarpal fracture care designed for fine motor recovery.',
  },
  {
    name: 'Broken Finger Surgery',
    category: 'Fracture & Trauma',
    description: 'Careful phalangeal alignment and fixation to prevent stiffness and deformity.',
  },
  {
    name: 'Broken Foot Surgery',
    category: 'Fracture & Trauma',
    description: 'Stabilization of metatarsal, heel, and midfoot injuries for confident weight-bearing.',
  },
  {
    name: 'Old Age Bone Fracture Treatment',
    category: 'Fracture & Trauma',
    description: 'Gentle, mobility-focused care for osteoporotic hip, spine, and limb fractures in seniors.',
  },
  {
    name: 'Hip Injury Treatment',
    category: 'Fracture & Trauma',
    description: 'Prompt surgical and non-surgical management of hip trauma and neck-of-femur fractures.',
  },

  // Sports & Ligament
  {
    name: 'Bankart Repair Treatment',
    category: 'Sports & Ligament',
    description: 'Arthroscopic labral stabilization for recurrent shoulder dislocations and instability.',
  },
  {
    name: 'Ligament Reconstruction Surgery',
    category: 'Sports & Ligament',
    description: 'ACL, PCL, and multi-ligament knee reconstruction to return safely to active life.',
  },
  {
    name: 'Graft Treatment',
    category: 'Sports & Ligament',
    description: 'Bone and soft-tissue grafting procedures for non-union fractures and ligament defects.',
  },
  {
    name: 'Orthopedic Surgery',
    category: 'Sports & Ligament',
    description: 'Evidence-based surgical solutions across complex musculoskeletal and trauma conditions.',
  },

  // Bone & Pain Care
  {
    name: 'Arthritis Treatment',
    category: 'Bone & Pain Care',
    description: 'Structured medical, injection, and lifestyle management for osteoarthritis and joint inflammation.',
  },
  {
    name: 'Osteoporosis Treatment',
    category: 'Bone & Pain Care',
    description: 'Bone mineral density evaluation and targeted therapy to strengthen fragile bones.',
  },
  {
    name: 'Gout Treatment',
    category: 'Bone & Pain Care',
    description: 'Acute flare relief and long-term uric acid control to protect joint cartilage.',
  },
  {
    name: 'Lower Back Pain Treatment',
    category: 'Bone & Pain Care',
    description: 'Conservative spine care for slip disc, sciatica, posture strain, and lumbar degeneration.',
  },
  {
    name: 'Orthomolecular Medicine Facility',
    category: 'Bone & Pain Care',
    description: 'Nutritional and cellular-level bone and joint support alongside clinical orthopedics.',
  },
];

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Detailed Diagnosis & Imaging Review',
    description:
      'Thorough clinical history, physical orthopedic examination, and careful review of X-rays, MRI, or CT scans.',
  },
  {
    step: '02',
    title: 'Conservative-First Personalized Plan',
    description:
      'Surgery is recommended only when truly needed. Most patients begin with targeted medication, bracing, or physiotherapy.',
  },
  {
    step: '03',
    title: 'Precision Surgical & Orthopedic Care',
    description:
      'When surgery is indicated, modern minimally invasive and joint-preserving techniques are performed with hospital-grade safety.',
  },
  {
    step: '04',
    title: 'Structured Recovery & Mobility Rehab',
    description:
      'Guided post-treatment follow-ups and progressive rehabilitation milestones to help you walk and move with confidence.',
  },
];

export const FAQ_CATEGORIES = ['General', 'Conditions', 'Appointments', 'Treatment'];

export const FAQ_DATA = [
  // General
  {
    category: 'General',
    question: 'Who is Dr. Saurabh Agarwal (Agrawal) and where does he practice in Moradabad?',
    answer:
      'Dr. Saurabh Agarwal (also spelled Dr. Saurabh Agrawal) is a qualified Orthopedic Surgeon (MBBS, MS Orthopedics) practicing in Moradabad at Aastha Bone and Joint Clinic and Asian Vivekanand Hospital, Kanth Road (Opposite Government Polytechnic).',
  },
  {
    category: 'General',
    question: 'When should I consult an orthopedic surgeon instead of waiting?',
    answer:
      'You should seek an orthopedic evaluation if you have persistent joint or back pain lasting more than two weeks, swelling or stiffness after an injury, difficulty bearing weight, repeated shoulder or knee instability, or any suspected bone fracture.',
  },
  {
    category: 'General',
    question: 'Do I always need surgery if I visit an orthopedic surgeon?',
    answer:
      'No. A majority of bone, joint, and spine complaints improve with accurate diagnosis, targeted medication, guided physiotherapy, and lifestyle adjustments. Surgery is advised only when conservative care cannot restore function or relieve pain.',
  },

  // Conditions
  {
    category: 'Conditions',
    question: 'What orthopedic conditions does Dr. Saurabh Agarwal treat?',
    answer:
      'He treats knee and hip arthritis, fractures of the collar bone, shoulder, wrist, hand, finger, foot, and hip, sports ligament injuries (ACL, Bankart lesions), osteoporosis, gout, and lower back pain, alongside performing joint replacement surgeries.',
  },
  {
    category: 'Conditions',
    question: 'Does he treat fractures and bone injuries in elderly patients?',
    answer:
      'Yes. Old age bone fracture treatment and osteoporosis management are core focus areas, with special attention to safe stabilization, early mobilization, and preventing future fragility fractures.',
  },
  {
    category: 'Conditions',
    question: 'Can sports ligament injuries like ACL tears or shoulder dislocations be treated?',
    answer:
      'Yes. Dr. Agarwal provides ligament reconstruction surgery, Bankart repair for recurrent shoulder dislocations, and structured rehabilitation plans tailored to your activity level.',
  },

  // Appointments
  {
    category: 'Appointments',
    question: 'How can I book an appointment at Aastha Bone and Joint Clinic or Asian Vivekanand Hospital?',
    answer:
      'You can submit your preferred time directly through the booking form above, send your details via WhatsApp for quick coordination, or call the clinic reception during working hours.',
  },
  {
    category: 'Appointments',
    question: 'What documents or reports should I bring to my consultation?',
    answer:
      'Please bring any previous X-rays, MRI, or CT scan films and reports, a list of your current medications, past discharge summaries or prescriptions, and a brief note on how long your symptoms have lasted.',
  },
  {
    category: 'Appointments',
    question: 'Where is Asian Vivekanand Hospital located in Moradabad?',
    answer:
      'It is located on Kanth Road, Opposite Government Polytechnic, Moradabad – 244001, Uttar Pradesh, with convenient access from across the city and nearby districts.',
  },

  // Treatment
  {
    category: 'Treatment',
    question: 'What is the typical recovery timeline after knee replacement surgery?',
    answer:
      'Most patients begin assisted standing and walking within 24 to 48 hours after knee replacement. With regular physiotherapy, daily indoor mobility typically stabilizes in 3 to 6 weeks, with continued strength gains over 3 months.',
  },
  {
    category: 'Treatment',
    question: 'How long does a bone fracture take to heal after surgery or casting?',
    answer:
      'Simple upper-limb fractures often unite in 4 to 6 weeks, while weight-bearing lower-limb or hip fractures typically require 6 to 12 weeks depending on age, bone quality, and fracture complexity.',
  },
  {
    category: 'Treatment',
    question: 'Is physiotherapy included in the recovery plan?',
    answer:
      'Yes. Every surgical and non-surgical plan includes clear milestone-based physiotherapy and home exercise guidance so you regain strength, flexibility, and joint stability safely.',
  },
];
