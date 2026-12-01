import { BAHASA_INDONESIA_QUESTIONS } from './questions/bahasa-indonesia';
import { BAHASA_INGGRIS_QUESTIONS } from './questions/bahasa-inggris';
import { BAHASA_JAWA_QUESTIONS } from './questions/bahasa-jawa';
import { BTQ_QUESTIONS } from './questions/btq';
import { IPAS_QUESTIONS } from './questions/ipas';
import { MATEMATIKA_QUESTIONS } from './questions/matematika';
import { PAI_QUESTIONS } from './questions/pai';
import { PJOK_QUESTIONS } from './questions/pjok';
import { PLH_QUESTIONS } from './questions/plh';
import { PPKN_QUESTIONS } from './questions/ppkn';
import { SENI_MUSIK_QUESTIONS } from './questions/seni-musik';
import { SENI_RUPA_QUESTIONS } from './questions/seni-rupa';
import { SENI_TARI_QUESTIONS } from './questions/seni-tari';

export interface ExamQuestion {
  id: string;
  number: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const QUESTIONS_BY_SUBJECT: Record<string, ExamQuestion[]> = {
  'bahasa-indonesia': BAHASA_INDONESIA_QUESTIONS,
  'bahasa-inggris': BAHASA_INGGRIS_QUESTIONS,
  'bahasa-jawa': BAHASA_JAWA_QUESTIONS,
  btq: BTQ_QUESTIONS,
  ipas: IPAS_QUESTIONS,
  matematika: MATEMATIKA_QUESTIONS,
  pai: PAI_QUESTIONS,
  pjok: PJOK_QUESTIONS,
  plh: PLH_QUESTIONS,
  ppkn: PPKN_QUESTIONS,
  'seni-musik': SENI_MUSIK_QUESTIONS,
  'seni-rupa': SENI_RUPA_QUESTIONS,
  'seni-tari': SENI_TARI_QUESTIONS
};
