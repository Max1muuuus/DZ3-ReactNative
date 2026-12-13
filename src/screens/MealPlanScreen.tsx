import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function MealPlanScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const horizontalPadding = Math.min(20, width * 0.06);
  const illustrationHeight = Math.min(
    (width - horizontalPadding * 2) / (355 / 255),
    height * 0.34,
  );

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: Math.max(insets.top + 82, 110),
          paddingBottom: insets.bottom + 125,
          paddingHorizontal: horizontalPadding,
        },
      ]}
    >
      <Text style={styles.title}>Вітаю, Олексію!</Text>
      <View style={styles.startButton} accessibilityRole="button">
        <Text style={styles.startButtonLabel}>Почати</Text>
      </View>
      <Image
        source={require('../../assets/first_page_img_in_the_middle.png')}
        style={[styles.illustration, { height: illustrationHeight }]}
        resizeMode="contain"
        accessibilityLabel="Ілюстрація з авокадо та продуктами"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F6ECDF',
  },
  title: {
    color: '#1C1816',
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 42,
    textAlign: 'center',
  },
  startButton: {
    width: 224,
    height: 58,
    marginTop: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#A37A53',
    borderRadius: 30,
  },
  startButtonLabel: {
    color: '#F5F5F5',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 30,
  },
  illustration: {
    width: '100%',
    marginTop: 50,
  },
});
