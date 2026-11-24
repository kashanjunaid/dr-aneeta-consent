
export interface StudyConfig {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  targetGroup: string;
  duration: string;
  badge: string;
  codePrefix: string;
  pdfTemplate: string;
  formLink: string;
  formPrefillParam?: string;
  path: string;
  principalInvestigator: string;
  investigators: {
    role: string;
    name: string;
    organization: string;
    phone?: string;
  }[];
}

export const STUDIES: Record<string, StudyConfig> = {
  'p53': {
    id: 'p53',
    title: 'Immunohistochemical Expression of p53 in Head and Neck Squamous Cell Carcinoma',
    shortTitle: 'p53 Expression Study',
    subtitle: 'A Comparative Analysis between Addicted and Non-Addicted Patients',
    targetGroup: 'Head and Neck Squamous Cell Carcinoma Patients',
    duration: '12 Months',
    badge: 'Oncology Research',
    codePrefix: 'P53',
    pdfTemplate: 'p53',
    formLink: '',
    path: '/study/p53',
    principalInvestigator: 'Dr. Anita Vallacha',
    investigators: [
      {
        role: 'Principal Investigator',
        name: 'Dr. Anita Vallacha',
        organization: 'JPMC Oncology',
        phone: '0336-8025062'
      },
      {
        role: 'Co-Investigator',
        name: 'Prof. Dr. Ghulam Haider',
        organization: 'JPMC Oncology',
        phone: '0300-2307257'
      }
    ]
  }
};

export const STUDY_LIST = Object.values(STUDIES);
