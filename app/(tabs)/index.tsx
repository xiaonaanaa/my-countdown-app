import React, { useEffect, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';

export default function CountdownApp() {
  // 1. Internship Dates
  const startDate = new Date('2026-04-13T00:00:00');
  const endDate = new Date('2026-07-31T00:00:00');
  
  // 2. States
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });
  const [progress, setProgress] = useState(0);
  const [eventTitle, setEventTitle] = useState('Internship Completion');

  useEffect(() => {
    const calculateStats = () => {
      const now = new Date();
      
      // Countdown Logic
      const difference = endDate.getTime() - now.getTime();
      if (difference <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
        setProgress(100);
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const m = Math.floor((difference / 1000 / 60) % 60);
      const s = Math.floor((difference / 1000) % 60);

      const format = (num: number) => num.toString().padStart(2, '0');
      setTimeLeft({
        days: format(d),
        hours: format(h),
        minutes: format(m),
        seconds: format(s)
      });

      // Progress Bar Logic
      // (Time elapsed / Total internship duration) * 100
      const totalDuration = endDate.getTime() - startDate.getTime();
      const elapsed = now.getTime() - startDate.getTime();
      const currentProgress = Math.max(0, Math.min(100, (elapsed / totalDuration) * 100));
      setProgress(currentProgress);
    };

    calculateStats();
    const timer = setInterval(calculateStats, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.container}
      >
        <View style={styles.card}>
          <TextInput
            style={styles.titleInput}
            value={eventTitle}
            onChangeText={setEventTitle}
            placeholder="Event Name"
            placeholderTextColor="#444"
          />

          {/* Countdown Row */}
          <View style={styles.timerRow}>
            <View style={styles.timeBox}>
              <Text style={styles.timeText}>{timeLeft.days}</Text>
              <Text style={styles.label}>DAYS</Text>
            </View>
            <Text style={styles.separator}>:</Text>
            <View style={styles.timeBox}>
              <Text style={styles.timeText}>{timeLeft.hours}</Text>
              <Text style={styles.label}>HRS</Text>
            </View>
            <Text style={styles.separator}>:</Text>
            <View style={styles.timeBox}>
              <Text style={styles.timeText}>{timeLeft.minutes}</Text>
              <Text style={styles.label}>MIN</Text>
            </View>
            <Text style={styles.separator}>:</Text>
            <View style={styles.timeBox}>
              <Text style={styles.timeText}>{timeLeft.seconds}</Text>
              <Text style={styles.label}>SEC</Text>
            </View>
          </View>

          {/* Progress Bar Section */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{progress.toFixed(2)}% Completed</Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Ends: {endDate.toDateString()}</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#111',
    padding: 30,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#222',
  },
  titleInput: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    width: '100%',
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  timeBox: {
    alignItems: 'center',
    minWidth: 50,
  },
  timeText: {
    color: '#00FF41',
    fontSize: 32,
    fontWeight: '900',
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
  },
  label: {
    color: '#666',
    fontSize: 10,
    marginTop: 5,
    fontWeight: 'bold',
  },
  separator: {
    color: '#333',
    fontSize: 24,
    marginHorizontal: 3,
    paddingBottom: 15,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
  },
  progressBarBackground: {
    width: '100%',
    height: 12,
    backgroundColor: '#222',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00FF41',
    // Subtle glow for the progress fill
    shadowColor: '#00FF41',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  },
  progressText: {
    color: '#888',
    fontSize: 14,
    marginTop: 10,
    fontWeight: '600',
  },
  footer: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#222',
    width: '100%',
    alignItems: 'center',
  },
  footerText: {
    color: '#444',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});