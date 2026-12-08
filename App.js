import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts,
} from '@expo-google-fonts/poppins';

// Tambah jenis konversi baru cukup satu baris pada KONVERSI.
const KONVERSI = [
  {
    id: 'km-mil',
    label: 'Jarak',
    satuanAsal: 'km',
    satuanTujuan: 'mil',
    maju: (x) => x * 0.621371,
    balik: (x) => x / 0.621371,
    icon: '📍',
  },
  {
    id: 'kg-lb',
    label: 'Berat',
    satuanAsal: 'kg',
    satuanTujuan: 'lb',
    maju: (x) => x * 2.20462,
    balik: (x) => x / 2.20462,
    icon: '⚖️',
  },
  {
    id: 'c-f',
    label: 'Suhu',
    satuanAsal: '°C',
    satuanTujuan: '°F',
    maju: (x) => (x * 9) / 5 + 32,
    balik: (x) => ((x - 32) * 5) / 9,
    icon: '🌡️',
  },
  {
    id: 'm-ft',
    label: 'Panjang',
    satuanAsal: 'm',
    satuanTujuan: 'ft',
    maju: (x) => x * 3.28084,
    balik: (x) => x / 3.28084,
    icon: '📏',
  },
  {
    id: 'l-gal',
    label: 'Volume',
    satuanAsal: 'L',
    satuanTujuan: 'gal',
    maju: (x) => x * 0.264172,
    balik: (x) => x / 0.264172,
    icon: '🧃',
  },
];

const pink = '#FF90BB';
const pinkSoft = '#FFD5E5';
const blueBg = '#E7F4FF';
const blueCard = '#F2FAFF';
const blueAccent = '#80B8E8';
const textMain = '#264067';

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [dibalik, setDibalik] = useState(false);
  const [isSwapHovered, setIsSwapHovered] = useState(false);
  const { width } = useWindowDimensions();
  const isCompact = width < 640;

  const swapSpin = useRef(new Animated.Value(0)).current;
  const popScale = useRef(new Animated.Value(0.94)).current;
  const sparkleOpacity = useRef(new Animated.Value(0)).current;

  const angkaBersih = angka.trim();
  const polaAngka = /^-?\d*([.,]\d*)?$/;
  const validFormat = angkaBersih === '' || polaAngka.test(angkaBersih);

  const nilai = Number.parseFloat(angkaBersih.replace(',', '.'));
  const invalidNumber = angkaBersih !== '' && !Number.isFinite(nilai);
  const showError = angkaBersih === '' || !validFormat || invalidNumber;

  const satuanAsalAktif = dibalik ? pilihan.satuanTujuan : pilihan.satuanAsal;
  const satuanTujuanAktif = dibalik ? pilihan.satuanAsal : pilihan.satuanTujuan;

  const hasilAngka = useMemo(() => {
    if (showError) return null;
    const fn = dibalik ? pilihan.balik : pilihan.maju;
    return fn(nilai);
  }, [dibalik, nilai, pilihan, showError]);

  const errorMessage = useMemo(() => {
    if (angkaBersih === '') return 'Masukkan angka dulu, ya!';
    if (!validFormat) return 'Hanya angka yang boleh dimasukkan.';
    if (invalidNumber) return 'Nilai tidak valid. Coba angka lain.';
    return '';
  }, [angkaBersih, invalidNumber, validFormat]);

  useEffect(() => {
    if (hasilAngka === null) return;

    popScale.setValue(0.94);
    sparkleOpacity.setValue(0);

    Animated.parallel([
      Animated.spring(popScale, {
        toValue: 1,
        damping: 9,
        stiffness: 150,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(sparkleOpacity, {
          toValue: 1,
          duration: 180,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(sparkleOpacity, {
          toValue: 0,
          duration: 500,
          easing: Easing.in(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [hasilAngka, popScale, sparkleOpacity]);

  if (!fontsLoaded) return null;

  const onSwap = () => {
    Animated.sequence([
      Animated.timing(swapSpin, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(swapSpin, {
        toValue: 0,
        duration: 0,
        useNativeDriver: true,
      }),
    ]).start();

    setDibalik((prev) => !prev);
  };

  const rotate = swapSpin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const hasilText =
    hasilAngka === null
      ? '-'
      : `${hasilAngka.toLocaleString('id-ID', { maximumFractionDigits: 4 })} ${satuanTujuanAktif}`;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.stickerTopLeft}>🎀</Text>
        <Text style={styles.stickerTopRight}>☁️</Text>
        <Text style={styles.stickerBottomLeft}>🦋</Text>
        <Text style={styles.stickerBottomRight}>🌸</Text>

        <View style={[styles.card, isCompact && styles.cardCompact]}>
          <Text style={styles.title}>Pastel Unit Converter</Text>
          <Text style={styles.subtitle}>Konversi cepat dengan gaya kawaii yang lembut dan rapi ✨</Text>

          <View style={styles.optionWrap}>
            {KONVERSI.map((item) => {
              const aktif = pilihan.id === item.id;
              return (
                <Pressable
                  key={item.id}
                  style={[styles.choiceButton, aktif && styles.choiceButtonActive]}
                  onPress={() => {
                    setPilihan(item);
                    setDibalik(false);
                  }}
                >
                  <Text style={styles.choiceIcon}>{item.icon}</Text>
                  <Text style={[styles.choiceText, aktif && styles.choiceTextActive]}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.unitRow, isCompact && styles.unitRowCompact]}>
            <View style={styles.unitBox}>
              <Text style={styles.unitLabel}>Satuan Asal</Text>
              <Text style={styles.unitValue}>{satuanAsalAktif}</Text>
            </View>

            <Pressable
              style={[styles.swapButton, isSwapHovered && styles.swapButtonHover]}
              onPress={onSwap}
              onHoverIn={() => setIsSwapHovered(true)}
              onHoverOut={() => setIsSwapHovered(false)}
            >
              <Animated.Text style={[styles.swapIcon, { transform: [{ rotate }] }]}>🔁</Animated.Text>
              <Text style={styles.swapText}>Tukar Arah</Text>
            </Pressable>

            <View style={styles.unitBox}>
              <Text style={styles.unitLabel}>Satuan Tujuan</Text>
              <Text style={styles.unitValue}>{satuanTujuanAktif}</Text>
            </View>
          </View>

          <Text style={styles.label}>Masukkan nilai ({satuanAsalAktif})</Text>
          <TextInput
            style={[
              styles.input,
              !showError && angkaBersih !== '' && styles.inputSuccess,
              showError && angkaBersih !== '' && styles.inputError,
            ]}
            value={angka}
            onChangeText={setAngka}
            keyboardType="decimal-pad"
            placeholder="Contoh: 10"
            placeholderTextColor="#8EA1C6"
          />

          {showError && <Text style={styles.errorText}>⚠️ {errorMessage}</Text>}

          <Animated.View style={[styles.resultCard, { transform: [{ scale: popScale }] }]}>
            <Text style={styles.resultLabel}>Hasil Konversi</Text>
            <Text style={styles.resultValue}>{hasilText}</Text>
            {hasilAngka !== null && <Text style={styles.microcopy}>Yay! Konversi berhasil! 💗</Text>}
            <Animated.Text style={[styles.sparkle, { opacity: sparkleOpacity }]}>✨✨</Animated.Text>
          </Animated.View>

          <Pressable style={styles.clearButton} onPress={() => setAngka('')}>
            <Text style={styles.clearText}>Hapus Nilai</Text>
          </Pressable>

          <Text style={styles.character}>ʕ•ᴥ•ʔ  ฅ^•ﻌ•^ฅ  ૮₍ ˶ᵔ ᵕ ᵔ˶ ₎ა</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: blueBg,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 36,
  },
  card: {
    width: '100%',
    maxWidth: 760,
    backgroundColor: blueCard,
    borderRadius: 28,
    padding: 22,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#8AAFD4',
    shadowOpacity: 0.24,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 7 },
    elevation: 5,
    overflow: 'hidden',
  },
  cardCompact: {
    padding: 16,
  },
  title: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 30,
    color: pink,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
    color: textMain,
    textAlign: 'center',
    marginBottom: 18,
  },
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    marginBottom: 18,
  },
  choiceButton: {
    minWidth: 110,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8ECFF',
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  choiceButtonActive: {
    backgroundColor: pinkSoft,
    borderColor: pink,
  },
  choiceIcon: {
    fontSize: 16,
    marginBottom: 2,
  },
  choiceText: {
    fontFamily: 'Poppins_600SemiBold',
    color: textMain,
    fontSize: 13,
  },
  choiceTextActive: {
    color: '#A94074',
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  unitRowCompact: {
    flexDirection: 'column',
  },
  unitBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D9E9F8',
  },
  unitLabel: {
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    color: '#5D7CA2',
  },
  unitValue: {
    fontFamily: 'Poppins_700Bold',
    fontSize: 24,
    color: textMain,
    marginTop: 2,
  },
  swapButton: {
    borderRadius: 999,
    backgroundColor: pink,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF8DB9',
    shadowOpacity: 0.26,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  swapButtonHover: {
    backgroundColor: '#FF79AD',
  },
  swapIcon: {
    fontSize: 18,
    marginBottom: 1,
  },
  swapText: {
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    fontSize: 12,
  },
  label: {
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 13,
    color: textMain,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#D4E7FA',
    color: textMain,
    fontFamily: 'Poppins_500Medium',
    fontSize: 22,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginBottom: 8,
  },
  inputSuccess: {
    borderColor: blueAccent,
  },
  inputError: {
    borderColor: '#F07A97',
    backgroundColor: '#FFF6F8',
  },
  errorText: {
    fontFamily: 'Poppins_500Medium',
    color: '#C43863',
    marginBottom: 10,
    fontSize: 12,
  },
  resultCard: {
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: pinkSoft,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  resultLabel: {
    fontFamily: 'Poppins_500Medium',
    color: '#6A83A6',
    fontSize: 13,
  },
  resultValue: {
    fontFamily: 'Poppins_700Bold',
    color: textMain,
    fontSize: 34,
    textAlign: 'center',
    marginTop: 4,
  },
  microcopy: {
    fontFamily: 'Poppins_500Medium',
    color: '#C84478',
    fontSize: 13,
    marginTop: 7,
  },
  sparkle: {
    position: 'absolute',
    top: 8,
    right: 12,
    fontSize: 18,
  },
  clearButton: {
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: pink,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  clearText: {
    fontFamily: 'Poppins_600SemiBold',
    color: '#C64579',
    fontSize: 13,
  },
  character: {
    textAlign: 'center',
    marginTop: 14,
    color: '#6E8FB6',
    fontSize: 15,
    fontFamily: 'Poppins_500Medium',
  },
  stickerTopLeft: {
    position: 'absolute',
    top: 24,
    left: 18,
    fontSize: 22,
  },
  stickerTopRight: {
    position: 'absolute',
    top: 28,
    right: 22,
    fontSize: 20,
  },
  stickerBottomLeft: {
    position: 'absolute',
    bottom: 30,
    left: 24,
    fontSize: 20,
  },
  stickerBottomRight: {
    position: 'absolute',
    bottom: 34,
    right: 22,
    fontSize: 20,
  },
});
