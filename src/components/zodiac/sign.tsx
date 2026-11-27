import {
  StyleSheet,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { Caption, Subheading, TouchableRipple } from 'react-native-paper';

import type { ZodiacSign } from '../../constants/zodiac-signs';
import i18n from '../../i18n';
import { Zodiac } from '../../svgs';
import PlatformUtils from '../../utils/platform';

type SignProps = {
  sign: ZodiacSign;
  title?: string;
  showTitle?: boolean;
  subtitle?: string;
  onPress?: (sign: ZodiacSign) => void;
  style?: StyleProp<ViewStyle>;
  signWidth?: number;
  signHeight?: number;
  styleTitle?: StyleProp<TextStyle>;
  styleSubtitle?: StyleProp<TextStyle>;
};

function Sign({
  sign,
  title,
  showTitle = true,
  subtitle,
  onPress,
  style,
  signWidth,
  signHeight,
  styleTitle,
  styleSubtitle,
}: SignProps) {
  const ParsedSign = Zodiac[sign];
  const isAndroid = PlatformUtils.isAndroid;
  return (
    <TouchableRipple
      onPress={() => onPress?.(sign)}
      underlayColor="#ffffff00"
      rippleColor="#ffffff00"
      style={[{ alignItems: 'center', justifyContent: 'center' }, style]}
    >
      <>
        <View
          style={[
            { shadowColor: '#000000', elevation: isAndroid ? 0 : 10 },
            { width: signWidth, height: signHeight },
            styles.signContainer,
            styles.signShadow,
          ]}
        >
          <ParsedSign width={signHeight} height={signWidth} />
        </View>
        {showTitle && (
          <Subheading style={styleTitle}>{title ?? i18n.t(sign)}</Subheading>
        )}
        {subtitle && <Caption style={styleSubtitle}>{subtitle}</Caption>}
      </>
    </TouchableRipple>
  );
}

const styles = StyleSheet.create({
  signShadow: {
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  signContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
});

export default Sign;
