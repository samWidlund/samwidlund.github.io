export interface Experience {
  hash: string
  role: string
  company: string
  period: string
  info: string[]
}

export const experiences: Experience[] = [
  {
    hash: 'b7c9d2e',
    role: 'Process Operator',
    company: 'Fresenius Kabi Uppsala',
    period: 'May 2025 - Aug 2026',
    info: ['Aseptic manufacturing', 'Process control', 'GMP, Documentation', 'Mechanical troubleshooting', 'Forklift', 'SCADA',]
  },
  {
    hash: 'a6f8e1d',
    role: 'Consultant @ Fresenius Kabi',
    company: 'Randstad Uppsala',
    period: 'May 2025 - Jan 2026',
    info: ['Initially hired as consultant', 'Promoted to full-time employee']
  },
  {
    hash: 'e4b2d6a',
    role: 'Reconciliation Agent',
    company: 'Etraveli Group',
    period: 'Sep 2024 - Dec 2024',
    info: ['Administrative tasks', 'Google sheets', 'Internal booking system']
  },
  {
    hash: 'd3c1f5b',
    role: 'Summer Work - DevOps & Testing',
    company: 'Cytiva Uppsala',
    period: 'May 2024 - Aug 2024',
    info: ['Azure Pipelines', 'Automation', 'Automated + Manual Testing', 'PowerShell', 'C#']
  },
  {
    hash: 'c2a9e4f',
    role: 'Internship - Test Automation',
    company: 'Cytiva Uppsala',
    period: 'Feb 2024 - May 2024',
    info: ['Automated + Manual Testing', 'FlaUI + OpenText UFT One', 'VBScript', 'Azure', 'Extended Internship']
  },
  // {
  //   hash: 'c2a9e4f',
  //   role: 'Tire change & Truck Driving',
  //   company: 'Bildemo Uppsala',
  //   period: 'Spring & Autumn 2023-2024',
  //   info: ['Customer service', 'Basic vechile maintenance', 'Freight truck driving']
  //   },
  // {
  //   hash: 'b1d8c3e',
  //   role: 'Warehouse Management & Cleaning',
  //   company: 'Lundagrossisten Uppsala Norr',
  //   period: 'Summer 2020, 2021, 2023',
  //   info: ['Inventory management', 'Order handling', 'Painting']
  // }
]

export const author = {
  name: 'Samuel Widlund',
  email: 'sam@me.se'
}
