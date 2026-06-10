import { View, ActivityIndicator } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/hooks/useAuthStore';
import { Colors } from '../src/constants/colors';

export default function Index() {
  const { user, initialized } = useAuthStore();

  if (!initialized) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors.bg,
        }}
      >
        <ActivityIndicator color={Colors.accent} size="large" />
      </View>
    );
  }

  if (user && !user.isAnonymous) return <Redirect href="/(tabs)/home" />;
  return <Redirect href="/(auth)/entry" />;
}
