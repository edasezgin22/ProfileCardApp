import { View, Text, StyleSheet, Pressable, useWindowDimensions, FlatList } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADII, FONTS } from '../theme';

// --- BONUS 5: Birden Fazla Profil Verisi [cite: 476-477] ---
const PROFILES = [
  {
    id: '1',
    name: 'Eda Nur Sezgin',
    role: 'Mobil Geliştirici',
    location: 'İstanbul, Türkiye',
    bio: 'React Native ile harika arayüzler tasarlayan bir yazılım mühendisi.',
  },
  {
    id: '2',
    name: 'Can Yılmaz',
    role: 'UI/UX Tasarımcı',
    location: 'İzmir, Türkiye',
    bio: 'Minimalist tasarımlar ve kullanıcı deneyimi uzmanı.',
  },
  {
    id: '3',
    name: 'Zeynep Kaya',
    role: 'Backend Developer',
    location: 'Ankara, Türkiye',
    bio: 'Node.js ve veritabanı mimarisi üzerine çalışıyor.',
  },
];

// --- AKILLI KART BİLEŞENİ ---
const ProfileCard = ({ data, isLargeScreen, currentTheme }) => {
  // BONUS 1 ve 3: Kartın kendi state'leri (Takip ve Genişletme) [cite: 466, 472]
  const [isFollowing, setIsFollowing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <Pressable 
      onPress={() => setExpanded(!expanded)} // Karta basınca genişlet/daralt
      style={[
        styles.card,
        { 
          backgroundColor: currentTheme.card,
          // Listede genişlik ayarı
          width: isLargeScreen ? '60%' : '90%', 
          alignSelf: 'center',
          padding: isLargeScreen ? SPACING.xl : SPACING.lg
        }
      ]}
    >
      <View style={styles.cardHeader}>
        <Ionicons name="person-circle-outline" size={isLargeScreen ? 80 : 60} color={currentTheme.text} />
        
        <View style={styles.headerText}>
          <Text style={[styles.name, { color: currentTheme.text }]}>{data.name}</Text>
          <Text style={[styles.role, { color: currentTheme.text }]}>{data.role}</Text>
        </View>
      </View>

      {/* BONUS 2 ve 3: Genişletilince Görünen Ek Bilgiler [cite: 468-471] */}
      {expanded && (
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Ionicons name="location-sharp" size={18} color={currentTheme.text} />
            <Text style={[styles.detailText, { color: currentTheme.text }]}>{data.location}</Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="information-circle" size={18} color={currentTheme.text} />
            <Text style={[styles.detailText, { color: currentTheme.text }]}>{data.bio}</Text>
          </View>
        </View>
      )}

      {/* Butonlar Alanı */}
      <View style={styles.buttonsContainer}>
        
        {/* BONUS 1: Takip Et Butonu (Duruma göre stil değişir) [cite: 465-467] */}
        <Pressable
          style={[
            styles.actionButton,
            // Takip ediliyorsa buton rengi değişir
            { backgroundColor: isFollowing ? currentTheme.text : '#3498db' }
          ]}
          onPress={() => setIsFollowing(!isFollowing)}
        >
          <Text style={[
            styles.buttonText, 
            { color: isFollowing ? currentTheme.bg : '#fff' }
          ]}>
            {isFollowing ? 'Takip Ediliyor' : 'Takip Et'}
          </Text>
        </Pressable>

        {/* Beğen Butonu */}
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            { backgroundColor: pressed ? '#e63946' : '#ff6b6b', marginLeft: 10 }
          ]}
          onPress={() => console.log(`${data.name} beğenildi!`)}
        >
          <Ionicons name="heart" size={18} color="#fff" />
          <Text style={styles.buttonText}>Beğen</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

// --- ANA EKRAN ---
export default function ProfileScreen() {
  const [theme, setTheme] = useState('light');
  const currentTheme = COLORS[theme];
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 500;

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.bg }]}>
      
      {/* Header ve Tema Butonu */}
      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: currentTheme.text }]}>Keşfet</Text>
        <Pressable onPress={toggleTheme} style={styles.themeToggle}>
          <Ionicons name={theme === 'light' ? 'moon' : 'sunny'} size={24} color={currentTheme.text} />
        </Pressable>
      </View>

      {/* BONUS 5: Liste Yapısı [cite: 477] */}
      <FlatList
        data={PROFILES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProfileCard 
            data={item} 
            isLargeScreen={isLargeScreen} 
            currentTheme={currentTheme} 
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        style={{ width: '100%' }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  screenHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, marginBottom: 10,
  },
  screenTitle: { fontFamily: FONTS.bold, fontSize: 28 },
  themeToggle: { padding: SPACING.sm },
  
  // Kart Stilleri
  card: {
    borderRadius: RADII.md,
    marginVertical: 10,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center' },
  headerText: { marginLeft: SPACING.md, flex: 1 },
  name: { fontFamily: FONTS.bold, fontSize: 20 },
  role: { fontFamily: FONTS.regular, fontSize: 14, opacity: 0.6 },
  
  // Detay Stilleri
  detailsContainer: {
    marginTop: SPACING.md, paddingTop: SPACING.sm,
    borderTopWidth: 1, borderTopColor: '#eee',
  },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  detailText: { fontFamily: FONTS.regular, fontSize: 14, marginLeft: 8 },

  // Buton Stilleri
  buttonsContainer: { flexDirection: 'row', marginTop: SPACING.md },
  actionButton: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 10, borderRadius: 20,
  },
  buttonText: { fontFamily: FONTS.bold, fontSize: 14, color: '#fff', marginLeft: 5 },
});