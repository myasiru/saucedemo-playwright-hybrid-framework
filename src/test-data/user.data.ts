import { envConfig } from '../config/env.config';

export interface UserCredentials {
  username: string;
  password: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface ApiAuthPayload {
  email: string;
  password?: string;
}

export interface CreateUserPayload {
  name: string;
  job: string;
}

export interface UpdateUserPayload {
  name: string;
  job: string;
}

export const uiUsers = {
  standardUser: {
    username: envConfig.standardUser,
    password: envConfig.standardPassword,
  } as UserCredentials,

  lockedOutUser: {
    username: envConfig.lockedOutUser,
    password: envConfig.standardPassword,
  } as UserCredentials,

  invalidUser: {
    username: 'invalid_user',
    password: envConfig.invalidPassword,
  } as UserCredentials,
};

export const uiMessages = {
  lockedOutError: 'Epic sadface: Sorry, this user has been locked out.',
  invalidCredentialsError: 'Epic sadface: Username and password do not match any user in this service',
  missingUsernameError: 'Epic sadface: Username is required',
  missingPasswordError: 'Epic sadface: Password is required',
  checkoutFirstNameRequired: 'Error: First Name is required',
  checkoutLastNameRequired: 'Error: Last Name is required',
  checkoutPostalCodeRequired: 'Error: Postal Code is required',
  orderCompleteHeader: 'Thank you for your order!',
  orderCompleteText: 'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
};

export const testCustomer: CustomerInfo = {
  firstName: 'Jane',
  lastName: 'Doe',
  postalCode: '90210',
};

export const apiData = {
  validLogin: {
    email: envConfig.reqresAuthEmail,
    password: envConfig.reqresAuthPassword,
  } as ApiAuthPayload,

  missingPasswordLogin: {
    email: envConfig.reqresAuthEmail,
  } as ApiAuthPayload,

  invalidCredentialsLogin: {
    email: 'unregistered.user@reqres.in',
    password: 'wrongpassword',
  } as ApiAuthPayload,

  validRegister: {
    email: envConfig.reqresAuthEmail,
    password: envConfig.reqresRegisterPassword,
  } as ApiAuthPayload,

  missingPasswordRegister: {
    email: 'sydney@fife',
  } as ApiAuthPayload,

  createUser: {
    name: 'Sarah Connor',
    job: 'Security Engineer',
  } as CreateUserPayload,

  updateUser: {
    name: 'Sarah Connor',
    job: 'Principal Architect',
  } as UpdateUserPayload,
};
