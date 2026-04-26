import React from 'react';
import { Image, StyleSheet, ViewStyle, ImageStyle } from 'react-native';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  style?: ImageStyle;
}

const sizes = {
  small: 60,
  medium: 100,
  large: 150,
};

export function Logo({ size = 'medium', style }: LogoProps) {
  const logoSize = sizes[size];

  const styles = StyleSheet.create({
    logo: {
      width: logoSize,
      height: logoSize,
      resizeMode: 'contain',
    } as ImageStyle,
  });

  return (
    <Image
      source={require('../../assets/icon_3.png')}
      style={[styles.logo, style]}
    />
  );
}
