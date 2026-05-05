export default {
  '*.{js,jsx,ts,tsx,json,jsonc,css,scss,md,yml,yaml}': ['prettier --write'],
  '*.{js,jsx,ts,tsx}': ['eslint --fix'],
};
