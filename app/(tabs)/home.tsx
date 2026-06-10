import { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../src/constants/colors';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

type Artwork = {
  id: string;
  title: string;
  artist: string;
  question: string;
  imageUrl: string;
  likeCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
};

const ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: '여름의 들판',
    artist: '한지욱',
    question: '쉴 새 없이 달려온 하루, 잠깐 이 들판에 누워볼래요?',
    imageUrl: 'https://picsum.photos/seed/101/800/1000',
    likeCount: 1240,
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '2',
    title: '물 위의 오후',
    artist: '박서형',
    question: '당신도, 시간을 잊고 무언가에 잠겨 본 적 있나요?',
    imageUrl: 'https://picsum.photos/seed/202/800/1000',
    likeCount: 3872,
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: '3',
    title: '해질 무렵의 마을',
    artist: '김도아',
    question: '당신도, 익숙한 골목길을 문득 다시 본 적 있나요?',
    imageUrl: 'https://picsum.photos/seed/303/800/1000',
    likeCount: 2541,
    isLiked: false,
    isBookmarked: false,
  },
];

type CardProps = {
  item: Artwork;
  topInset: number;
  onLike: (id: string) => void;
  onBookmark: (id: string) => void;
};

function ArtworkCard({ item, topInset, onLike, onBookmark }: CardProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const lastTapRef = useRef(0);

  const handleImagePress = () => {
    if (imageError) return;
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      onLike(item.id);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  return (
    <View style={styles.card}>
      <View style={{ height: topInset + 60 }} />
      <TouchableOpacity activeOpacity={1} onPress={handleImagePress} style={styles.imageContainer}>
        {!imageError && (
          <Image
            key={retryKey}
            source={{ uri: item.imageUrl }}
            style={styles.image}
            resizeMode="cover"
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageLoading(false);
              setImageError(true);
            }}
          />
        )}
        {imageLoading && !imageError && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={Colors.sub} />
          </View>
        )}
        {imageError && (
          <View style={styles.errorOverlay}>
            <Ionicons name="image-outline" size={36} color={Colors.sub} />
            <TouchableOpacity
              onPress={() => {
                setImageError(false);
                setImageLoading(true);
                setRetryKey((k) => k + 1);
              }}
            >
              <Text style={styles.retryText}>다시 시도</Text>
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.actionButtons} pointerEvents="box-none">
          <View style={styles.actionItem}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => onLike(item.id)}
            >
              <Ionicons
                name={item.isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={item.isLiked ? Colors.accent : Colors.text}
              />
            </TouchableOpacity>
            <Text style={styles.actionCount}>{item.likeCount.toLocaleString()}</Text>
          </View>
          <View style={styles.actionItem}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => onBookmark(item.id)}
            >
              <Ionicons
                name={item.isBookmarked ? 'bookmark' : 'bookmark-outline'}
                size={28}
                color={item.isBookmarked ? Colors.accent : Colors.text}
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.infoArea}>
        <Text style={styles.question}>{item.question}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.artist}>{item.artist}</Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [artworks, setArtworks] = useState<Artwork[]>(ARTWORKS);

  const handleLike = useCallback((id: string) => {
    setArtworks((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, isLiked: !a.isLiked, likeCount: a.isLiked ? a.likeCount - 1 : a.likeCount + 1 }
          : a
      )
    );
  }, []);

  const handleBookmark = useCallback((id: string) => {
    setArtworks((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isBookmarked: !a.isBookmarked } : a))
    );
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={artworks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ArtworkCard
            item={item}
            topInset={insets.top}
            onLike={handleLike}
            onBookmark={handleBookmark}
          />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        getItemLayout={(_data, index) => ({ length: SCREEN_H, offset: SCREEN_H * index, index })}
      />
      <View style={[styles.logoWrapper, { top: insets.top + 12 }]} pointerEvents="none">
        <Text style={styles.logo}>ArtAbout</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  card: { width: SCREEN_W, height: SCREEN_H },
  imageContainer: {
    flex: 1,
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: Colors.card,
  },
  image: { width: '100%', height: '100%' },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
  },
  errorOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: Colors.card,
  },
  retryText: { fontSize: 14, color: Colors.sub },
  actionButtons: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    alignItems: 'center',
    gap: 20,
  },
  actionItem: { alignItems: 'center', gap: 4 },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(26,26,26,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCount: { fontSize: 12, color: Colors.text, fontWeight: '500' },
  infoArea: { paddingHorizontal: 16, paddingTop: 16 },
  question: { fontSize: 16, color: Colors.text, lineHeight: 24 },
  title: { fontSize: 18, fontWeight: 'bold', color: Colors.text, marginTop: 12 },
  artist: { fontSize: 13, color: Colors.sub, marginTop: 4 },
  logoWrapper: { position: 'absolute', left: 16 },
  logo: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
});
