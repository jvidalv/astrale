import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
} from 'react-native';
import {
  Button,
  Divider,
  Paragraph,
  ProgressBar,
  Text,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import ShowFromTop from '../../components/animations/show-from-top';
import SpaceSky from '../../components/decorations/space-sky';
import MainNav from '../../components/navs/main-nav';
import ShadowHeadline from '../../components/paper/shadow-headline';
import TextBold from '../../components/paper/text-bold';
import Sign from '../../components/zodiac/sign';
import { stale } from '../../constants/stale';
import HoroscopeSigns, { type ZodiacSign } from '../../constants/zodiac-signs';
import { useAppTheme } from '../../hooks/use-theme';
import i18n from '../../i18n';
import Language from '../../utils/language';

type BarsProps = {
  name: string;
  icon: string;
  end: number;
};

/**
 * Progress bars from match
 */
const Bars = ({ name, icon, end }: BarsProps) => {
  const { colors } = useAppTheme();
  return (
    <>
      <View style={styles.mathProgressText}>
        <Button theme={{ colors: { primary: colors.text } }} icon={icon}>
          {i18n.t(name)}
        </Button>
        <Text>{end}%</Text>
      </View>
      <ProgressBar progress={end / 100} style={styles.matchProgressBar} />
    </>
  );
};

const MATCHES_DATA = [
  {
    name: 'Intimate',
    percent: 'intimate',
    icon: 'account-multiple-plus-outline',
  },
  { name: 'Mindset', percent: 'mindset', icon: 'thought-bubble' },
  { name: 'Feelings', percent: 'feelings', icon: 'heart' },
  { name: 'Priorities', percent: 'priorities', icon: 'priority-high' },
  { name: 'Interests', percent: 'interests', icon: 'sticker-emoji' },
  { name: 'Sport', percent: 'sport', icon: 'run' },
] as const;

/**
 * Content when both selected
 */
const MatchContent = ({
  sign1,
  sign2,
}: {
  sign1: ZodiacSign;
  sign2: ZodiacSign;
}) => {
  const data =
    stale.find((item) => item.sign1 === sign1 && item.sign2 === sign2) ??
    stale[0];
  if (!data) return null;

  return (
    <>
      <View style={styles.surfaceContainer}>
        <ShowFromTop>
          <TextBold style={{ marginBottom: 10 }}>
            {i18n.t(sign1)} & {i18n.t(sign2)}
          </TextBold>
          <Paragraph>{data.resume[Language.filteredLocale()]}</Paragraph>
          <TextBold style={{ marginTop: 20, marginBottom: 10 }}>
            {i18n.t('Relationship')}
          </TextBold>
          <Paragraph>{data.relationship[Language.filteredLocale()]}</Paragraph>
          <View style={{ marginVertical: 20 }}>
            {MATCHES_DATA.map(({ name, percent, icon }) => (
              <Bars
                key={name}
                name={name}
                icon={icon}
                end={data.percents[percent]}
              />
            ))}
          </View>
        </ShowFromTop>
      </View>
    </>
  );
};

/**
 * Each sign on body
 */
const SignsContent = ({ onPress }: { onPress: (sign: ZodiacSign) => void }) => (
  <View style={styles.signsContainer}>
    {HoroscopeSigns.map((sign) => (
      <Sign
        key={sign}
        showTitle
        sign={sign}
        signHeight={100}
        signWidth={90}
        onPress={onPress}
        style={{ marginBottom: 10, padding: 3 }}
      />
    ))}
  </View>
);

function CompatibilityScreen() {
  const { colors } = useAppTheme();
  const scrollRef = React.useRef<ScrollViewInstance>(null);
  const [selectedSigns, setSelectedSigns] = React.useState<ZodiacSign[]>([]);
  const [sign1, sign2] = selectedSigns;
  const handleSignPress = (sign: ZodiacSign) => {
    setSelectedSigns((selectedSigns) => [...selectedSigns, sign]);
  };
  const handleSignTopPress = () => setSelectedSigns([]);
  // Match details show once both signs are picked
  React.useEffect(() => {
    if (selectedSigns.length === 2) {
      scrollRef.current?.scrollTo({ y: 0 });
    }
  }, [selectedSigns]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <SpaceSky />
      <View style={{ marginBottom: 10 }}>
        <MainNav />
        <View style={styles.headerContainer}>
          <ShadowHeadline>{i18n.t('Compatibility')}</ShadowHeadline>
        </View>
      </View>
      <View style={styles.matchCirclesContainer}>
        {sign1 ? (
          <Sign
            sign={sign1}
            onPress={handleSignTopPress}
            showTitle={false}
            signHeight={100}
            signWidth={100}
          />
        ) : (
          <View
            style={[
              styles.matchCircle,
              {
                shadowColor: '#000000',
                backgroundColor: colors.surface,
                borderColor: colors.text,
              },
            ]}
          >
            <Text style={{ textAlign: 'center', fontSize: 10 }}>
              {i18n.t('Your sign')}
            </Text>
          </View>
        )}
        <View style={styles.matchSeparator}>
          <Text style={{ fontSize: 22 }}>🔥</Text>
        </View>
        {sign2 ? (
          <Sign
            onPress={handleSignTopPress}
            sign={sign2}
            showTitle={false}
            signHeight={100}
            signWidth={100}
          />
        ) : (
          <View
            style={[
              styles.matchCircle,
              {
                shadowColor: '#000000',
                backgroundColor: colors.surface,
                borderColor: colors.text,
              },
            ]}
          >
            <Text style={{ textAlign: 'center', fontSize: 10 }}>
              {i18n.t('Partner sign')}
            </Text>
          </View>
        )}
      </View>
      <Divider />
      <ScrollView ref={scrollRef}>
        <View style={{ height: 20 }} />
        {sign1 && sign2 ? (
          <MatchContent sign1={sign1} sign2={sign2} />
        ) : (
          <SignsContent onPress={handleSignPress} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 10,
  },
  matchCirclesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 30,
  },
  matchCircle: {
    elevation: 10,
    shadowRadius: 7,
    shadowOpacity: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    width: 100,
    height: 100,
    borderRadius: 50,
    borderStyle: 'dashed',
    padding: 5,
  },
  signsContainer: {
    zIndex: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    flex: 1,
  },
  surfaceContainer: {
    marginHorizontal: 20,
    elevation: 3,
  },
  surfaceSurface: {
    padding: 20,
    borderRadius: 10,
  },
  surfaceParagraph: {
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 1,
  },
  mathProgressText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  matchProgressBar: {
    borderRadius: 10,
    height: 5,
    marginBottom: 3,
  },
  matchSeparator: {
    justifyContent: 'center',
    flex: 0.3,
    alignItems: 'center',
  },
});

export default CompatibilityScreen;
