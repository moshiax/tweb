import type {TrueDcId} from '@types';
import type {ActiveAccountNumber} from '@lib/accounts/types';

export const CURRENT_ACCOUNT_QUERY_PARAM = 'account';

// * the app's address for an account: the first one has none in it
export function setURLAccount(url: URL, accountNumber: ActiveAccountNumber) {
  if(accountNumber === 1) url.searchParams.delete(CURRENT_ACCOUNT_QUERY_PARAM);
  else url.searchParams.set(CURRENT_ACCOUNT_QUERY_PARAM, accountNumber + '');
}

export const MAX_ACCOUNTS_FREE = 99;
export const MAX_ACCOUNTS_PREMIUM = 99;
export const MAX_ACCOUNTS = MAX_ACCOUNTS_PREMIUM;
export const ACCOUNT_NUMBERS: ActiveAccountNumber[] = Array.from({length: MAX_ACCOUNTS}, (_, index) => (index + 1) as ActiveAccountNumber);

export const DC_IDS: TrueDcId[] = [1, 2, 3, 4, 5];

// * what the session's storage keeps of the accounts' sign-ins: encrypted with the passcode on, in the clear with it off
export const SIGN_IN_KEYS = [...ACCOUNT_NUMBERS.map((number) => `account${number}`), 'auth_key_fingerprint', 'user_auth', 'dc'] as const;
