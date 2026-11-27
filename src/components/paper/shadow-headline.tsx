import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';
import { Title } from 'react-native-paper';

function ShadowHeadline({ style, ...props }: ComponentProps<typeof Title>) {
  return <Title {...props} style={[style, styles.shadow]} />;
}

const styles = StyleSheet.create({
  shadow: {
    textShadowColor: '#0000003D',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
});

export default ShadowHeadline;
