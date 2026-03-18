import { Text, type TextProps, StyleSheet } from 'react-native';
import { useTheme } from './ThemeContext';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const { C, mode } = useTheme();

  const color = mode === 'dark' ? (darkColor ?? C.text) : (lightColor ?? C.text);

  return (
    <Text
      style={[
        { color },
        type === 'default'         ? s.default         : undefined,
        type === 'title'           ? s.title           : undefined,
        type === 'defaultSemiBold' ? s.defaultSemiBold : undefined,
        type === 'subtitle'        ? s.subtitle        : undefined,
        type === 'link'            ? s.link            : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const s = StyleSheet.create({
  default:          { fontSize: 16, lineHeight: 24 },
  defaultSemiBold:  { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  title:            { fontSize: 32, fontWeight: 'bold', lineHeight: 32 },
  subtitle:         { fontSize: 20, fontWeight: 'bold' },
  link:             { fontSize: 16, lineHeight: 30, color: '#0a7ea4' },
});