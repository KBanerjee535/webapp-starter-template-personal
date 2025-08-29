export type profileSchemaType = {
  name?: string;
  password?: string;
  confirmPassword?: string;
};

export enum ProfileUpdateCheck {
  PASSWORD = 'password',
  CONFIRMPASSWORD = 'confirmPassword',
}
