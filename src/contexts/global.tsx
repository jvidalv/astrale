import React, { createContext, useContext, useReducer } from 'react';

import default_session, {
  isCompletedSession,
  type CompletedSession,
  type Session,
} from '../constants/session';
import type { ThemeName } from '../constants/themes';
import DateUtils from '../utils/date';

export type GlobalState = {
  theme: ThemeName;
  session: Session;
  showLoader: boolean;
  /** yyyy-mm-dd */
  day: string;
};

export type GlobalAction =
  | { type: 'switchTheme'; theme: ThemeName }
  | { type: 'setLogOut' }
  | { type: 'toggleLoader' }
  | { type: 'setSession'; fields: Partial<Session> }
  | { type: 'setDay'; day: string };

export const reducer = (
  state: GlobalState,
  action: GlobalAction
): GlobalState => {
  switch (action.type) {
    case 'switchTheme':
      return { ...state, theme: action.theme };
    case 'setLogOut':
      return { ...state, session: default_session };
    case 'toggleLoader':
      return { ...state, showLoader: !state.showLoader };
    case 'setSession':
      return { ...state, session: { ...state.session, ...action.fields } };
    case 'setDay':
      return { ...state, day: action.day };
  }
};

export const initialState: GlobalState = {
  theme: 'dark',
  session: default_session,
  showLoader: false,
  day: DateUtils.toAmerican(new Date()),
};

type GlobalContextValue = [GlobalState, React.Dispatch<GlobalAction>];

const StateContext = createContext<GlobalContextValue | null>(null);

export const StateProvider = ({ children }: { children: React.ReactNode }) => (
  <StateContext value={useReducer(reducer, initialState)}>
    {children}
  </StateContext>
);

export const useGlobals = (): GlobalContextValue => {
  const value = useContext(StateContext);
  if (!value) {
    throw new Error('useGlobals must be used inside <StateProvider>');
  }
  return value;
};

/**
 * Session for screens mounted after onboarding, where every onboarding field is set.
 */
export const useCompletedSession = (): CompletedSession => {
  const [{ session }] = useGlobals();
  if (!isCompletedSession(session)) {
    throw new Error('useCompletedSession used before onboarding finished');
  }
  return session;
};
