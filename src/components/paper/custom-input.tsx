import type { ComponentProps } from 'react';
import { StyleSheet } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { useAppTheme } from '../../hooks/use-theme';

type CustomInputProps = Omit<
  ComponentProps<typeof PaperTextInput>,
  'render' | 'style' | 'contentStyle'
>;

/**
 * Paper input with a big centered text
 */
function CustomInput(props: CustomInputProps) {
  const { colors } = useAppTheme();
  const maxLength = props.keyboardType === 'number-pad' ? 5 : props.maxLength;
  return (
    <PaperTextInput
      {...props}
      maxLength={maxLength}
      style={[styles.input, { backgroundColor: colors.text + '00' }]}
      contentStyle={styles.inputCustom}
    />
  );
}

const styles = StyleSheet.create({
  inputCustom: {
    textAlign: 'center',
    marginTop: 10,
    color: 'white',
    fontSize: 30,
  },
  input: {
    borderRadius: 5,
    fontSize: 30,
    textAlign: 'center',
    justifyContent: 'flex-end',
  },
});

export default CustomInput;
