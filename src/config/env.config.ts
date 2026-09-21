import * as dotenv from 'dotenv';
import * as path from 'path';

// Ensure .env is loaded
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export interface EnvConfig {
  baseUrlUI: string;
  baseUrlAPI: string;
  standardUser: string;
  lockedOutUser: string;
  problemUser: string;
  performanceGlitchUser: string;
  standardPassword: string;
  invalidPassword: string;
  reqresAuthEmail: string;
  reqresAuthPassword: string;
  reqresRegisterPassword: string;
  headless: boolean;
  defaultTimeout: number;
}

export const envConfig: EnvConfig = {
  baseUrlUI: process.env.BASE_URL_UI || 'https://www.saucedemo.com',
  baseUrlAPI: process.env.BASE_URL_API || 'https://reqres.in/api',
  standardUser: process.env.STANDARD_USER || 'standard_user',
  lockedOutUser: process.env.LOCKED_OUT_USER || 'locked_out_user',
  problemUser: process.env.PROBLEM_USER || 'problem_user',
  performanceGlitchUser: process.env.PERFORMANCE_GLITCH_USER || 'performance_glitch_user',
  standardPassword: process.env.STANDARD_PASSWORD || 'secret_sauce',
  invalidPassword: process.env.INVALID_PASSWORD || 'invalid_password',
  reqresAuthEmail: process.env.REQRES_AUTH_EMAIL || 'eve.holt@reqres.in',
  reqresAuthPassword: process.env.REQRES_AUTH_PASSWORD || 'cityslicka',
  reqresRegisterPassword: process.env.REQRES_REGISTER_PASSWORD || 'pistol',
  headless: process.env.HEADLESS !== 'false',
  defaultTimeout: parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10),
};
