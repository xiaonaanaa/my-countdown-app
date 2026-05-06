import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [days, setDays] = useState(0);
  const examDate = new Date('2026-06-15T00:00:00'); 

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const difference = examDate.getTime() - now.getTime();
      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      setDays(d > 0 ? d : 0);
    };
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Days Until Exam</Text>
      <Text style={styles.counter}>{days}</Text>
      <Text style={styles.subtitle}>Keep pushing!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 24,
  },
  counter: {
    color: '#00ff00',
    fontSize: 80,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#888',
    marginTop: 10,
  },
});