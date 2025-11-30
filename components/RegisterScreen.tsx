import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import CustomInput from './CustomInput'; 

const RegisterScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');

  const onRegisterPress = () => {
    if (password !== passwordRepeat) {
      Alert.alert('Hata', 'Şifreler uyuşmuyor!'); 
      return;
    }
    console.log('Kayıt başarılı', { email, password });
    Alert.alert('Başarılı', 'Kayıt işlemi tamamlandı.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kayıt Ol</Text>
      <View style={styles.form}>
        <CustomInput 
            placeholder="E-posta" 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address" 
        />
        <CustomInput 
            placeholder="Şifre" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
        />
        <CustomInput 
            placeholder="Şifre Tekrar" 
            value={passwordRepeat} 
            onChangeText={setPasswordRepeat} 
            secureTextEntry 
        />

        <TouchableOpacity style={styles.button} onPress={onRegisterPress}>
          <Text style={styles.buttonText}>Kayıt Ol</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 24 },
  form: { width: '100%' },
  button: { marginTop: 12, height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', backgroundColor: '#28a745' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default RegisterScreen;