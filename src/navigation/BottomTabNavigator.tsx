import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ImageSourcePropType } from 'react-native';
import { CalorieDiaryScreen } from '../screens/CalorieDiaryScreen';
import { DailyTipScreen } from '../screens/DailyTipScreen';
import { MealPlanScreen } from '../screens/MealPlanScreen';
import { MenuScreen } from '../screens/MenuScreen';

type RootTabParamList = {
  MealPlan: undefined;
  Menu: undefined;
  CalorieDiary: undefined;
  DailyTip: undefined;
};

type TabDefinition = {
  label: string;
  icon: ImageSourcePropType;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const tabDefinitions: Record<keyof RootTabParamList, TabDefinition> = {
  MealPlan: {
    label: 'План\nхарчування',
    icon: require('../../assets/meal_plan_img.png'),
  },
  Menu: {
    label: 'Меню',
    icon: require('../../assets/menu_img.png'),
  },
  CalorieDiary: {
    label: 'Щоденник\nкалорій',
    icon: require('../../assets/calorie_diary_img.png'),
  },
  DailyTip: {
    label: 'Порада\nдня',
    icon: require('../../assets/tip)_of_the_day.png'),
  },
};

export function BottomTabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelPosition: 'below-icon',
        tabBarIcon: () => (
          <Image
            source={tabDefinitions[route.name].icon}
            style={styles.icon}
          />
        ),
        tabBarIconStyle: styles.iconContainer,
        tabBarLabel: ({ focused }) => (
          <Text style={[styles.label, focused && styles.activeLabel]}>
            {tabDefinitions[route.name].label}
          </Text>
        ),
        tabBarAccessibilityLabel: tabDefinitions[route.name].label.replace(
          '\n',
          ' ',
        ),
        tabBarItemStyle: styles.tabItem,
        tabBarStyle: [styles.tabBar, { bottom: insets.bottom }],
        sceneStyle: styles.scene,
      })}
    >
      <Tab.Screen name="MealPlan" component={MealPlanScreen} />
      <Tab.Screen name="Menu" component={MenuScreen} />
      <Tab.Screen name="CalorieDiary" component={CalorieDiaryScreen} />
      <Tab.Screen name="DailyTip" component={DailyTipScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  scene: {
    backgroundColor: '#F6ECDF',
  },
  tabBar: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 0,
    height: 117,
    paddingTop: 10,
    paddingBottom: 10,
    paddingHorizontal: 8,
    backgroundColor: '#FDF9F2',
    borderTopWidth: 0,
    borderWidth: 1,
    borderColor: '#E5D3BB',
    borderRadius: 15,
    elevation: 4,
    shadowColor: '#8B735C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },
  tabItem: {
    paddingHorizontal: 0,
  },
  iconContainer: {
    width: 43,
    height: 43,
  },
  icon: {
    width: 43,
    height: 43,
    resizeMode: 'contain',
  },
  label: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 21,
    textAlign: 'center',
  },
  activeLabel: {
    color: '#A37A53',
    fontWeight: '600',
  },
});
