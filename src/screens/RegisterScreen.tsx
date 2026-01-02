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
import styles from '../styles/register.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'RegisterScreen'>;

const RegisterScreen: React.FC<Props> = ({ route }) => {
  const { inviteCode: routeInviteCode } = route.params || {};

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [inviteCode, setInviteCode] = useState<string>(routeInviteCode || '');

  const validInviteCodes: string[] = ['PNT12345'];

  useEffect(() => {
    if (!inviteCode) return;

    if (validInviteCodes.includes(inviteCode)) {
      ToastAndroid.show('You are eligible for $50 reward!', ToastAndroid.LONG);
    } else {
      ToastAndroid.show(
        `Invalid referral code: ${inviteCode}`,
        ToastAndroid.LONG,
      );
    }
  }, [inviteCode]);

  const handleRegister = (): void => {
    if (validInviteCodes.includes(inviteCode)) {
      ToastAndroid.show('You are eligible for $50 reward!', ToastAndroid.LONG);
    }

    Alert.alert(
      'Registering with:',
      JSON.stringify({ name, email, password, inviteCode }, null, 2),
    );
  };

  return (
    <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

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
