import Language, { type SupportedLanguage } from '../utils/language';
import { isZodiacSign, type ZodiacSign } from './zodiac-signs';

export const SESSION_KEY = 'session-key';

export type Sex = 'Male' | 'Female';

export type Relationship = 'Married' | 'Single' | 'In love' | "It's difficult";

export type Session = {
  name: string | null;
  sign: ZodiacSign | null;
  birthDate: number | null;
  sex: Sex | null;
  relationship: Relationship | null;
  number: string | null;
  notifications: boolean;
  language: SupportedLanguage;
  days?: number;
  daysRow?: number;
  basicsDone?: boolean;
};

/**
 * Session once the onboarding is done: every onboarding field is filled
 */
export type CompletedSession = Session & {
  name: string;
  sign: ZodiacSign;
  basicsDone: true;
};

export const isCompletedSession = (
  session: Session
): session is CompletedSession =>
  session.basicsDone === true && session.name !== null && session.sign !== null;

const SEXES: readonly Sex[] = ['Male', 'Female'];
const RELATIONSHIPS: readonly Relationship[] = [
  'Married',
  'Single',
  'In love',
  "It's difficult",
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const pick = <T>(values: readonly T[], value: unknown): T | undefined =>
  values.find((candidate) => candidate === value);

/**
 * Validates a session read from storage, keeping only well-formed fields.
 */
export function parseStoredSession(value: unknown): Partial<Session> | null {
  if (!isRecord(value)) return null;
  const parsed: Partial<Session> = {};
  if (typeof value.name === 'string') parsed.name = value.name;
  if (typeof value.sign === 'string' && isZodiacSign(value.sign)) {
    parsed.sign = value.sign;
  }
  if (typeof value.birthDate === 'number') parsed.birthDate = value.birthDate;
  const sex = pick(SEXES, value.sex);
  if (sex) parsed.sex = sex;
  const relationship = pick(RELATIONSHIPS, value.relationship);
  if (relationship) parsed.relationship = relationship;
  if (typeof value.number === 'string') parsed.number = value.number;
  if (typeof value.notifications === 'boolean') {
    parsed.notifications = value.notifications;
  }
  if (value.language === 'es' || value.language === 'en') {
    parsed.language = value.language;
  }
  if (typeof value.days === 'number') parsed.days = value.days;
  if (typeof value.daysRow === 'number') parsed.daysRow = value.daysRow;
  if (value.basicsDone === true) parsed.basicsDone = true;
  return parsed;
}

const default_session: Session = {
  name: null,
  sign: null,
  birthDate: null,
  sex: null,
  relationship: null,
  number: null,
  notifications: false,
  language: Language.filteredLocale(),
};

export default default_session;
