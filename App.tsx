import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

type RootTabParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  Details: undefined;
  About: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

function HomeScreen() {
  const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  
  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.screenTitle}>Cards</Text>
      <View style={styles.cardsContainer}>
        {cards.map((num, index) => (
          <View
            key={num}
            style={[
              styles.card,
              {
                zIndex: cards.length - index,
                marginTop: index === 0 ? 0 : -60,
              },
            ]}
          >
            <Text style={styles.cardNumber}>{num}</Text>
          </View>
        ))}
      </View>
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.emoji}>👤</Text>
      <Text style={styles.title}>Profile</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.emoji}>⚙️</Text>
      <Text style={styles.title}>Settings</Text>
    </View>
  );
}

function DetailsScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.emoji}>📋</Text>
      <Text style={styles.title}>Details</Text>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.emoji}>ℹ️</Text>
      <Text style={styles.title}>About</Text>
    </View>
  );
}

function CustomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const icons: Record<string, string> = {
          Home: '🏠',
          Profile: '👤', 
          Settings: '⚙️',
          Details: '📋',
          About: 'ℹ️',
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.tab, isFocused && styles.tabActive]}
            onPress={() => navigation.navigate(route.name)}
          >
            <Text style={styles.tabIcon}>{icons[route.name]}</Text>
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          tabBar={(props) => <CustomTabBar {...props} />}
          screenOptions={{ headerShown: true }}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
          <Tab.Screen name="Details" component={DetailsScreen} />
          <Tab.Screen name="About" component={AboutScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 16,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  cardsContainer: {
    flexDirection: 'column',
  },
  card: {
    width: '100%',
    height: 120,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  cardNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  bottomSpacer: {
    height: 100,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  tabBar: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 25,
    height: 70,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  tab: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 16,
  },
  tabActive: {
    backgroundColor: '#007AFF',
  },
  tabIcon: {
    fontSize: 18,
  },
  tabLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  tabLabelActive: {
    color: 'white',
  },
});
