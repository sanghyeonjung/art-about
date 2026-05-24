import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';

const C = {
  BG: '#25253A',
  CARD_BG: '#2E2E45',
  CARD_BORDER: '#3A3A55',
  TEXT_PRIMARY: '#FFFFFF',
  TEXT_SECONDARY: '#9090A8',
  ICON_PURPLE: '#6B5CE7',
  ICON_GREEN: '#2ECC71',
};

export default function RoleSelectScreen() {
  const handleSelect = (role: 'artist' | 'collector') => {
    router.push({ pathname: '/(auth)/register', params: { role } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.logo}>ArtAbout</Text>
        <Text style={styles.title}>예술이 일상이 되는 곳,{'\n'}어떤 여정을 시작할까요?</Text>

        <View style={styles.cards}>
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => handleSelect('artist')}
          >
            <View style={[styles.iconBg, { backgroundColor: C.ICON_PURPLE }]}>
              <Text style={styles.iconEmoji}>🎨</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>작가로 시작</Text>
              <Text style={styles.cardDesc}>
                나만의 캔버스를 세상에 펼쳐보세요.{'\n'}작품을 전시하고 새로운 팬을 만날 수 있어요.
              </Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => handleSelect('collector')}
          >
            <View style={[styles.iconBg, { backgroundColor: C.ICON_GREEN }]}>
              <Text style={styles.iconEmoji}>✨</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>컬렉터로 시작</Text>
              <Text style={styles.cardDesc}>
                마음에 드는 조각들을 모아보세요.{'\n'}작품을 감상하며 나만의 취향을 발견할 수
                있어요.
              </Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.hint}>선택한 역할은 나중에도 프로필에서 변경할 수 있어요.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.BG,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  logo: {
    fontStyle: 'italic',
    fontSize: 22,
    color: C.TEXT_PRIMARY,
    fontWeight: '700',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: C.TEXT_PRIMARY,
    lineHeight: 38,
    marginBottom: 40,
  },
  cards: {
    flex: 1,
    gap: 16,
  },
  card: {
    backgroundColor: C.CARD_BG,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.CARD_BORDER,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBg: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 24,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: C.TEXT_PRIMARY,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: C.TEXT_SECONDARY,
    lineHeight: 20,
  },
  arrow: {
    fontSize: 18,
    color: C.TEXT_SECONDARY,
  },
  hint: {
    textAlign: 'center',
    color: C.TEXT_SECONDARY,
    fontSize: 13,
    paddingVertical: 24,
  },
});
