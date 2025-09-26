import React, { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [color, setColor] = useState("");

  return (
    <ScrollView>

      <View>
        <Text>Enter the color you want for the background: </Text>
        <TextInput
        style={styles.input}
        placeholder='Enter color either name or code'
        value={color}
        onChangeText={text => setColor(text)}/>
      </View>

      {/* Textinput and handling */}
      <View>
        <Text>Welcome, fellow: </Text>
        <TextInput
          style={styles.input}
          value={name}
          placeholder='Enter your name'
          onChangeText={text => setName(text)} />
        {/* Greeting text */}
        <Text style={styles.greeting}>
          {name ? `Hello, ${name}!` : 'Hello!'}
        </Text>
      </View>

      {/* Counting app */}
      <View style={styles.container}>
        <Text>Press any button to change counter</Text>
        <Text>Count: {count}</Text>
        <Button title='Increase' onPress={() => setCount(count + 1)} />
        <Button title='Decrease' onPress={() => setCount(count - 1)} />
        <Button title='Reload to zero' onPress={() => setCount(0)} />
      </View>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
      <Text>Hello, world!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
    width: '80%',
    marginBottom: 20,
    borderRadius: 5,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});