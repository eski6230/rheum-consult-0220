
import { JointPattern, OnsetSpeed } from './types';

export const JOINTS_LIST = [
  'Knee (Right)', 'Knee (Left)',
  'Ankle (Right)', 'Ankle (Left)',
  'MTP 1 (Right)', 'MTP 1 (Left)',
  'Hip (Right)', 'Hip (Left)',
  'Wrist (Right)', 'Wrist (Left)',
  'MCPs', 'PIPs', 'DIPs',
  'Elbow', 'Shoulder', 'Spine/SI'
];

export const PATTERNS = [
  { value: JointPattern.MONO, label: 'Monoarticular (1 joint)' },
  { value: JointPattern.OLIGO, label: 'Oligoarticular (2-4 joints)' },
  { value: JointPattern.POLY, label: 'Polyarticular (>4 joints)' },
];

export const ONSETS = [
  { value: OnsetSpeed.ACUTE, label: 'Acute (<6 weeks)' },
  { value: OnsetSpeed.CHRONIC, label: 'Chronic (>6 weeks)' },
  { value: OnsetSpeed.EPISODIC, label: 'Episodic / Recurrent' },
];

export const PREOP_MEDS = [
  { id: 'NSAIDs', label: 'NSAIDs', desc: '정기 복용 중' },
  { id: 'Steroid', label: 'Steroid', desc: 'Glucocorticoids' },
  { id: 'MTX', label: 'MTX', desc: 'Methotrexate' },
  { id: 'HCQ', label: 'HCQ', desc: 'Hydroxychloroquine' },
  { id: 'Leflunomide', label: 'Leflunomide', desc: 'Leflunomide' },
  { id: '5-ASA', label: '5-ASA', desc: 'Sulfasalazine 등' },
  { id: 'bDMARDs', label: 'bDMARDs', desc: 'TNF-i, IL-6i 등' },
  { id: 'tsDMARDs', label: 'tsDMARDs', desc: 'JAK-i 등' }
];

export const ANESTHESIA_TYPES = [
  { id: 'General', label: '전신 마취 (General)' },
  { id: 'Spinal/Epidural', label: '부위 마취 (Spinal/Epidural)' },
  { id: 'Local', label: '국소 마취 (Local)' },
  { id: 'MAC', label: '수면 마취 (MAC)' }
];

export const FANA_PATTERNS = [
  'Homogeneous', 'Speckled', 'Nucleolar', 'Centromere', 'Cytoplasmic', 'Peripheral'
];

export const FANA_TITERS = [
  '1:40', '1:80', '1:160', '1:320', '1:640', '1:1280', '1:2560'
];
