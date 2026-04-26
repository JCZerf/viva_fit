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
  primary: '#00B4A6',
  primaryDark: '#008E88',
  primaryLight: '#33C9BC',

  // Secondary Colors
  secondary: '#FF6B6B',
  secondaryLight: '#FF9999',

  // Background & Surface
  background: '#121212',
  surface: '#1E1E1E',
  surfaceVariant: '#2C2C2C',

  // Text
  text: '#FFFFFF',
  textSecondary: '#CCCCCC',
  textTertiary: '#999999',
  textInverse: '#000000',

  // Border
  border: '#333333',
  divider: '#2C2C2C',

  // Status
  success: '#00C896',
  warning: '#FFB800',
  error: '#FF4444',
  info: '#2196F3',

  // Misc
  placeholder: '#666666',
  disabled: '#555555',
};

//export type Theme = typeof lightTheme;
