import React, { FC } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Share,
  StatusBar,
  ImageSourcePropType,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SendHorizonal } from 'lucide-react-native';
import styles from '../styles/ReferAndEarn.Styles';

const ReferAndEarn: FC = () => {
  const inviteCode = 'PNT12345';

  const shareLink = `https://pntstore.in/refer/RegisterScreen/${inviteCode}`;

  const handleInvite = async (): Promise<void> => {
    try {
      await Share.share({
        message: shareLink,
      });
    } catch (error) {
      console.error('Error sharing invite link:', error);
    }
  };

  const referImage: ImageSourcePropType = require('../assets/refer-earn.png');

  return (
    <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      <View style={styles.titleBox}>
        <Text style={styles.title}>REFER & EARN</Text>
      </View>

      <Image source={referImage} style={styles.image} />

      <View style={styles.inviteBox}>
        <Text style={styles.inviteTitle}>Referral Code</Text>
        <Text style={styles.inviteCode}>{inviteCode}</Text>
      </View>

      <Text style={styles.subtitle}>
        Invite your friends and earn rewards when they sign up!
      </Text>

      <TouchableOpacity style={styles.inviteButton} onPress={handleInvite}>
        <Text style={styles.inviteButtonText}>Invite Now</Text>
        <SendHorizonal
          size={20}
          stroke="#fff"
          strokeWidth={2}
          style={{ marginLeft: 5 }}
        />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default ReferAndEarn;
