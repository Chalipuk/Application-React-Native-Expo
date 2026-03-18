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

  // ถ้ามีการส่ง lightColor/darkColor มาให้ใช้ตาม mode ไม่งั้นใช้จาก theme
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




// import { Text, type TextProps, StyleSheet } from 'react-native';

// import { useThemeColor } from '@/hooks/useThemeColor';

// export type ThemedTextProps = TextProps & {
//   lightColor?: string;
//   darkColor?: string;
//   type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
// };

// export function ThemedText({
//   style,
//   lightColor,
//   darkColor,
//   type = 'default',
//   ...rest
// }: ThemedTextProps) {
//   const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

//   return (
//     <Text
//       style={[
//         { color },
//         type === 'default' ? styles.default : undefined,
//         type === 'title' ? styles.title : undefined,
//         type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
//         type === 'subtitle' ? styles.subtitle : undefined,
//         type === 'link' ? styles.link : undefined,
//         style,
//       ]}
//       {...rest}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   default: {
//     fontSize: 16,
//     lineHeight: 24,
//   },
//   defaultSemiBold: {
//     fontSize: 16,
//     lineHeight: 24,
//     fontWeight: '600',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     lineHeight: 32,
//   },
//   subtitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   link: {
//     lineHeight: 30,
//     fontSize: 16,
//     color: '#0a7ea4',
//   },
// });
