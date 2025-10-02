import { Link } from 'expo-router';
import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Navbar component
function Navbar({ title }: { title: string }) {
  return (
    <View style={styles.navbar}>
      <Text style={styles.navbarText}>{title}</Text>
    </View>
  );
}

// Footer component
function Footer() {
  return (
    <View style={styles.footer}>
      <Link href="/" asChild>
        <Pressable>
          <Text style={styles.link}>Home</Text>
        </Pressable>
      </Link>
      <Link href="./about" asChild>
        <Pressable>
          <Text style={styles.link}>About</Text>
        </Pressable>
      </Link>
    </View>
  );
}

// Home Screen (index.tsx)
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Navbar title="Home" />
      <Text style={styles.text}>This is the Home Screen</Text>
      <Footer />
    </View>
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
