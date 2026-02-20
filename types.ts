
export enum JointPattern {
  MONO = 'Monoarticular',
  OLIGO = 'Oligoarticular (2-4)',
  POLY = 'Polyarticular (>4)'
}

export enum OnsetSpeed {
  ACUTE = 'Acute (<6 weeks)',
  CHRONIC = 'Chronic (>6 weeks)',
  EPISODIC = 'Episodic/Recurrent'
}

export type ConsultMode = 'JOINT_PAIN' | 'PRE_OP' | 'MISC';

export type CSpineStatus = 'NOT_DONE' | 'NORMAL' | 'SUBLUXATION' | 'UNSPECIFIED';

export type HLAB27Status = 'POSITIVE' | 'NEGATIVE' | 'NOT_DONE';

export type TestResult = 'POSITIVE' | 'NEGATIVE' | 'NOT_DONE';

export interface ClinicalFeatures {
  mode: ConsultMode;
  // Common
  age: string;
  gender: 'Male' | 'Female';
  language: 'English' | 'Korean';
  medications: string;
  comorbidities: string;
  labs: string;

  // Joint Pain Mode
  pattern?: JointPattern;
  onset?: OnsetSpeed;
  morningStiffness?: boolean;
  betterWithActivity?: boolean;
  worseWithActivity?: boolean;
  traumaHistory?: boolean;
  redness?: boolean;
  limitedMotion?: boolean;
  jointEdema?: boolean;
  fever?: boolean;
  psoriasis?: boolean;
  malarRash?: boolean;
  oralUlcers?: boolean;
  genitalUlcers?: boolean;
  uveitis?: boolean;
  diarrhea?: boolean;
  raynauds?: boolean;
  ild?: boolean;
  dryEyeMouth?: boolean;
  customSigns?: string;
  affectedJoints?: string[];

  // Pre-Op Mode
  surgeryName?: string;
  anesthesiaType?: 'General' | 'Spinal/Epidural' | 'Local' | 'MAC';
  rheumaticDiagnosis?: 'RA' | 'SpA' | '';
  otherRheumaticDiagnosis?: string;
  hlaB27Status?: HLAB27Status;
  diseaseDuration?: string;
  currentSymptoms?: string;
  diseaseActivityScore?: number; // 1 to 5 scale
  specificMeds?: string[];
  cspineStatus?: CSpineStatus;

  // Misc Mode
  miscContext?: string;
  miscDiagnosis?: string;
  
  // Serological Markers
  fanaTiter?: string;
  fanaPattern?: string;
  
  rfResult?: TestResult;
  antiCcpResult?: TestResult;
  hlaB27Result?: TestResult;
  hlaB51Result?: TestResult;
  
  // ANCA Section
  ancaResult?: TestResult;
  ancaMpoResult?: TestResult;
  ancaPr3Result?: TestResult;
  
  // ENA & Specifics
  antiSmResult?: TestResult;
  antiRoResult?: TestResult;
  antiLaResult?: TestResult;
  antiScl70Result?: TestResult;
  antiJo1Result?: TestResult;
  antiDsDnaResult?: TestResult;

  // Myositis Specific Panel (11 Antibodies)
  myositisPanelResult?: TestResult;
  antiPl7Result?: TestResult;
  antiPl12Result?: TestResult;
  antiEjResult?: TestResult;
  antiOjResult?: TestResult;
  antiSrpResult?: TestResult;
  antiMi2AlphaResult?: TestResult;
  antiMi2BetaResult?: TestResult;
  antiMda5Result?: TestResult;
  antiTif1GammaResult?: TestResult;
  antiNxp2Result?: TestResult;

  // APS Panel
  lupusAnticoagulantResult?: TestResult;
  antiCardiolipinResult?: TestResult;
  antiB2GP1Result?: TestResult;
}

export interface DifferentialDiagnosis {
  condition: string;
  likelihood: 'High' | 'Moderate' | 'Low';
  reasoning: string;
  keyTests: string[];
}

export interface ConsultResponse {
  differentials: DifferentialDiagnosis[];
  consultNote: string;
  suggestedPlan: string[];
}
