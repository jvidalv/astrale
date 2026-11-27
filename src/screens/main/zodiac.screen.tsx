import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';

import Close from '../../components/navs/close';
import ShadowHeadline from '../../components/paper/shadow-headline';
import Sign from '../../components/zodiac/sign';
import { SESSION_KEY } from '../../constants/session';
import HoroscopeSigns, {
  HoroscopeDates,
  type ZodiacSign,
} from '../../constants/zodiac-signs';
import { useCompletedSession, useGlobals } from '../../contexts/global';
import { useAppTheme, useIsDark } from '../../hooks/use-theme';
import i18n from '../../i18n';
import type { MainScreenProps } from '../../navigation/types';
import { Backgrounds } from '../../svgs';
import Language from '../../utils/language';
import PlatformUtils from '../../utils/platform';
import Sleep from '../../utils/sleep';
import Storer from '../../utils/storer';

function ZodiacScreen({ navigation }: MainScreenProps<'Signs'>) {
  const dispatch = useGlobals()[1];
  const session = useCompletedSession();
  const { colors } = useAppTheme();
  const isAndroid = PlatformUtils.isAndroid;
  const isDark = useIsDark();
  const locale = Language.filteredLocale();
  const handleSignPress = async (sign: ZodiacSign) => {
    dispatch({
      type: 'setSession',
      fields: { sign },
    });
    await Storer.set(SESSION_KEY, { ...session, sign });
    dispatch({ type: 'toggleLoader' });
    await Sleep(300);
    dispatch({ type: 'toggleLoader' });
    navigation.pop();
  };

  return (
    <BlurView
      style={[StyleSheet.absoluteFill]}
      tint={isDark ? 'dark' : 'light'}
      intensity={isAndroid ? 150 : 100}
    >
      <Close position="right" />
      <View style={styles.headerContainer}>
        <ShadowHeadline style={styles.headerHeadline}>
          {i18n.t('Zodiac signs')}
        </ShadowHeadline>
      </View>
      <View style={styles.signsContainer}>
        {HoroscopeSigns.map((sign) => (
          <Sign
            key={sign}
            showTitle
            sign={sign}
            signHeight={65}
            signWidth={65}
            onPress={() => handleSignPress(sign)}
            style={{ marginBottom: 7, padding: 3 }}
            styleTitle={{ marginTop: 5 }}
            subtitle={HoroscopeDates[sign][locale]}
          />
        ))}
      </View>
      <Backgrounds.ConstellationSimple
        height={450}
        width={450}
        color={colors.text}
        dotColor={colors.primary}
        style={styles.constellation}
      />
    </BlurView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.2,
  },
  headerHeadline: {
    fontWeight: 'bold',
    lineHeight: 34,
  },
  signsContainer: {
    zIndex: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    flex: 1.5,
  },
  constellation: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    opacity: 0.05,
    zIndex: 1,
  },
});

export default ZodiacScreen;
