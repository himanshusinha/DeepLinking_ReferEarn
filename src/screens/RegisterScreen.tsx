import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  ToastAndroid,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { RootStackParamList } from '../../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import styles from '../styles/Register.Styles';

type Props = NativeStackScreenProps<RootStackParamList, 'RegisterScreen'>;

const RegisterScreen: React.FC<Props> = ({ route }) => {
  const routeInviteCode = route.params?.inviteCode ?? '';
  console.log(routeInviteCode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState(routeInviteCode);
  const validInviteCodes = ['PNT12345'];

  useEffect(() => {
    if (!inviteCode) return;

    if (validInviteCodes.includes(inviteCode)) {
      ToastAndroid.show('🎉 Referral applied! You get ₹50', ToastAndroid.LONG);
    } else {
      ToastAndroid.show(
        `Invalid referral code: ${inviteCode}`,
        ToastAndroid.LONG,
      );
    }
  }, [inviteCode]);

  const handleRegister = (): void => {
    Alert.alert(
      'Registering user',
      JSON.stringify({ name, email, password, inviteCode }, null, 2),
    );
  };

  return (
    <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      <View style={styles.titleBox}>
        <Text style={styles.title}>SIGN UP</Text>
      </View>

      <Image source={require('../assets/login.png')} style={styles.image} />

      <TextInput
        placeholder="Name"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TextInput
        placeholder="Invite Code"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={inviteCode}
        onChangeText={setInviteCode}
        editable={!routeInviteCode}
      />

      <TouchableOpacity style={styles.loginButton} onPress={handleRegister}>
        <Text style={styles.loginButtonText}>Register</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default RegisterScreen;
