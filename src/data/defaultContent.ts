import { RouteId, SchoolContent } from '../types';

export const MEDIA = {
  heroCampus: '/src/assets/images/hero_campus_students_1798308928463.jpg',
  nursery: '/src/assets/images/nursery_learning_1798308927041.jpg',
  primary: '/src/assets/images/primary_classroom_1798308928035.jpg',
  jhsScience: '/src/assets/images/jhs_science_lab_1798308929967.jpg',
  futureStem: '/src/assets/images/future_stem_robotics_1798308928416.jpg',
  schoolLife: '/src/assets/images/school_life_sports_1798308930256.jpg',
} as const;

export const PAGE_META: Record<RouteId, { title: string; description: string }> = {
  home: {
    title: 'Bright International School — Kwadaso Agric Nzema, Kumasi',
    description:
      'Bright Minds. Strong Character. Future Leaders. Explore Nursery, Primary, and Junior High School education at Bright International School in Kumasi, Ghana.',
  },
  about: {
    title: 'About Us — Bright International School, Kumasi',
    description:
      'Read our vision, mission, core values, and headteacher welcome at Bright International School in Kwadaso Agric Nzema, Kumasi.',
  },
  academics: {
    title: 'Academic Programmes — Bright International School',
    description:
      'Overview of Nursery, Primary, and Junior High School (JHS) programmes aligned with Ghana’s national curriculum framework.',
  },
  nursery: {
    title: 'Nursery Programme — Bright International School',
    description:
      'Early childhood learning approach, foundational literacy, numeracy, and play-based activities for young learners in Kumasi.',
  },
  primary: {
    title: 'Primary School — Bright International School',
    description:
      'Structured Primary education focused on strong literacy, numeracy, curiosity, discipline, and character development.',
  },
  jhs: {
    title: 'Junior High School (JHS) — Bright International School',
    description:
      'Comprehensive JHS learning approach, core subjects, practical skills, and academic readiness aligned with Ghana’s curriculum.',
  },
  'future-learning': {
    title: 'Learning for the Future — Bright International School',
    description:
      'Explore proposed 21st-century learning areas including STEM, digital literacy, critical thinking, leadership, and creativity.',
  },
  admissions: {
    title: 'Admissions & Visit Booking — Bright International School',
    description:
      'Submit an online admissions enquiry or request a campus visit for Nursery, Primary, or JHS at Bright International School, Kumasi.',
  },
  'school-life': {
    title: 'School Life, Clubs & Gallery — Bright International School',
    description:
      'Discover student life, proposed clubs, community spirit, and our campus photo gallery placeholder collection.',
  },
  news: {
    title: 'News & Upcoming Events — Bright International School',
    description:
      'Stay updated with official school announcements, term reminders, and upcoming community events.',
  },
  contact: {
    title: 'Contact Us — Bright International School, Kumasi',
    description:
      'Reach Bright International School in Kwadaso Agric Nzema, Kumasi, Ghana. Send a message or view campus location details.',
  },
  portal: {
    title: 'School Portal (Coming Soon) — Bright International School',
    description:
      'Planned secure digital portal for parents, students, and teachers to access attendance, results, homework, and announcements.',
  },
};

export const DEFAULT_SCHOOL_CONTENT: SchoolContent = {
  schoolName: 'Bright International School',
  motto: 'Bright Minds. Strong Character. Future Leaders.',
  establishedNote: 'Kwadaso Agric Nzema, Kumasi, Ghana',
  welcomeHeadline: 'Building strong foundations for curious minds and responsible young citizens.',
  welcomeBody: [
    'Welcome to Bright International School in Kwadaso Agric Nzema, Kumasi. We serve children from Nursery through Junior High School (JHS), partnering closely with parents and guardians to nurture confident, disciplined, and thoughtful learners.',
    'Our educational philosophy balances solid academic instruction with creativity, moral integrity, and practical life skills. As this website prepares for full launch, school staff can update official photos, term calendars, curriculum notes, and contact details directly.',
  ],
  vision:
    '[Editable placeholder] To be a respected school community in Kumasi that inspires every learner from Nursery through JHS to pursue excellence, act with integrity, and contribute meaningfully to Ghana and the wider world.',
  mission:
    '[Editable placeholder] To deliver caring, well-structured teaching in a safe and orderly environment—combining strong academic fundamentals with creativity, discipline, respect, and practical 21st-century readiness.',
  values: [
    {
      id: 'val-excellence',
      title: 'Academic Excellence',
      description: 'Consistent effort, curiosity, and steady mastery of core reading, writing, numeracy, and analytical skills.',
    },
    {
      id: 'val-character',
      title: 'Integrity & Character',
      description: 'Honesty, self-discipline, humility, and personal responsibility in both classroom and community life.',
    },
    {
      id: 'val-respect',
      title: 'Respect & Service',
      description: 'Treating peers, teachers, families, and the environment with kindness, fairness, and cultural appreciation.',
    },
    {
      id: 'val-creativity',
      title: 'Creativity & Inquiry',
      description: 'Encouraging learners to ask thoughtful questions, collaborate constructively, and explore practical solutions.',
    },
  ],
  headteacherName: '[Headteacher Name to be supplied]',
  headteacherTitle: 'Headteacher, Bright International School',
  headteacherMessage: [
    'Dear Parents, Guardians, and Visitors,',
    'Thank you for visiting Bright International School online. Choosing the right school community for your child is one of the most important decisions a family makes, and we are committed to earning your trust through clear communication, attentive guidance, and high standards of care.',
    'Across our Nursery, Primary, and Junior High School levels, our goal is to help every child grow in knowledge, self-confidence, and sound character. We warmly invite you to submit an admissions enquiry or arrange a visit to meet our team once official visiting hours are confirmed.',
    '[Please replace this placeholder text with the official signed welcome message from the Headteacher via the Staff Content Editor.]',
  ],
  contact: {
    addressLine: 'Kwadaso Agric Nzema',
    landmarkNote: '[Specific road name, digital address (GhanaPostGPS), and nearby landmark to be supplied by the school]',
    cityRegion: 'Kumasi, Ashanti Region, Ghana',
    phoneDisplay: '0554834690',
    emailDisplay: 'benjaminowusuansah8@gmail.com',
    whatsappNumber: '233554834690',
    officeHours: '[Official office & enquiry hours to be confirmed]',
    postalAddress: '[P.O. Box to be supplied, if applicable]',
  },
  programmes: [
    {
      id: 'nursery',
      name: 'Nursery Programme',
      shortLabel: 'Nursery',
      ageRange: 'Early Years (Exact age entry criteria to be confirmed)',
      tagline: 'Warm, structured early childhood learning grounded in play, language, and discovery.',
      overview:
        'Our Nursery section provides a gentle, attentive introduction to school life. Young children build comfort with routines, listening, sharing, early speech, and hands-on exploration under close supervision.',
      approach:
        'Learning in the early years combines guided play, storytelling, songs, movement, and simple sensory tasks. Teachers focus on helping each child feel secure while developing curiosity and independence at an age-appropriate pace.',
      image: MEDIA.nursery,
      imageAlt: 'Ghanaian nursery teacher guiding young children with wooden blocks and storybooks in a sunlit classroom',
      curriculumNote:
        '[Placeholder for official Ghana Education Service (GES) / NaCCA Kindergarten & Early Years curriculum details confirmed by the school.]',
      schoolHours: '[Official Nursery drop-off and closing times to be supplied]',
      subjects: [
        'Early Language & Phonics Readiness',
        'Pre-Numeracy, Shapes & Patterns',
        'Creative Art, Songs & Movement',
        'Environmental Awareness & Hygiene Habits',
        'Social Skills & Good Manners',
      ],
      activities: [
        'Illustrated storytelling and guided conversation circles',
        'Sorting, building blocks, and tactile counting games',
        'Drawing, colouring, and fine-motor craft exercises',
        'Outdoor play for balance, coordination, and teamwork',
      ],
      skillsDeveloped: [
        'Listening comprehension and spoken confidence',
        'Turn-taking, empathy, and classroom routines',
        'Pencil grip readiness and visual pattern recognition',
        'Joyful attitude toward reading and discovery',
      ],
      resources: [
        {
          title: 'Nursery Parent Handbook',
          status: 'To be uploaded',
          note: 'School staff will upload the official PDF handbook and daily packing checklist here.',
        },
        {
          title: 'Early Years Daily Routine Sheet',
          status: 'To be uploaded',
          note: 'Official arrival, snack, learning, and dismissal schedule.',
        },
      ],
    },
    {
      id: 'primary',
      name: 'Primary School Programme',
      shortLabel: 'Primary',
      ageRange: 'Lower & Upper Primary (BPS 1–6 — confirm exact intake grades)',
      tagline: 'Strong mastery of literacy, numeracy, enquiry, and positive study habits.',
      overview:
        'The Primary programme builds the academic backbone every child needs for lifelong learning. Pupils progress systematically from foundational reading and arithmetic into structured writing, science exploration, and collaborative projects.',
      approach:
        'Lessons combine clear teacher explanation with guided practice, classroom discussion, and regular formative feedback. Emphasis is placed on neat presentation, attentive reading, respectful conduct, and steady personal progress.',
      image: MEDIA.primary,
      imageAlt: 'Ghanaian primary school pupils reading and working together at desks with their teacher',
      curriculumNote:
        '[Placeholder for official curriculum alignment with Ghana’s National Council for Curriculum and Assessment (NaCCA) Primary Standard-Based Curriculum. Confirm exact offered subjects and textbooks with the school.]',
      schoolHours: '[Official Primary school hours and break schedule to be supplied]',
      subjects: [
        'English Language (Reading, Writing & Grammar)',
        'Mathematics',
        'Science',
        'History & Our World, Our People',
        'Ghanaian Language / French (Subject to school confirmation)',
        'Religious & Moral Education (RME)',
        'Creative Arts & Design',
        'Computing & Physical Education',
      ],
      activities: [
        'Guided reading circles and vocabulary journals',
        'Practical maths manipulatives and word-problem workshops',
        'Simple classroom observations and nature study',
        'Class presentations, recitals, and cooperative group tasks',
      ],
      skillsDeveloped: [
        'Fluent reading comprehension and structured written expression',
        'Confident mental arithmetic and logical reasoning',
        'Time management, neatness, and homework discipline',
        'Teamwork, respect, and active classroom participation',
      ],
      resources: [
        {
          title: 'Primary Curriculum Overview',
          status: 'To be uploaded',
          note: 'Official termly topics and reading list to be supplied by the Academic Coordinator.',
        },
        {
          title: 'Uniform & Learning Materials Guide',
          status: 'To be uploaded',
          note: 'Confirmed school requirements document (fees intentionally omitted pending official release).',
        },
      ],
    },
    {
      id: 'jhs',
      name: 'Junior High School (JHS)',
      shortLabel: 'JHS',
      ageRange: 'JHS 1–3 (Confirm exact intake classes)',
      tagline: 'Disciplined scholarship, practical application, and character readiness for senior education.',
      overview:
        'Junior High School prepares learners to think independently, communicate persuasively, and approach examinations and real-world challenges with maturity and integrity.',
      approach:
        'Instruction emphasizes conceptual understanding, structured note-taking, practical scientific inquiry, and guided independent study. Teachers encourage pupils to ask questions, verify reasoning, and take ownership of their academic growth.',
      image: MEDIA.jhsScience,
      imageAlt: 'Ghanaian Junior High School students conducting a supervised practical science activity',
      curriculumNote:
        '[Placeholder for official Ghana Education Service (GES) / NaCCA Common Core Programme (CCP) alignment details. No examination results or accreditation claims are published until officially verified by the school.]',
      schoolHours: '[Official JHS school hours and after-school study schedule to be supplied]',
      subjects: [
        'English Language & Literature',
        'Mathematics',
        'Integrated Science',
        'Social Studies',
        'Computing',
        'Career Technology / Creative Arts & Design',
        'Religious & Moral Education (RME)',
        'Ghanaian Language / French (Subject to school confirmation)',
      ],
      activities: [
        'Practical laboratory demonstrations and observation reports',
        'Structured class debates, essays, and public speaking exercises',
        'Collaborative enquiry projects and study groups',
        'Leadership responsibilities and community service initiatives',
      ],
      skillsDeveloped: [
        'Analytical thinking and structured problem-solving',
        'Clear written argumentation and confident oral presentation',
        'Independent study discipline and research integrity',
        'Responsible citizenship and collaborative leadership',
      ],
      resources: [
        {
          title: 'JHS Subject & Study Guide',
          status: 'To be uploaded',
          note: 'Official subject combinations and revision guidance to be supplied by the school.',
        },
        {
          title: 'Academic Calendar & Assessment Policy',
          status: 'To be uploaded',
          note: 'Term dates, continuous assessment approach, and parent consultation schedule.',
        },
      ],
    },
  ],
  futureLearningAreas: [
    {
      id: 'stem-robotics',
      number: '01',
      title: 'STEM, Robotics, Coding & Practical Science',
      summary:
        'Proposed hands-on exploration connecting mathematics and science theory to observation, simple engineering, logic, and introductory coding.',
      focusPoints: [
        'Age-appropriate logic puzzles and beginner block-based coding concepts',
        'Practical science investigations using everyday materials and guided demonstrations',
        'Introductory electronics and tabletop robotics concepts where resourced',
        'Engineering design challenges: plan, build, test, and reflect',
      ],
      status: 'Proposed Learning Area',
    },
    {
      id: 'digital-literacy',
      number: '02',
      title: 'Digital Literacy, Responsible AI Awareness & Online Safety',
      summary:
        'Proposed digital citizenship education equipping pupils to use technology productively, safely, and ethically in school and at home.',
      focusPoints: [
        'Safe internet habits, privacy awareness, and respectful online conduct',
        'Evaluating information critically and recognizing misinformation',
        'Age-appropriate understanding of how AI tools work—and why honesty and human judgment matter',
        'Foundational document, presentation, and keyboarding skills',
      ],
      status: 'Proposed Learning Area',
    },
    {
      id: 'critical-thinking',
      number: '03',
      title: 'Critical Thinking, Problem-Solving & Project-Based Learning',
      summary:
        'Proposed cross-curricular enquiry encouraging students to move beyond rote memorisation toward thoughtful reasoning and applied understanding.',
      focusPoints: [
        'Open-ended questions tied to real community and everyday contexts',
        'Guided group research and structured reflection journals',
        'Comparing evidence and explaining solutions clearly in writing or speech',
        'Encouraging perseverance when first attempts need refinement',
      ],
      status: 'Proposed Learning Area',
    },
    {
      id: 'communication-entrepreneurship',
      number: '04',
      title: 'Communication, Teamwork, Creativity & Entrepreneurship',
      summary:
        'Proposed activities helping learners express ideas clearly, collaborate effectively, and develop practical initiative and resourcefulness.',
      focusPoints: [
        'Structured reading aloud, storytelling, and persuasive writing',
        'Collaborative team roles: planning, listening, and shared accountability',
        'Creative visual arts, drama, and idea prototyping',
        'Foundational financial awareness and simple value-creation projects',
      ],
      status: 'Proposed Learning Area',
    },
    {
      id: 'leadership-character',
      number: '05',
      title: 'Leadership, Public Speaking, Citizenship & Character',
      summary:
        'Proposed civic and personal development opportunities strengthening confidence, ethical judgment, and pride in serving others.',
      focusPoints: [
        'Class leadership roles, peer mentoring, and assembly presentations',
        'Debates and moderated discussions practicing respectful disagreement',
        'Ghanaian heritage, civic responsibility, and community respect',
        'Personal integrity, punctuality, and self-management habits',
      ],
      status: 'Proposed Learning Area',
    },
    {
      id: 'arts-sports-environment',
      number: '06',
      title: 'Environmental Awareness, Arts, Sports & Extracurriculars',
      summary:
        'Proposed whole-child enrichment nurturing physical well-being, artistic expression, and stewardship of the local Kumasi environment.',
      focusPoints: [
        'School compound care, waste reduction, and basic gardening awareness',
        'Visual arts, music, and cultural performance opportunities',
        'Cooperative sports, athletics, and healthy physical activity routines',
        'Interest clubs scheduled as staffing and facilities are confirmed',
      ],
      status: 'Proposed Learning Area',
    },
  ],
  news: [
    {
      id: 'news-website-launch',
      title: 'Welcome to Our New Website Preview',
      category: 'Announcement',
      date: 'Update Pending Official Date',
      summary:
        'Bright International School’s new online home is ready for review. Official announcements, term dates, and photography will be published here once confirmed.',
      body: 'This sample announcement illustrates how school staff can publish news updates, parent circulars, and term notices. Use the Staff Content Editor link in the footer to replace, add, or remove announcements at any time.',
      image: MEDIA.heroCampus,
      imageAlt: 'Illustrative preview of Ghanaian school students walking in a courtyard',
    },
    {
      id: 'news-admissions-enquiries',
      title: 'Admissions Enquiries Open for Review',
      category: 'Admissions',
      date: 'Update Pending Official Date',
      summary:
        'Prospective parents and guardians are invited to submit an online enquiry for Nursery, Primary, or Junior High School levels.',
      body: 'Families interested in Bright International School may complete the online admissions enquiry form or request a campus visit appointment. Official academic calendar dates, admission requirements, and fee schedules will be shared directly by the school office upon confirmation.',
      image: MEDIA.primary,
      imageAlt: 'Illustrative preview of primary classroom learning',
    },
    {
      id: 'news-future-learning',
      title: 'Exploring Proposed 21st-Century Learning Areas',
      category: 'Academics',
      date: 'Update Pending Official Date',
      summary:
        'Our Learning for the Future framework outlines proposed focus areas—from practical STEM to responsible digital literacy—pending final confirmation.',
      body: 'Bright International School is committed to thoughtful growth. We invite parents to explore the six proposed enrichment pillars on our Learning for the Future page, which will be updated as each programme is formally confirmed and resourced.',
      image: MEDIA.futureStem,
      imageAlt: 'Illustrative preview of students exploring robotics and coding',
    },
  ],
  events: [
    {
      id: 'evt-open-day',
      title: 'Campus Visit & Parent Information Slot',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Time to be confirmed',
      location: 'Bright International School, Kwadaso Agric Nzema',
      category: 'Admissions',
      description: 'Placeholder event for upcoming parent tours and open-day briefings. Confirm official date before publishing.',
    },
    {
      id: 'evt-term-opening',
      title: 'New Academic Term Opening',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Morning assembly (TBC)',
      location: 'Main Campus',
      category: 'Calendar',
      description: 'Placeholder entry for official Ghana academic term reopening reminder and orientation.',
    },
    {
      id: 'evt-cultural-sports',
      title: 'Sports & Community Showcase',
      dateLabel: 'Date to be confirmed',
      timeLabel: 'Time to be confirmed',
      location: 'School Compound Field',
      category: 'School Life',
      description: 'Placeholder entry for inter-house games, reading showcase, or cultural day once scheduled by staff.',
    },
  ],
  clubs: [
    {
      id: 'club-reading',
      name: 'Reading & Literary Club',
      level: 'Primary & JHS',
      description: 'Encourages independent reading, storytelling, vocabulary building, and book discussions.',
      status: 'Proposed Club — To be confirmed',
    },
    {
      id: 'club-stem',
      name: 'Young Innovators & Science Club',
      level: 'Upper Primary & JHS',
      description: 'Simple hands-on experiments, logical puzzles, and introductory digital literacy activities.',
      status: 'Proposed Club — To be confirmed',
    },
    {
      id: 'club-debate',
      name: 'Debate & Public Speaking Society',
      level: 'Upper Primary & JHS',
      description: 'Builds poised expression, structured listening, and confident presentation skills.',
      status: 'Proposed Club — To be confirmed',
    },
    {
      id: 'club-arts',
      name: 'Creative Arts & Culture Ensemble',
      level: 'All Levels',
      description: 'Visual arts, choral singing, drama, and appreciation of Ghanaian cultural heritage.',
      status: 'Proposed Club — To be confirmed',
    },
    {
      id: 'club-eco',
      name: 'Environment & Campus Care Club',
      level: 'All Levels',
      description: 'Promotes tidiness, responsible waste habits, tree care, and environmental stewardship.',
      status: 'Proposed Club — To be confirmed',
    },
    {
      id: 'club-sports',
      name: 'Sports & Athletics',
      level: 'All Levels',
      description: 'Cooperative football, athletics, and fitness sessions emphasizing teamwork and sportsmanship.',
      status: 'Proposed Club — To be confirmed',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      roleLabel: 'Verified Parent Testimonial Slot 1',
      quote:
        'Space reserved for an authentic, approved quote from a parent or guardian of Bright International School. No testimonials are fabricated on this site.',
      parentName: '[Parent Name — With Written Permission]',
      verified: false,
    },
    {
      id: 'test-2',
      roleLabel: 'Verified Parent Testimonial Slot 2',
      quote:
        'Space reserved for a verified parent reflection on communication, student care, or learning progress once collected by the school office.',
      parentName: '[Parent Name — With Written Permission]',
      verified: false,
    },
    {
      id: 'test-3',
      roleLabel: 'Verified Parent Testimonial Slot 3',
      quote:
        'Space reserved for an approved alumni or guardian testimonial. School staff can update or publish entries inside the Staff Content Editor.',
      parentName: '[Parent / Guardian — With Written Permission]',
      verified: false,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Campus Courtyard & Student Community',
      category: 'Campus',
      caption: 'Illustrative placeholder photograph — to be replaced with official Bright International School campus photography.',
      image: MEDIA.heroCampus,
      alt: 'Ghanaian school students walking together with books in a sunlit modern school courtyard',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'gal-2',
      title: 'Early Years Discovery & Guided Play',
      category: 'Nursery',
      caption: 'Illustrative placeholder photograph — showing warm, play-based early childhood learning.',
      image: MEDIA.nursery,
      alt: 'Ghanaian nursery teacher assisting young children with blocks and picture books',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'gal-3',
      title: 'Focused Reading & Classroom Collaboration',
      category: 'Primary',
      caption: 'Illustrative placeholder photograph — representing attentive Primary classroom instruction.',
      image: MEDIA.primary,
      alt: 'Ghanaian primary school pupils reading and writing collaboratively with teacher support',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'gal-4',
      title: 'Practical Science Enquiry',
      category: 'JHS',
      caption: 'Illustrative placeholder photograph — showing hands-on Junior High School science activities.',
      image: MEDIA.jhsScience,
      alt: 'Ghanaian Junior High School students working on a supervised science experiment',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'gal-5',
      title: 'Proposed STEM, Coding & Robotics',
      category: 'STEM & Learning',
      caption: 'Illustrative placeholder photograph — depicting collaborative coding and robotics exploration (proposed learning area).',
      image: MEDIA.futureStem,
      alt: 'Ghanaian students collaborating with a mentor on a small robotics kit and laptop',
      isIllustrativePlaceholder: true,
    },
    {
      id: 'gal-6',
      title: 'Outdoor Sports & Teamwork',
      category: 'Sports & Life',
      caption: 'Illustrative placeholder photograph — showcasing orderly outdoor games and community spirit.',
      image: MEDIA.schoolLife,
      alt: 'Ghanaian students playing football and outdoor games on a green school field',
      isIllustrativePlaceholder: true,
    },
  ],
};
