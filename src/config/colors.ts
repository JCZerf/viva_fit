//Ainda será usado quando for implementado o modo tema dinamico.
export const lightTheme = {
  // Primary Colors
  primary: '#00B4A6',
  primaryDark: '#008E88',
  primaryLight: '#33C9BC',

  // Secondary Colors
  secondary: '#FF6B6B',
  secondaryLight: '#FF9999',

  // Background & Surface
  background: '#FFFFFF',
  surface: '#F5F5F5',
  surfaceVariant: '#E8E8E8',

  // Text
  text: '#000000',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textInverse: '#FFFFFF',

  // Border
  border: '#E0E0E0',
  divider: '#EFEFEF',

  // Status
  success: '#00C896',
  warning: '#FFB800',
  error: '#FF4444',
  info: '#2196F3',

  // Misc
  placeholder: '#BDBDBD',
  disabled: '#CCCCCC',
};

{/* Já uso como tema padrão do projeto. Quando for implementado o modo tema dinamico, esse tema será o tema claro e o 
    "darkTheme" será o tema escuro */}
export const darkTheme = {
  // Primary Colors
  primary: '#12F77A',
  primaryDark: '#08C15D',
  primaryLight: '#59FF9E',

  // Secondary Colors
  secondary: '#EFFF00',
  secondaryLight: '#F5FF5A',

  // Background & Surface
  background: '#111216',
  surface: '#1A1C22',
  surfaceVariant: '#252933',

  // Text
  text: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textTertiary: '#999999',
  textInverse: '#000000',

  // Border
  border: '#2E3340',
  divider: '#242833',

  // Status
  success: '#00C896',
  warning: '#EFFF00',
  error: '#FF4444',
  info: '#2196F3',

  // Misc
  placeholder: '#6D7587',
  disabled: '#4A5162',
};

//export type Theme = typeof lightTheme;
