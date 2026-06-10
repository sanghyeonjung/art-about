import { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { signUp } from '../../src/services';
import { saveOnboardingData } from '../../src/services/user.service';
import { Colors } from '../../src/constants/colors';
import type { OnboardingData } from '../../src/types';
import Step0Credentials from '../../src/components/onboarding/Step0Credentials';
import Step1Nickname from '../../src/components/onboarding/Step1Nickname';
import Step2AgeGroup from '../../src/components/onboarding/Step2AgeGroup';
import Step3ArtBackground from '../../src/components/onboarding/Step3ArtBackground';
import Step4MuseumFrequency from '../../src/components/onboarding/Step4MuseumFrequency';
import Step5AppPurpose from '../../src/components/onboarding/Step5AppPurpose';

const TOTAL = 6;

export default function RegisterScreen() {
  const [step, setStep] = useState(1);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [data, setData] = useState<Partial<OnboardingData>>({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const fade = (action: () => void) => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      action();
      Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    });
  };

  const goBack = () => {
    if (step === 1) {
      router.back();
      return;
    }
    fade(() => setStep((s) => s - 1));
  };

  const handleCredentials = (email: string, password: string) => {
    fade(() => {
      setCredentials({ email, password });
      setStep(2);
    });
  };

  const advance = <K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) => {
    fade(() => {
      setData((d) => ({ ...d, [key]: value }));
      setStep((s) => s + 1);
    });
  };

  const complete = async (appPurpose: OnboardingData['appPurpose']) => {
    const finalData = { ...data, appPurpose } as OnboardingData;
    setLoading(true);
    try {
      const result = await signUp(credentials.email, credentials.password);
      await saveOnboardingData(result.user.uid, finalData);
      router.replace('/(tabs)/home');
    } catch (e: any) {
      const msg =
        e.code === 'auth/email-already-in-use'
          ? '이미 사용 중인 이메일이에요.'
          : e.code === 'auth/invalid-email'
            ? '유효하지 않은 이메일이에요.'
            : '회원가입에 실패했어요. 다시 시도해 주세요.';
      setToast(msg);
      setTimeout(() => setToast(null), 3000);
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step0Credentials onNext={handleCredentials} />;
      case 2:
        return <Step1Nickname onNext={(v) => advance('nickname', v)} />;
      case 3:
        return <Step2AgeGroup onNext={(v) => advance('ageGroup', v)} />;
      case 4:
        return <Step3ArtBackground onNext={(v) => advance('artBackground', v)} />;
      case 5:
        return <Step4MuseumFrequency onNext={(v) => advance('museumFrequency', v)} />;
      case 6:
        return <Step5AppPurpose onNext={complete} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={goBack} activeOpacity={0.7}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.stepLabel}>
            {step} / {TOTAL}
          </Text>
        </View>
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          {renderStep()}
        </Animated.View>
      </KeyboardAvoidingView>
      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator color={Colors.accent} size="large" />
        </View>
      )}
      {toast !== null && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  back: { fontSize: 24, color: Colors.text },
  stepLabel: { fontSize: 14, color: Colors.sub },
  content: { flex: 1, paddingHorizontal: 24 },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(14,14,16,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toast: {
    position: 'absolute',
    bottom: 48,
    left: 24,
    right: 24,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  toastText: { color: Colors.text, fontSize: 14 },
});
