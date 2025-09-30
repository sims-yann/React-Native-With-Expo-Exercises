import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Create a stack navigator
const Stack = createNativeStackNavigator();

// Screen components
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  About: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

function HomeScreen({ navigation }: { navigation: HomeScreenNavigationProp }) {
  return (
    <View style={styles.container}>
      <Navbar title="Home" />
      <Text style={styles.text}>This is the Home Screen</Text>
      <Footer navigation={navigation} />
    </View>
  );
}

function AboutScreen({ navigation }: { navigation: HomeScreenNavigationProp }) {
  return (
    <View style={styles.container}>
      <Navbar title="About" />
      <Text style={styles.text}>This is the About Screen</Text>
      <Footer navigation={navigation} />
    </View>
  );
}

// Navbar component
function Navbar({ title }: { title: string }) {
  return (
    <View style={styles.navbar}>
      <Text style={styles.navbarText}>{title}</Text>
    </View>
  );
}

// Footer component
function Footer({ navigation }: { navigation: HomeScreenNavigationProp }) {
  return (
    <View style={styles.footer}>
      <Text style={styles.link} onPress={() => navigation.navigate('Home')}>
        Home
      </Text>
      <Text style={styles.link} onPress={() => navigation.navigate('About')}>
        About
      </Text>
    </View>
  );
}

// App entry
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: '#f2f2f2',
  },
  navbar: {
    height: 60,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navbarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  text: {
    textAlign: 'center',
    fontSize: 18,
    marginVertical: 20,
  },
  footer: {
    height: 60,
    backgroundColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  link: {
    fontSize: 18,
    color: 'blue',
  },
});
