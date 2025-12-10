import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';

// Very simple in‑memory "dictionary" of usernames and passwords
// In a real app you would never store passwords like this.
const USERS = {
  admin: '1234',
  demo: 'password',
};

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const expectedPassword = USERS[username.trim()];

    if (expectedPassword && expectedPassword === password) {
      setError('');
      onLogin(username.trim());
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <View style={styles.loginBackground}>
      <View style={styles.loginOverlay} />
      <View style={styles.loginContainer}>
        <Text style={styles.appName}>MyQuizer</Text>
        <Text style={styles.loginSubtitle}>Sign in to start your quiz journey</Text>

        <View style={styles.loginCard}>
          <Text style={styles.loginTitle}>Welcome back</Text>

          <Text style={styles.inputLabel}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="admin or demo"
            placeholderTextColor="#9ca3af"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin} activeOpacity={0.9}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <Text style={styles.hintText}>Try: admin / 1234 or demo / password</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  loginBackground: {
    flex: 1,
    backgroundColor: '#0f172a', // dark blue background
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.3,
  },
  loginContainer: {
    width: '100%',
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#e5e7eb',
    marginBottom: 8,
    letterSpacing: 1.5,
  },
  loginSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 24,
  },
  loginCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'rgba(15,23,42,0.9)',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 30,
    elevation: 20,
  },
  loginTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#e5e7eb',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#020617',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#e5e7eb',
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  loginButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  loginButtonText: {
    color: '#f9fafb',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  errorText: {
    color: '#f97316',
    marginTop: 8,
    fontSize: 12,
  },
  hintText: {
    marginTop: 12,
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
});
