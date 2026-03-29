/**
 * DSA Power Systems — Default Seed Data (No-Module Version)
 */

const DSA_DEFAULT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;

function DSA_initStore() {
  if (!DSA_Store.get('initialised')) {
    DSA_Store.set('services', [
      {
        id: 'svc-001',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
        title: 'Power System Design',
        description: 'Comprehensive design of electrical power systems from concept to commissioning, including single-line diagrams, equipment sizing, and protection coordination.'
      },
      {
        id: 'svc-002',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/><path d="M2 12h3m14 0h3M12 2v3m0 14v3"/></svg>`,
        title: 'Load Flow Analysis',
        description: 'Detailed load flow studies to ensure optimal power distribution, voltage stability, and efficient energy management across your network.'
      },
      {
        id: 'svc-003',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        title: 'Fault Analysis',
        description: 'Thorough short-circuit and fault analysis to determine equipment ratings, set protection relays, and ensure system safety under abnormal conditions.'
      },
      {
        id: 'svc-004',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
        title: 'Electrical Consultancy',
        description: 'Expert advisory services covering feasibility studies, regulatory compliance, energy audits, and technical due diligence for power projects of all scales.'
      },
      {
        id: 'svc-005',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
        title: 'SCADA & Automation',
        description: 'Design and integration of SCADA systems, PLC automation, and digital monitoring solutions for intelligent power system management.'
      },
      {
        id: 'svc-006',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
        title: 'Protection Relay Studies',
        description: 'Coordination of protection systems including overcurrent, differential, and distance protection to ensure selective fault isolation and grid reliability.'
      }
    ]);

    DSA_Store.set('projects', [
      {
        id: 'prj-001',
        title: '132kV Grid Substation',
        description: 'Complete design and commissioning of a 132kV/33kV grid substation including transformer sizing, protection coordination, and civil works supervision.',
        country: 'Saudi Arabia',
        category: 'Substation Design',
        image: 'assets/images/project-substation.png',
        year: '2023'
      },
      {
        id: 'prj-002',
        title: 'Industrial Power Distribution',
        description: 'Full power system design for a large industrial complex — including HV/MV switchgear, load flow analysis, and emergency backup systems.',
        country: 'UAE',
        category: 'Switchgear',
        image: 'assets/images/project-switchgear.png',
        year: '2022'
      },
      {
        id: 'prj-003',
        title: 'High Voltage Transformer Installation',
        description: 'Supply, erection, and commissioning of 40MVA power transformers with full protection scheme implementation and FAT/SAT testing.',
        country: 'Pakistan',
        category: 'Power Systems',
        image: 'assets/images/project-transformer.png',
        year: '2023'
      },
      {
        id: 'prj-004',
        title: 'SCADA Control Room Upgrade',
        description: 'Modernisation of legacy control room with state-of-the-art SCADA infrastructure, RTUs, and fibre optic communication network.',
        country: 'Nigeria',
        category: 'SCADA',
        image: 'assets/images/project-control-room.png',
        year: '2021'
      },
      {
        id: 'prj-005',
        title: 'Transmission Line Rehabilitation',
        description: 'Assessment, design, and rehabilitation of 220km 66kV overhead transmission line including tower inspection and conductor replacement.',
        country: 'Kenya',
        category: 'Transmission',
        image: 'assets/images/project-transmission.png',
        year: '2022'
      },
      {
        id: 'prj-006',
        title: 'Standby Generation Plant',
        description: 'Design and integration of 10MW standby diesel generation facility with automatic transfer switching and grid synchronisation controls.',
        country: 'Bangladesh',
        category: 'Power Systems',
        image: 'assets/images/project-generator.png',
        year: '2024'
      }
    ]);

    DSA_Store.set('testimonials', [
      {
        id: 'tst-001',
        name: 'Eng. Ahmed Al-Rashidi',
        company: 'Saudi Electricity Company',
        country: 'Saudi Arabia',
        rating: 5,
        text: 'DSA Power Systems delivered exceptional work on our 132kV substation project. Their technical expertise, attention to detail, and professional approach exceeded all expectations. Highly recommended.'
      },
      {
        id: 'tst-002',
        name: 'Ibrahim Hassan',
        company: 'Nigeria Grid Corp',
        country: 'Nigeria',
        rating: 5,
        text: 'The SCADA modernisation project was completed on time and within budget. DSA\'s team demonstrated deep knowledge of power systems and their integration capabilities are outstanding.'
      },
      {
        id: 'tst-003',
        name: 'Dr. Khaled Omar',
        company: 'Gulf Industrial Holdings',
        country: 'UAE',
        rating: 5,
        text: 'We have partnered with DSA on multiple industrial power projects across the UAE. Their fault analysis and protection relay studies have significantly improved our system reliability.'
      },
      {
        id: 'tst-004',
        name: 'James Mwangi',
        company: 'Kenya Power Authority',
        country: 'Kenya',
        rating: 5,
        text: 'DSA Power Systems provided outstanding consultancy for our transmission line rehabilitation. Their site assessment and engineering solutions were both practical and cost-effective.'
      }
    ]);

    DSA_Store.set('settings', {
      companyName: 'DSA Power Systems',
      email: 'info@dsapowersystems.com',
      phone: '+92 300 0000000',
      address: 'India',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      adminPassword: 'dsa@admin2024'
    });

    DSA_Store.set('timeline', [
      { year: '2017', title: 'Company Founded', desc: 'DSA Power Systems established with a vision to deliver world-class power engineering solutions.' },
      { year: '2018', title: 'First International Project', desc: 'Successfully completed our first international assignment in the UAE, establishing our global presence.' },
      { year: '2019', title: '50 Projects Milestone', desc: 'Reached 50 completed projects across South Asia and the Middle East within just two years.' },
      { year: '2021', title: 'SCADA Division Launched', desc: 'Expanded service portfolio with dedicated SCADA automation and digital monitoring capabilities.' },
      { year: '2022', title: 'Africa Market Entry', desc: 'Commenced operations in Nigeria and Kenya, broadening our footprint across three continents.' },
      { year: '2024', title: '150+ Projects Delivered', desc: 'Achieved the landmark of 150+ successfully delivered projects across 8+ countries worldwide.' }
    ]);

    DSA_Store.set('messages', []);

    DSA_Store.set('initialised', true);
    console.log('[DSA Store] Initialised with default data');
  }
}
