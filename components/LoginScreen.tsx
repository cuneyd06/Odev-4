import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomInput from './CustomInput';
import { useNavigation } from '@react-navigation/native'; 

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const navigation = useNavigation<any>();

  const onLoginPress = () => {
    console.log('Giriş bilgileri:', { email, password });
    navigation.navigate('Home');
  };

  const onRegisterPress = () => {
    navigation.navigate('Register');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      <View style={styles.form}>
        <CustomInput
          placeholder="E-posta"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <CustomInput
          placeholder="Şifre"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={onLoginPress}>
          <Text style={styles.buttonText}>Giriş Yap</Text>
        </TouchableOpacity>


        <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={onRegisterPress}>
          <Text style={styles.registerButtonText}>Kayıt Ol</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 24 },
  form: { width: '100%', maxWidth: 420, alignSelf: 'center' },
  button: {
    marginTop: 12, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', backgroundColor: '#007AFF',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  registerButton: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#007AFF', marginTop: 10 },
  registerButtonText: { color: '#007AFF', fontSize: 16, fontWeight: '600' },
});

export default LoginScreen;