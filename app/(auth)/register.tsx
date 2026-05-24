import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { signUp } from '../../src/services';

const C = {
  BG: '#25253A',
  INPUT_BG: '#1E1E30',
  TEXT_PRIMARY: '#FFFFFF',
  TEXT_SECONDARY: '#9090A8',
  TEXT_PLACEHOLDER: '#606078',
  BUTTON_PRIMARY: '#4A4A6A',
};

export default function RegisterScreen() {
  const { role } = useLocalSearchParams<{ role: 'artist' | 'collector' }>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const subtitle =
    role === 'artist'
      ? '작가로서의 여정을 위해\n몇 가지 정보가 필요해요.'
      : '컬렉터로서의 여정을 위해\n몇 가지 정보가 필요해요.';

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleRegister = async () => {
    if (!email || !password || !displayName) {
      showToast('모든 항목을 입력해주세요.');
      return;
    }
    if (password.length < 8) {
      showToast('비밀번호는 8자 이상이어야 해요.');
      return;
    }

    try {
      setLoading(true);
      await signUp(email, password);
      router.replace('/(tabs)/home');
    } catch (e: any) {
      const msg =
        e.code === 'auth/email-already-in-use'
          ? '이미 사용 중인 이메일이에요.'
          : e.code === 'auth/invalid-email'
            ? '유효하지 않은 이메일 형식이에요.'
            : '회원가입에 실패했어요. 다시 시도해주세요.';
      showToast(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.inner}>
          <TouchableOpacity style={styles.back} onPress={() => router.back()} activeOpacity={0.8}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <Text style={styles.title}>ArtAbout을 시작해볼까요?</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.fields}>
            <View style={styles.field}>
              <Text style={styles.label}>이메일</Text>
              <TextInput
                style={styles.input}
                placeholder="art@example.com"
                placeholderTextColor={C.TEXT_PLACEHOLDER}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>비밀번호</Text>
              <TextInput
                style={styles.input}
                placeholder="영문, 숫자 포함 8자 이상"
                placeholderTextColor={C.TEXT_PLACEHOLDER}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>활동명</Text>
              <TextInput
                style={styles.input}
                placeholder="어떤 이름으로 활동하실 건가요?"
                placeholderTextColor={C.TEXT_PLACEHOLDER}
                value={displayName}
                onChangeText={setDisplayName}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            activeOpacity={0.8}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>계속하기</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {toast !== null && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.BG },
  flex: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 24, paddingTop: 16 },
  back: { marginBottom: 24 },
  backText: { fontSize: 24, color: C.TEXT_PRIMARY },
  title: { fontSize: 26, fontWeight: 'bold', color: C.TEXT_PRIMARY, marginBottom: 12 },
  subtitle: { fontSize: 15, color: C.TEXT_SECONDARY, lineHeight: 22, marginBottom: 36 },
  fields: { gap: 20, marginBottom: 36 },
  field: { gap: 8 },
  label: { fontSize: 14, color: C.TEXT_SECONDARY },
  input: {
    backgroundColor: C.INPUT_BG,
    borderRadius: 12,
    padding: 16,
    color: C.TEXT_PRIMARY,
    fontSize: 15,
  },
  button: {
    backgroundColor: C.BUTTON_PRIMARY,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: { color: C.TEXT_PRIMARY, fontSize: 16, fontWeight: '600' },
  toast: {
    position: 'absolute',
    bottom: 48,
    left: 24,
    right: 24,
    backgroundColor: '#333350',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  toastText: { color: C.TEXT_PRIMARY, fontSize: 14 },
});
