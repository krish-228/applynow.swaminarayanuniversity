import heroBanner1 from '../assets/hero-banner-1.jpg';
import heroBanner2 from '../assets/hero-banner-2.jpg';
import heroBanner3 from '../assets/hero-banner-3.jpg';
import trainingPlacementImg from '../assets/training-placement.jpg';
import transportFleetImg from '../assets/transport-fleet.jpg';
import digitalClassroomImg from '../assets/digital-classroom.jpg';
import hostelRoomImg from '../assets/hostel-room.jpg';

export const heroSlides = [
  {
    id: 1,
    img: heroBanner3,
    alt: "Sapno se Success Tak — Tradition Rooted. Future Ready. Swaminarayan University"
  },
  {
    id: 2,
    img: heroBanner1,
    alt: "Explore Programs — Where Technology Meets Innovation at Swaminarayan University"
  },
  {
    id: 3,
    img: heroBanner2,
    alt: "Your White Coat Awaits — Medical and healthcare education at Swaminarayan University"
  }
];

export const accreditationLogos = [
  { id: 1, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/1.png", alt: "Accreditation body 1" },
  { id: 2, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/2.png", alt: "Accreditation body 2" },
  { id: 3, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/3.png", alt: "Accreditation body 3" },
  { id: 4, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/4.png", alt: "Accreditation body 4" },
  { id: 5, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/5.png", alt: "Accreditation body 5" },
  { id: 6, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/6.png", alt: "Accreditation body 6" },
  { id: 7, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/7.png", alt: "Accreditation body 7" },
  { id: 8, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/8.png", alt: "Accreditation body 8" },
  { id: 9, src: "https://www.swaminarayanuniversity.ac.in/applynow/assets/image/acred/9.png", alt: "Accreditation body 9" }
];

export const statistics = [
  { id: 'acres', icon: 'fas fa-tree', target: 60, suffix: '+', label: 'Acres Campus' },
  { id: 'experience', icon: 'fas fa-graduation-cap', target: 35, suffix: '', label: 'Years Experience' },
  { id: 'companies', icon: 'fas fa-building', target: 300, suffix: '+', label: 'Companies' },
  { id: 'package', icon: 'fas fa-briefcase', target: 24, suffix: ' LPA', label: 'Highest Package' },
  { id: 'students', icon: 'fas fa-users', target: 15000, suffix: '+', label: 'Students' },
  { id: 'accreditations', icon: 'fas fa-award', target: 18, suffix: '+', label: 'Accreditations' }
];

export const facultyCategories = [
  { id: 'all', label: 'All Faculties', icon: 'fas fa-border-all' },
  { id: 'technology', label: 'Technology & Engineering', icon: 'fas fa-microchip' },
  { id: 'medical', label: 'Medical & Healthcare', icon: 'fas fa-stethoscope' },
  { id: 'commerce', label: 'Commerce & Management', icon: 'fas fa-chart-pie' },
  { id: 'science', label: 'Science & Forensics', icon: 'fas fa-flask' },
  { id: 'arts', label: 'Design, Arts & Law', icon: 'fas fa-landmark' }
];

export const faculties = {
  advancedTech: {
    id: 'advancedTech',
    title: 'Advanced Technology & Research',
    fullName: 'Faculty of Advanced Technology & Research',
    category: 'technology',
    crestIcon: 'fas fa-brain',
    badge: 'AI & Quantum Labs',
    tag: 'B.Tech · Next-Gen Computing',
    duration: '4 Years',
    shortDesc: 'Future-ready computing degrees covering AI, cybersecurity, generative AI, data science, and quantum computing.',
    desc: 'The Faculty of Advanced Technology & Research delivers cutting-edge computing education across AI, cloud engineering, and emerging technologies. Students master enterprise-grade tools, neural architectures, cloud infrastructure, and quantum algorithms through hands-on industry capstones.',
    pills: ['AI & ML', 'Cyber Security', 'Generative AI & Prompt Eng.', 'Data Science', 'Quantum Computing'],
    degrees: [
      {
        level: 'Bachelor of Technology (B.Tech)',
        duration: '4 Years',
        streams: [
          'Artificial Intelligence & Machine Learning (AI & ML)',
          'Cyber Security',
          'Generative AI & Prompt Engineering',
          'Data Science',
          'Quantum Computing'
        ]
      }
    ],
    highlights: [
      'Industry-aligned curriculum & hands-on technical certification pathways',
      'Hands-on enterprise cloud credits, AI labs & quantum simulation suites',
      'Direct industry mentorship, capstone projects & placement pathways'
    ],
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=700&fit=crop&q=80',
    courseOption: 'Advanced Technology & Research'
  },

  engineering: {
    id: 'engineering',
    title: 'Engineering',
    fullName: 'Faculty of Engineering',
    category: 'technology',
    crestIcon: 'fas fa-cogs',
    badge: 'AICTE Approved',
    tag: 'Diploma · B.E. · M.E. · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Full-spectrum engineering programs across Mechanical, Automobile, Computer, IT, Electrical, and Civil engineering.',
    desc: 'The Faculty of Engineering prepares innovative builders and technical leaders through world-class fabrication labs, CNC and robotics workshops, advanced structural engineering labs, and active partnerships with 300+ recruiters.',
    pills: ['Mechanical', 'Automobile', 'Computer', 'Information Tech', 'Electrical', 'Civil'],
    degrees: [
      {
        level: 'Diploma in Engineering',
        duration: '3 Years',
        streams: ['Mechanical', 'Automobile', 'Computer', 'Information Technology', 'Electrical', 'Civil']
      },
      {
        level: 'Bachelor of Engineering (B.E.)',
        duration: '4 Years',
        streams: ['Computer', 'Mechanical', 'Automobile', 'Information Technology', 'Electrical', 'Civil']
      },
      {
        level: 'Master of Engineering (M.E.)',
        duration: '2 Years',
        streams: ['Mechanical (CAD/CAM)', 'Computer', 'Electrical', 'Civil (Structural Engineering)']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Mechanical Systems, Structural Dynamics, Electrical Power & Computing']
      }
    ],
    highlights: [
      'High-end CAD/CAM, CNC, and automated robotics research facilities',
      'Comprehensive workshops for automobile diagnostics and civil material testing',
      'Industry internships and career placement with leading engineering corporations'
    ],
    img: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&h=700&fit=crop&q=80',
    courseOption: 'Engineering'
  },

  it: {
    id: 'it',
    title: 'IT & Computer Science',
    fullName: 'Faculty of IT & Computer Science',
    category: 'technology',
    crestIcon: 'fas fa-laptop-code',
    badge: 'Software & Cloud Hub',
    tag: 'BCA · B.Sc. IT · MCA · M.Sc. IT · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Software architecture, full-stack application development, cloud networks, database engineering, and computer applications.',
    desc: 'The Faculty of IT & Computer Science trains agile developers, cloud architects, and systems engineers with industry-aligned curricula spanning modern frameworks, serverless architectures, and computational algorithms.',
    pills: ['BCA (Hons.) 4Y', 'B.Sc. IT (Hons.) 4Y', 'MCA 2Y', 'M.Sc. IT 2Y', 'Ph.D'],
    degrees: [
      {
        level: 'BCA (Hons.)',
        duration: '4 Years',
        streams: ['Full Stack Development', 'Database Administration', 'Cloud Systems']
      },
      {
        level: 'B.Sc. IT (Hons.)',
        duration: '4 Years',
        streams: ['Information Technology Infrastructure', 'Network Security', 'Web Platforms']
      },
      {
        level: 'Master of Computer Applications (MCA)',
        duration: '2 Years',
        streams: ['Enterprise Software Systems', 'AI Applications', 'Distributed Computing']
      },
      {
        level: 'M.Sc. IT',
        duration: '2 Years',
        streams: ['Advanced Distributed Systems', 'Data Engineering', 'Cyber Forensics']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Advanced Computer Science & IT Methodologies']
      }
    ],
    highlights: [
      'State-of-the-art programming laboratories with dual-boot high-spec workstations',
      'Annual university hackathons, open-source projects, and technical workshops',
      'Top recruitment drives with leading software development companies'
    ],
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=900&h=700&fit=crop&q=80',
    courseOption: 'IT & Computer Science'
  },

  medicine: {
    id: 'medicine',
    title: 'Medicine',
    fullName: 'Faculty of Medicine',
    category: 'medical',
    crestIcon: 'fas fa-user-doctor',
    badge: 'NMC Approved · Hospital on Campus',
    tag: 'MBBS · MD · MS · M.Sc · Ph.D',
    duration: '3 to 5.5 Years',
    shortDesc: 'Flagship medical degree with on-campus multi-specialty teaching hospital, dissection halls, and clinical residencies.',
    desc: 'The Faculty of Medicine offers distinguished medical education anchored by a large on-campus multi-specialty teaching hospital. Students gain direct patient-care experience across emergency, outpatient, and surgical rotations.',
    pills: ['MBBS 5.5Y', 'MD 3Y', 'MS 3Y', 'M.Sc 3Y', 'Ph.D'],
    degrees: [
      {
        level: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
        duration: '5.5 Years (incl. 1 Year Internship)',
        streams: ['Pre-clinical, Para-clinical & Clinical Bedside Rotations']
      },
      {
        level: 'Doctor of Medicine (MD)',
        duration: '3 Years',
        streams: ['General Medicine', 'Pediatrics', 'Pathology', 'Radiology', 'Clinical Disciplines']
      },
      {
        level: 'Master of Surgery (MS)',
        duration: '3 Years',
        streams: ['General Surgery', 'Orthopedics', 'Ophthalmology', 'Otorhinolaryngology (ENT)']
      },
      {
        level: 'M.Sc Medical Sciences',
        duration: '3 Years',
        streams: ['Anatomy', 'Physiology', 'Microbiology', 'Biochemistry', 'Pharmacology']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Advanced Clinical Sciences & Translational Medicine']
      }
    ],
    highlights: [
      'Multi-specialty teaching hospital with active 24/7 emergency & trauma facilities',
      'Advanced clinical anatomy dissection halls and high-fidelity diagnostic simulation',
      'Taught by distinguished medical professors and practicing consultant surgeons'
    ],
    img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&h=700&fit=crop&q=80',
    courseOption: 'Medicine (MBBS / MD / MS)'
  },

  ayurveda: {
    id: 'ayurveda',
    title: 'Ayurveda',
    fullName: 'Faculty of Ayurveda',
    category: 'medical',
    crestIcon: 'fas fa-mortar-pestle',
    badge: 'NCISM Approved',
    tag: 'BAMS · MD · MS · Ph.D',
    duration: '3 to 5.5 Years',
    shortDesc: 'Ancient Indian medical wisdom blended with modern diagnostic tools, Panchakarma hospital, and botanical gardens.',
    desc: 'The Faculty of Ayurveda is dedicated to holistic healing, classical Samhita scholarship, and clinical therapeutics. Students learn in an active Ayurvedic hospital featuring authentic Panchakarma theaters and herbal drug preparation units.',
    pills: ['BAMS 5.5Y', 'MD Kayachikitsa 3Y', 'MS Prasuti & Stri Roga', 'MS Shalya Tantra', 'Ph.D'],
    degrees: [
      {
        level: 'Bachelor of Ayurvedic Medicine and Surgery (BAMS)',
        duration: '5.5 Years (incl. 1 Year Internship)',
        streams: ['Ayurvedic Fundamentals, Dravyaguna, Rasa Shastra, Panchakarma & Clinical Training']
      },
      {
        level: 'Doctor of Medicine in Ayurveda (MD)',
        duration: '3 Years',
        streams: [
          'Kayachikitsa (Internal Medicine)',
          'Ayurveda Samhita Evam Siddhant (Fundamental Principles)',
          'Rognidhan Evam Vikriti Vigyana (Pathology & Diagnostics)'
        ]
      },
      {
        level: 'Master of Surgery in Ayurveda (MS)',
        duration: '3 Years',
        streams: [
          'Prasuti Evam Stri Roga (Obstetrics & Gynecology)',
          'Shalya Tantra (Surgical Techniques & Ksharasutra)'
        ]
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Ayurvedic Pharmacognosy & Clinical Research']
      }
    ],
    highlights: [
      'Comprehensive in-house Ayurvedic Hospital with dedicated OPD and IPD wards',
      'Extensive botanical medicinal garden cultivating over 200 indigenous therapeutic herbs',
      'Practical training in authentic Panchakarma and specialized Ksharasutra surgeries'
    ],
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&h=700&fit=crop&q=80',
    courseOption: 'Ayurveda (BAMS / MD / MS)'
  },

  homoeopathy: {
    id: 'homoeopathy',
    title: 'Homoeopathy',
    fullName: 'Faculty of Homoeopathy',
    category: 'medical',
    crestIcon: 'fas fa-seedling',
    badge: 'NCH Approved',
    tag: 'BHMS · MD · Ph.D',
    duration: '3 to 5.5 Years',
    shortDesc: 'Holistic healing science focusing on individualized constitutional therapeutics, organon philosophy, and repertory analysis.',
    desc: 'The Faculty of Homoeopathy trains perceptive physicians grounded in holistic therapeutics and clinical diagnosis. Supported by a functional Homoeopathic Hospital that manages thousands of outpatient clinical cases.',
    pills: ['BHMS 5.5Y', 'MD Materia Medica 3Y', 'MD Organon 3Y', 'MD Repertory 3Y', 'Ph.D'],
    degrees: [
      {
        level: 'Bachelor of Homeopathic Medicine and Surgery (BHMS)',
        duration: '5.5 Years (incl. 1 Year Internship)',
        streams: ['Homoeopathic Pharmacy, Materia Medica, Organon of Medicine & Clinical Rotations']
      },
      {
        level: 'Doctor of Medicine in Homoeopathy (MD)',
        duration: '3 Years',
        streams: [
          'Materia Medica',
          'Organon of Medicine',
          'Repertory'
        ]
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Homoeopathic Clinical Research & Chronic Disease Management']
      }
    ],
    highlights: [
      'Dedicated homoeopathic clinical hospital providing daily OPD patient interactions',
      'Computerized repertorization laboratory with advanced homoeopathic software systems',
      'Focus on constitutional treatments for chronic, pediatric, and lifestyle conditions'
    ],
    img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&h=700&fit=crop&q=80',
    courseOption: 'Homoeopathy (BHMS / MD)'
  },

  pharmacy: {
    id: 'pharmacy',
    title: 'Pharmacy',
    fullName: 'Faculty of Pharmacy',
    subAffiliation: 'Shree Swaminarayan College of Pharmacy',
    category: 'medical',
    crestIcon: 'fas fa-capsules',
    badge: 'PCI Approved · Includes SSCP',
    tag: 'D.Pharm · B.Pharm · Pharm D · M.Pharm · Ph.D',
    duration: '2 to 6 Years',
    shortDesc: 'Comprehensive pharmaceutical science, novel drug delivery, clinical pharmacy, and QA testing across two premier institutes.',
    desc: 'The Faculty of Pharmacy and Shree Swaminarayan College of Pharmacy (SSCP) offer PCI-approved degrees with industry-grade pilot plants, analytical spectroscopy suites, and clinical hospital rotations.',
    pills: ['D.Pharm 2Y', 'B.Pharm 4Y', 'Pharm D. 6Y', 'Pharm D.(PB) 3Y', 'M.Pharm 2Y', 'Ph.D'],
    degrees: [
      {
        level: 'Diploma in Pharmacy (D.Pharm)',
        duration: '2 Years',
        streams: ['Community Pharmacy', 'Pharmaceutical Chemistry', 'Hospital Dispensing']
      },
      {
        level: 'Bachelor of Pharmacy (B.Pharm)',
        duration: '4 Years',
        streams: [
          'Faculty of Pharmacy (Swaminarayan University)',
          'Shree Swaminarayan College of Pharmacy (SSCP)'
        ]
      },
      {
        level: 'Doctor of Pharmacy (Pharm D.)',
        duration: '6 Years (incl. Clinical Residency)',
        streams: ['Clinical Pharmacokinetics', 'Hospital Ward Rounds', 'Pharmacotherapy']
      },
      {
        level: 'Pharm D. - Post Baccalaureate (PB)',
        duration: '3 Years',
        streams: ['Advanced Clinical Pharmacy & Toxicology']
      },
      {
        level: 'Master of Pharmacy (M.Pharm)',
        duration: '2 Years',
        streams: ['Pharmaceutics', 'Pharmaceutical Quality Assurance (QA)']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Novel Drug Formulations, Nanomedicine & Analytical Method Development']
      }
    ],
    highlights: [
      'Pilot plant, automated tablet compression, and dissolution testing suites',
      'High-performance liquid chromatography (HPLC) & UV spectrophotometry equipment',
      'Clinical hospital training and placement ties with Cadila, Torrent, and Zydus'
    ],
    img: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900&h=700&fit=crop&q=80',
    courseOption: 'Pharmacy (D.Pharm / B.Pharm / Pharm D)'
  },

  nursing: {
    id: 'nursing',
    title: 'Nursing',
    fullName: 'Faculty of Nursing',
    category: 'medical',
    crestIcon: 'fas fa-user-nurse',
    badge: 'INC & GNC Approved',
    tag: 'ANM · GNM · B.Sc · P.B.B.Sc · M.Sc · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Patient-centric nursing practice, emergency critical care, maternal-child health, and surgical ward nursing.',
    desc: 'The Faculty of Nursing shapes skilled, compassionate healthcare practitioners trained in high-fidelity clinical simulation labs and rotated through emergency, ICU, and maternity wards at affiliated multi-specialty hospitals.',
    pills: ['ANM 2Y', 'GNM 3Y', 'Post Basic B.Sc. 2Y', 'B.Sc. Nursing 4Y', 'M.Sc. Nursing 2Y', 'Ph.D'],
    degrees: [
      {
        level: 'Auxiliary Nursing & Midwifery (ANM)',
        duration: '2 Years',
        streams: ['Primary Health Care & Community Midwifery']
      },
      {
        level: 'General Nursing & Midwifery (GNM)',
        duration: '3 Years',
        streams: ['Medical-Surgical Ward Nursing & Patient Care']
      },
      {
        level: 'Post Basic B.Sc. Nursing',
        duration: '2 Years',
        streams: ['Advanced Nursing Practice & Ward Administration']
      },
      {
        level: 'B.Sc. Nursing',
        duration: '4 Years',
        streams: ['Critical Care, Obstetrics, Pediatrics & Community Health']
      },
      {
        level: 'M.Sc. Nursing',
        duration: '2 Years',
        streams: ['Medical Surgical, Pediatric & Critical Care Nursing Specialties']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Nursing Sciences, Clinical Care & Public Health Research']
      }
    ],
    highlights: [
      'High-fidelity clinical skill mannequins and ICU simulation suites',
      '100% hands-on clinical rotations at multi-specialty affiliated hospitals',
      'High placement success in premier healthcare chains and overseas nursing careers'
    ],
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&h=700&fit=crop&q=80',
    courseOption: 'Nursing (ANM / GNM / B.Sc)'
  },

  physiotherapy: {
    id: 'physiotherapy',
    title: 'Physiotherapy',
    fullName: 'Faculty of Physiotherapy',
    category: 'medical',
    crestIcon: 'fas fa-person-walking',
    badge: 'Clinical Rehab Center',
    tag: 'BPT · 5 Years (with Internship)',
    duration: '5 Years',
    shortDesc: 'Physical rehabilitation, sports injury management, orthopedic physical therapy, and neurological restoration.',
    desc: 'The Faculty of Physiotherapy trains healthcare leaders in physical diagnosis, electrotherapy, manual therapy, and movement restoration through daily clinical outpatient management and hospital rounds.',
    pills: ['BPT 5 Years', 'Musculoskeletal Rehab', 'Sports Physiotherapy', 'Neuro Rehab', '1Y Internship'],
    degrees: [
      {
        level: 'Bachelor of Physiotherapy (BPT)',
        duration: '5 Years (4 Years Academic + 1 Year Internship)',
        streams: [
          'Orthopedic & Musculoskeletal Rehabilitation',
          'Neurological & Stroke Rehabilitation',
          'Sports Physiotherapy & Athletic Conditioning',
          'Cardiopulmonary & ICU Physiotherapy',
          'Pediatric & Geriatric Physical Therapy'
        ]
      }
    ],
    highlights: [
      'Modern electrotherapy, gait analysis, and exercise therapy gymnasium on campus',
      'Daily outpatient flow for direct patient rehabilitation training',
      'Rotations across ICU, orthopedics, neurology, and sports clinics'
    ],
    img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&h=700&fit=crop&q=80',
    courseOption: 'Physiotherapy (BPT)'
  },

  alliedHealth: {
    id: 'alliedHealth',
    title: 'Allied Healthcare Sciences',
    fullName: 'Faculty of Allied Healthcare Sciences',
    category: 'medical',
    crestIcon: 'fas fa-heart-pulse',
    badge: 'High-Demand Diagnostic Careers',
    tag: '10 Specialized Bachelor Programs',
    duration: '3 to 4 Years',
    shortDesc: 'Critical medical technologies: MLT, Radiology, Emergency, Dialysis, Optometry, and Operation Theater sciences.',
    desc: 'The Faculty of Allied Healthcare Sciences educates paramedical specialists who operate advanced diagnostic imaging, clinical laboratories, hemodialysis units, cardiopulmonary monitors, and surgical theaters.',
    pills: ['B.Sc in MLT', 'Emergency Tech', 'Radiology & Imaging', 'Dialysis Therapy', 'Optometry', 'OT Technology'],
    degrees: [
      {
        level: 'Specialized Paramedical Degree Programs',
        duration: '3 to 4 Years',
        streams: [
          'B.Sc in MLT (Medical Laboratory Technology)',
          'B.Sc in Emergency Medical Technology',
          'B.Sc in Respiratory Technology',
          'B.Sc in Critical Care Technology',
          'B.Sc in Cardiovascular Technology',
          'Bachelor of Optometry',
          'Bachelor of Physician Associate Studies',
          'Bachelor of Dialysis Therapy Technology',
          'Bachelor in Medical Radiology & Imaging Technology',
          'Baccalaureate in Anaesthesia & Operation Theater Technology'
        ]
      }
    ],
    highlights: [
      'Hands-on experience in hospital diagnostic labs and automated analyzers',
      'Bedside intensive care and operation theater clinical instrumentation training',
      'Tremendous career demand across hospitals, diagnostic chains, and medical device sectors'
    ],
    img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=900&h=700&fit=crop&q=80',
    courseOption: 'Allied Healthcare Sciences'
  },

  commerce: {
    id: 'commerce',
    title: 'Commerce & Management',
    fullName: 'Faculty of Commerce & Management',
    category: 'commerce',
    crestIcon: 'fas fa-chart-line',
    badge: 'Corporate Leaders & MBA Hub',
    tag: 'BBA · MBA · B.Com · M.Com · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Business leadership, corporate finance, fintech, digital marketing, and hospital management.',
    desc: 'The Faculty of Commerce & Management fosters business acumen and executive leadership through Harvard-style case methodologies, financial modeling, marketing war-rooms, and executive corporate mentorship.',
    pills: ['BBA (Hons.) 4Y', 'MBA 2Y', 'B.Com 4Y', 'M.Com 2Y', 'Ph.D'],
    degrees: [
      {
        level: 'BBA (Hons.)',
        duration: '4 Years',
        streams: ['Marketing', 'Human Resources (HR)', 'Fintech', 'Finance']
      },
      {
        level: 'Master of Business Administration (MBA)',
        duration: '2 Years',
        streams: [
          'Marketing',
          'Human Resources (HR)',
          'Finance',
          'Hospital & Healthcare Management',
          'Digital Marketing'
        ]
      },
      {
        level: 'B.Com (Hons.)',
        duration: '4 Years',
        streams: ['Accounting, Banking & Finance']
      },
      {
        level: 'Master of Commerce (M.Com)',
        duration: '2 Years',
        streams: ['Advanced Accounting & Financial Management']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Management Studies, Corporate Governance & Financial Analytics']
      }
    ],
    highlights: [
      'Specialized dual-focus MBA in Hospital Management and Digital Marketing',
      'Stock trading simulation terminals and corporate board case challenges',
      'Direct placement ties with banking majors, audit firms, and multinational consultancies'
    ],
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&h=700&fit=crop&q=80',
    courseOption: 'Commerce & Management'
  },

  professionalStudies: {
    id: 'professionalStudies',
    title: 'Professional Studies',
    fullName: 'Faculty of Professional Studies',
    category: 'commerce',
    crestIcon: 'fas fa-briefcase',
    badge: 'Apprenticeship Embedded',
    tag: 'B.Com (BFSI) · BBA (Hons.) · B.Sc.IT (Hons)',
    duration: '3 to 4 Years',
    shortDesc: 'Work-integrated learning with embedded 1-year corporate apprenticeships in banking, stock markets, and aviation.',
    desc: 'The Faculty of Professional Studies pioneers practical industry immersion. Students gain practical competencies alongside classroom academics with guaranteed corporate apprenticeships in financial services, aviation, and IT.',
    pills: ['B.Com BFSI (2Y+1Y Appr.)', 'BBA Aviation & Tourism', 'Stock Markets', 'B.Sc.IT Full Stack'],
    degrees: [
      {
        level: 'B.Com in BFSI',
        duration: '3 Years (2 Years Academic + 1 Year Corporate Apprenticeship)',
        streams: ['Banking, Financial Services & Insurance (BFSI) with paid internship']
      },
      {
        level: 'BBA (Hons.)',
        duration: '4 Years',
        streams: [
          'International Business & Entrepreneurship',
          'Aviation, Hospitality & Tourism Management',
          'Financial Services & Stock Market'
        ]
      },
      {
        level: 'B.Sc.IT (Hons.)',
        duration: '4 Years',
        streams: [
          'Full Stack Application Development',
          'Cyber Security',
          'Artificial Intelligence & Machine Learning'
        ]
      }
    ],
    highlights: [
      'Unique 1-year paid corporate apprenticeship embedded into the 3-year degree',
      'Aviation grooming and hospitality simulation suites',
      'Direct recruitment channels into leading private banks, brokerage firms, and airlines'
    ],
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&h=700&fit=crop&q=80',
    courseOption: 'Professional Studies (BFSI / BBA / B.Sc IT)'
  },

  science: {
    id: 'science',
    title: 'Science',
    fullName: 'Faculty of Science',
    category: 'science',
    crestIcon: 'fas fa-flask-vial',
    badge: 'Research Labs & 13 M.Sc Streams',
    tag: 'B.Sc (Hons.) · M.Sc · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Fundamental and applied scientific research across 13 chemistry, biology, biotechnology, and physics disciplines.',
    desc: 'The Faculty of Science champions empirical discovery and high-precision laboratory inquiry. Offering sophisticated wet labs, spectrophotometers, botanical culture chambers, and specialized postgraduate streams.',
    pills: ['B.Sc (Hons.) 4Y', 'M.Sc 2Y (13 Disciplines)', 'Biotechnology', 'Chemistry', 'Ph.D'],
    degrees: [
      {
        level: 'B.Sc (Hons.)',
        duration: '4 Years',
        streams: ['Chemistry', 'Microbiology', 'Botany', 'Zoology', 'Mathematics', 'Physics', 'Biotechnology']
      },
      {
        level: 'Master of Science (M.Sc)',
        duration: '2 Years',
        streams: [
          'Organic Chemistry', 'Physical Chemistry', 'Inorganic Chemistry', 'Biochemistry',
          'Analytical Chemistry', 'Pharmaceutical Chemistry', 'Microbiology', 'Botany',
          'Zoology', 'Mathematics', 'Physics', 'Biotechnology', 'Environmental Science'
        ]
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Chemical Sciences, Applied Microbiology, Genetics & Environmental Science']
      }
    ],
    highlights: [
      'Extensive instrumentation including UV-Vis, HPLC, and biochemical incubators',
      'Active undergraduate research grants and faculty-guided peer-reviewed publications',
      'Industrial tie-ups with chemical manufacturing and environmental testing agencies'
    ],
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=900&h=700&fit=crop&q=80',
    courseOption: 'Science (B.Sc / M.Sc / Ph.D)'
  },

  investigativeScience: {
    id: 'investigativeScience',
    title: 'Investigative & Applied Science',
    fullName: 'Faculty of Investigative & Applied Science',
    category: 'science',
    crestIcon: 'fas fa-fingerprint',
    badge: 'Forensics & Cyber Defense',
    tag: 'Certified Forensic & Cyber Training',
    duration: '30 Hours Certified',
    shortDesc: 'Practical forensic ballistics, fingerprint analysis, cyber security defense, and crime scene investigation.',
    desc: 'The Faculty of Investigative & Applied Science conducts intensive certified skill programs equipping legal advocates, law enforcement personnel, corporate auditors, and investigators with real forensic tooling.',
    pills: ['Fingerprint & Docs (30H)', 'Ethical Hacking (30H)', 'Crime Scene (30H)'],
    degrees: [
      {
        level: 'Professional Certificate / Training Programs',
        duration: '30 Hours per Program',
        streams: [
          'Fingerprint & Questioned Document Examination (Duration: 30 Hours)',
          'Ethical Hacking & Cyber Security (Duration: 30 Hours)',
          'Crime Scene Investigation & Forensic Photography (Duration: 30 Hours)'
        ]
      }
    ],
    highlights: [
      'Simulated crime scene reconstruction room with evidence custody protocols',
      'Latent fingerprint dusting, optical document comparison & ink chromatography',
      'Network penetration testing labs and digital evidentiary recovery tools'
    ],
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&h=700&fit=crop&q=80',
    courseOption: 'Investigative & Applied Science (Forensics / Cyber)'
  },

  design: {
    id: 'design',
    title: 'Design',
    fullName: 'Faculty of Design',
    category: 'arts',
    crestIcon: 'fas fa-pen-nib',
    badge: 'Design Studios & Labs',
    tag: 'D.Design · B.Design · M.Design',
    duration: '2 to 4 Years',
    shortDesc: 'Fashion communication, product design, visual branding, animation, game design, and UI/UX experience design.',
    desc: 'The Faculty of Design provides creative ateliers, digital sketching suites, apparel construction workshops, and game testing labs where future creative directors and UX architects turn imagination into impactful design.',
    pills: ['D.Design 3Y', 'B.Design (Hons.) 4Y', 'M.Design 2Y', 'UI/UX Design', 'Game Design', 'Fashion'],
    degrees: [
      {
        level: 'Diploma in Design (D.Design)',
        duration: '3 Years',
        streams: ['Fashion & Communication', 'Graphics & Animation']
      },
      {
        level: 'Bachelor of Design - B.Design (Hons.)',
        duration: '4 Years',
        streams: [
          'Fashion & Communication',
          'Interior Design',
          'Product Design',
          'Visual Communication Design',
          'Animation & Game Design',
          'UI/UX Design'
        ]
      },
      {
        level: 'Master of Design (M.Design)',
        duration: '2 Years',
        streams: ['Fashion Design', 'UI/UX Design', 'Animation & Game Design']
      }
    ],
    highlights: [
      'Dedicated styling, textile drafting, and computer-aided design (CAD) studios',
      'Annual university runway shows, portfolio reviews, and art exhibitions',
      'Internship placements with premier fashion houses, digital agencies, and game studios'
    ],
    img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=900&h=700&fit=crop&q=80',
    courseOption: 'Design (D.Des / B.Des / M.Des)'
  },

  arts: {
    id: 'arts',
    title: 'Arts & Humanities',
    fullName: 'Faculty of Arts & Humanities',
    category: 'arts',
    crestIcon: 'fas fa-landmark',
    badge: 'Civil Services Track',
    tag: 'BA (Hons.) · MA · Ph.D',
    duration: '2 to 4 Years',
    shortDesc: 'Literature, languages, economics, and a premier specialized track in Public Policy & Civil Services examination.',
    desc: 'The Faculty of Arts & Humanities inspires critical thinking and civic leadership. Featuring integrated coaching for UPSC/GPSC Civil Services along with rigorous programs in world literatures, economics, and linguistic heritage.',
    pills: ['BA (Hons.) 4Y', 'Public Policy & Civil Services', 'MA 2Y', 'Ph.D'],
    degrees: [
      {
        level: 'Bachelor of Arts - BA (Hons.)',
        duration: '4 Years',
        streams: ['English', 'Gujarati', 'Hindi', 'History', 'Sanskrit', 'Economics']
      },
      {
        level: 'BA (Hons.) in Public Policy & Civil Services',
        duration: '4 Years',
        streams: ['Public Administration, Indian Polity, International Relations & Civil Services Mentorship']
      },
      {
        level: 'Master of Arts (MA)',
        duration: '2 Years',
        streams: ['English', 'Gujarati', 'Hindi', 'History', 'Sanskrit', 'Economics']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Literature, Public Policy, Social Sciences & Historical Research']
      }
    ],
    highlights: [
      'Dedicated Civil Services mentoring cell guided by veteran administrators',
      'Multilingual debate and literary societies across 4 languages',
      'Extensive library collections of rare classical manuscripts and contemporary journals'
    ],
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&h=700&fit=crop&q=80',
    courseOption: 'Arts & Humanities (BA / MA)'
  },

  law: {
    id: 'law',
    title: 'Law',
    fullName: 'Faculty of Law',
    category: 'arts',
    crestIcon: 'fas fa-scale-balanced',
    badge: 'BCI Approved · Moot Court',
    tag: 'LLB · LLM · Ph.D',
    duration: '2 to 3 Years',
    shortDesc: 'Constitutional law, corporate jurisprudence, criminal justice, and real courtroom advocacy in a high-court moot chamber.',
    desc: 'The Faculty of Law cultivates principled legal scholars and trial advocates. Supported by a replica high-court moot auditorium, community legal aid clinic, and intensive study of business and criminal law.',
    pills: ['LLB 3Y', 'LLM Business Law 2Y', 'Criminal Law', 'Constitutional Law', 'Ph.D'],
    degrees: [
      {
        level: 'Bachelor of Laws (LLB)',
        duration: '3 Years',
        streams: ['Constitutional Law, Civil Procedure, Criminal Jurisprudence & Legal Drafting']
      },
      {
        level: 'Master of Laws (LLM)',
        duration: '2 Years',
        streams: [
          'Business Law',
          'Criminal Law',
          'Indian Constitutional Law and Legal Order'
        ]
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Constitutional Jurisprudence, Human Rights & Commercial Law']
      }
    ],
    highlights: [
      'Authentic replica Moot Court auditorium hosting state and national competitions',
      'Free community Legal Aid Clinic offering real casework training under advocate supervision',
      'Regular guest lectures by sitting and retired judges, senior counsels, and jurists'
    ],
    img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&h=700&fit=crop&q=80',
    courseOption: 'Law (LLB / LLM)'
  },

  education: {
    id: 'education',
    title: 'Education',
    fullName: 'Faculty of Education',
    category: 'arts',
    crestIcon: 'fas fa-chalkboard-user',
    badge: 'NCTE Approved',
    tag: 'D.El.Ed · B.Ed · Ph.D',
    duration: '2 Years',
    shortDesc: 'Teacher education, pedagogical methodology, educational psychology, and smart-classroom instructional technologies.',
    desc: 'The Faculty of Education molds inspiring teachers and academic leaders through modern instructional techniques, psychology labs, and semester-long teaching internships in reputed schools across Gujarat.',
    pills: ['D.El.Ed 2Y', 'B.Ed 2Y', 'Ph.D in Education'],
    degrees: [
      {
        level: 'Diploma in Elementary Education (D.El.Ed)',
        duration: '2 Years',
        streams: ['Primary School Pedagogy, Child Psychology & Learning Arts']
      },
      {
        level: 'Bachelor of Education (B.Ed)',
        duration: '2 Years',
        streams: ['Secondary & Higher Secondary Pedagogy, Ed-Tech & Curriculum Design']
      },
      {
        level: 'Doctor of Philosophy (Ph.D)',
        duration: 'Research',
        streams: ['Pedagogical Innovations, Policy & Educational Psychology']
      }
    ],
    highlights: [
      'Comprehensive teaching practice partnerships in leading schools across Gujarat',
      'Smart-classroom micro-teaching labs with video review systems',
      'Dedicated coaching support for State & National Teacher Eligibility Tests (TET/TAT)'
    ],
    img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop&q=80',
    modalImg: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&h=700&fit=crop&q=80',
    courseOption: 'Education (B.Ed / D.El.Ed)'
  }
};

export const recruiterLogos = [
  { id: 1, name: "Cyber Octet", src: "https://cyberoctet.com/wp-content/uploads/2026/02/cyber-octet-logo-new.webp" },
  { id: 2, name: "Cadila", src: "https://media.cadilapharma.com/upload/cadila_logo_41b2229e6a.svg" },
  { id: 3, name: "Bosch", src: "https://media.bosch-pt.co.in/media/professional/central_assets/bosch_logo/bosch.svg" },
  { id: 4, name: "SRMTL", src: "https://www.srmtl.com/img/Shree-Rama-Multi-Tech-Limited-Logo.png" },
  { id: 5, name: "Infineon", src: "https://www.infineon.com/etc.clientlibs/ifx/components/common/mainnavigation/clientlibs/resources/logo.svg" }
];

export const holisticOfferings = [
  {
    id: 'placement',
    icon: 'fas fa-briefcase',
    title: 'Training & Placement',
    lead: 'Bridging academics with industry, internships, and career opportunities from year one.',
    highlights: [
      '300+ recruiting partners on campus',
      'Resume, aptitude & interview coaching',
      'Highest package of 24 LPA'
    ],
    image: trainingPlacementImg,
    alt: 'Swaminarayan University student in formal blazer in front of the university crest for Training & Placement',
    objectPosition: 'center 14%',
    transformOrigin: 'center 25%'
  },
  {
    id: 'transport',
    icon: 'fas fa-bus',
    title: 'Transport',
    lead: 'Safe, reliable, and well-connected commuting options across the region.',
    highlights: [
      'Routes across Gandhinagar & Mehsana',
      '20+ dedicated buses available for daily commute'
    ],
    image: transportFleetImg,
    alt: 'SSVG yellow campus transport buses lined up on Swaminarayan University grounds',
    objectPosition: '44% center',
    transformOrigin: '46% 55%'
  },
  {
    id: 'classrooms',
    icon: 'fas fa-chalkboard-teacher',
    title: 'Digital Classrooms',
    lead: 'Interactive, tech-enabled learning with smartboards across every faculty.',
    highlights: [
      'Smartboard-equipped lecture halls',
      'Recorded lectures & LMS access'
    ],
    image: digitalClassroomImg,
    alt: 'Tiered digital lecture hall with overhead projector and students participating in group quiz sessions',
    objectPosition: '88% center',
    transformOrigin: '60% 55%'
  },
  {
    id: 'hostel',
    icon: 'fas fa-bed',
    title: 'Hostel',
    lead: 'Comfortable, secure, and disciplined residential facilities for outstation students.',
    highlights: [
      'Separate hostels available for both boys and girls',
      'Separate wings, 24/7 security',
      'Mess with nutritious vegetarian meals'
    ],
    image: hostelRoomImg,
    alt: 'Clean air-conditioned three-bed student hostel room with built-in wardrobes and study desk',
    objectPosition: '78% center',
    transformOrigin: '60% 55%'
  },
  {
    id: 'gym',
    icon: 'fas fa-dumbbell',
    title: 'Gym',
    lead: 'A state-of-the-art fitness center supporting an active, balanced student life.',
    highlights: [
      'Modern equipment, trained staff',
      'Yoga & wellness sessions'
    ],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&q=80',
    alt: 'Gym facilities'
  },
  {
    id: 'library',
    icon: 'fas fa-book',
    title: 'Library & Labs',
    lead: 'Extensive resources and cutting-edge labs for research across every discipline.',
    highlights: [
      '24/7 reading rooms & digital catalogue',
      '10+ modern computer labs available',
      'Specialized research labs per faculty'
    ],
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop&q=80',
    alt: 'Library and laboratories'
  }
];

export const faqList = [
  {
    id: 1,
    question: 'What is Swaminarayan University known for?',
    answer: 'Holistic education integrating academic excellence with spiritual and ethical values.'
  },
  {
    id: 2,
    question: 'When was it established?',
    answer: 'Established in 2022 under the Gujarat Private Universities Act.'
  },
  {
    id: 3,
    question: 'Is it recognized by government bodies?',
    answer: 'Yes, accredited by UGC, AICTE, BCI, PCI, INC, and more.'
  },
  {
    id: 4,
    question: 'What programs are offered?',
    answer: 'Undergraduate, postgraduate, diploma, certificate, and doctoral programs across disciplines.'
  },
  {
    id: 5,
    question: 'Where is the campus?',
    answer: 'Kalol, Gujarat, on Ahmedabad–Mehsana Highway.'
  }
];

export const courseOptions = [
  'Advanced Technology & Research',
  'Engineering',
  'IT & Computer Science',
  'Medicine (MBBS / MD / MS)',
  'Ayurveda (BAMS / MD / MS)',
  'Homoeopathy (BHMS / MD)',
  'Pharmacy (D.Pharm / B.Pharm / Pharm D)',
  'Nursing (ANM / GNM / B.Sc)',
  'Physiotherapy (BPT)',
  'Allied Healthcare Sciences',
  'Commerce & Management',
  'Professional Studies (BFSI / BBA / B.Sc IT)',
  'Science (B.Sc / M.Sc / Ph.D)',
  'Investigative & Applied Science (Forensics / Cyber)',
  'Design (D.Des / B.Des / M.Des)',
  'Arts & Humanities (BA / MA)',
  'Law (LLB / LLM)',
  'Education (B.Ed / D.El.Ed)'
];

export const BROCHURE_URL = 'https://online.fliphtml5.com/seejd/bxxt/#p=5';


