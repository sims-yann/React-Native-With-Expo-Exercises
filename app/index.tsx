import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View, ScrollView, Text } from 'react-native';

export default function App() {
  const [curr_task, setCurrTask] = useState("");
  const [task, setTask] = useState<string[]>([]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder='Enter a task'
        value={curr_task}
        onChangeText={text => setCurrTask(text)} />
      <Button
        title='Add task'
        onPress={() => {
          if (curr_task.trim() !== '') {
            setTask([...task, curr_task]);
            setCurrTask("");
          }
        }} />
      <ScrollView style={styles.list}>
        {task.length === 0 ? (
          <Text style={styles.empty}>No tasks yet</Text>
        ) : (
          task.map((item, index) => (
            <Text key={index} style={styles.task}>
              • {item}
            </Text>
          ))
        )}
      </ScrollView>
    </View>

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
  list: {
    marginTop: 20,
  },
  task: {
    fontSize: 18,
    paddingVertical: 5,
  },
  empty: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#666',
  },
});