export const hashPassword = (password) => btoa(password);

export const comparePassword = (input, stored) => {
  return btoa(input) === stored;
};