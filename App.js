import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, Modal, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GIFT_CATEGORIES = {
  Popular: [
    { id: 'p1', icon: '🌹', name: 'Gulab', coins: 10 },
    { id: 'p2', icon: '☕', name: 'Chai', coins: 20 },
    { id: 'p3', icon: '❤️', name: 'Dil', coins: 50 },
    { id: 'p4', icon: '🍫', name: 'Chocolate', coins: 99 },
    { id: 'p5', icon: '💍', name: 'Anguthi', coins: 199 },
    { id: 'p6', icon: '🎂', name: 'Cake', coins: 299 },
    { id: 'p7', icon: '💐', name: 'Bouquet', coins: 499 },
    { id: 'p8', icon: '🧸', name: 'Teddy', coins: 599 },
  ],
  Punjabi: [
    { id: 'pj1', icon: '🥛', name: 'Patiala Lassi', coins: 30 },
    { id: 'pj2', icon: '🥁', name: 'Punjabi Dhol', coins: 150 },
    { id: 'pj3', icon: '🎶', name: 'Tumbi', coins: 250 },
    { id: 'pj4', icon: '🚜', name: 'Ford 3600', coins: 1000 },
    { id: 'pj5', icon: '🏍️', name: 'Bullet 350', coins: 2500 },
    { id: 'pj6', icon: '🦁', name: 'Sher Punjab', coins: 5000 },
    { id: 'pj7', icon: '👑', name: 'Maharaja Taj', coins: 10000 },
    { id: 'pj8', icon: '🚁', name: 'Helicopter', coins: 25000 },
  ],
  Stickers: [
    { id: 'st1', icon: '🙏', name: 'Sat Sri Akal', coins: 0 },
    { id: 'st2', icon: '🔥', name: 'Chak De Phatte', coins: 0 },
    { id: 'st3', icon: '👌', name: 'Kaim Aa', coins: 0 },
    { id: 'st4', icon: '⚡', name: 'Siraa', coins: 0 },
    { id: 'st5', icon: '💃', name: 'Balle Balle', coins: 0 },
    { id: 'st6', icon: '😎', name: 'Att Karati', coins: 0 },
    { id: 'st7', icon: '🤝', name: 'Ki Haal Aa', coins: 0 },
    { id: 'st8', icon: '👏', name: 'Wah Ji Wah', coins: 0 },
  ],
  VIP: [
    { id: 'v1', icon: '🏎️', name: 'G-Wagon', coins: 50000 },
    { id: 'v2', icon: '🏰', name: 'Royal Mahal', coins: 100000 },
    { id: 'v3', icon: '🚀', name: 'Rocket', coins: 150000 },
    { id: 'v4', icon: '💎', name: 'Diamond Taj', coins: 200000 },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Live');
  const [coins, setCoins] = useState(50000);
  const [seats, setSeats] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      seatNumber: i + 1,
      userName: i === 0 ? 'Deep (Host)' : null,
      isMuted: false,
    }))
  );

  const [giftModal, setGiftModal] = useState(false);
  const [giftCategory, setGiftCategory] = useState('Punjabi');
  const [selectedGift, setSelectedGift] = useState(GIFT_CATEGORIES.Punjabi[3]);
  const [targetSeat, setTargetSeat] = useState(1);
  const [combo, setCombo] = useState(1);
  const [bigBanner, setBigBanner] = useState(null);

  const handleSeat = (seat) => {
    if (!seat.userName) {
      setSeats((prev) =>
        prev.map((s) => (s.seatNumber === seat.seatNumber ? { ...s, userName: `Guest ${seat.seatNumber}`, isMuted: false } : s))
      );
      return;
    }
    Alert.alert(`Seat ${seat.seatNumber}: ${seat.userName}`, 'Host Control:', [
      {
        text: seat.isMuted ? 'Unmute Mic' : 'Mute Mic',
        onPress: () =>
          setSeats((prev) => prev.map((s) => (s.seatNumber === seat.seatNumber ? { ...s, isMuted: !s.isMuted } : s))),
      },
      {
        text: 'Kick User',
        style: 'destructive',
        onPress: () =>
          setSeats((prev) => prev.map((s) => (s.seatNumber === seat.seatNumber ? { ...s, userName: null, isMuted: false } : s))),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const sendGift = () => {
    if (!selectedGift) return;
    const totalCost = selectedGift.coins * combo;
    if (coins < totalCost) {
      Alert.alert('Low Balance', 'Tuhade kol coins ghat ne!');
      return;
    }
    setCoins((prev) => prev - totalCost);
    const receiver = seats.find((s) => s.seatNumber === targetSeat)?.userName || `Seat ${targetSeat}`;
    setBigBanner({
      icon: selectedGift.icon,
      text: `Deep sent ${selectedGift.name} x${combo} to ${receiver}`,
    });
    setGiftModal(false);
    setTimeout(() => setBigBanner(null), 3500);
  };

  const tabs = [
    { name: 'Home', icon: 'home', label: 'Home' },
    { name: 'Live', icon: 'radio', label: 'Live' },
    { name: 'Create', icon: 'add-circle', label: 'Post' },
    { name: 'Chat', icon: 'chatbubbles', label: 'Chat' },
    { name: 'Profile', icon: 'person', label: 'Profile' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {activeTab === 'Live' ? (
        <View style={styles.liveContainer}>
          <View style={styles.topHeader}>
            <Text style={styles.roomTitle}>🎙️ Punjabi Mehfil</Text>
            <View style={styles.coinPill}>
              <Text style={styles.coinText}>🪙 {coins.toLocaleString()}</Text>
            </View>
          </View>

          {bigBanner && (
            <View style={styles.giftPopup}>
              <Text style={styles.giftPopupIcon}>{bigBanner.icon}</Text>
              <Text style={styles.giftPopupText}>{bigBanner.text}</Text>
            </View>
          )}

          <View style={styles.grid}>
            {seats.map((seat) => (
              <TouchableOpacity key={seat.seatNumber} style={styles.seatBox} onPress={() => handleSeat(seat)}>
                <View style={[styles.avatar, seat.userName ? styles.occupied : styles.empty]}>
                  <Ionicons name={seat.userName ? 'person' : 'add'} size={26} color="#FFF" />
                  {seat.userName && (
                    <View style={styles.micBadge}>
                      <Ionicons name={seat.isMuted ? 'mic-off' : 'mic'} size={12} color="#FFF" />
                    </View>
                  )}
                </View>
                <Text style={styles.seatName} numberOfLines={1}>{seat.userName || `Seat ${seat.seatNumber}`}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.roomBottomBar}>
            <View style={styles.chatInputFake}>
              <Text style={{ color: '#8E8E93' }}>Say something...</Text>
            </View>
            <TouchableOpacity style={styles.giftCircleBtn} onPress={() => setGiftModal(true)}>
              <Text style={{ fontSize: 24 }}>🎁</Text>
            </TouchableOpacity>
          </View>

          <Modal visible={giftModal} transparent animationType="slide">
            <View style={styles.modalBg}>
              <View style={styles.giftSheet}>
                <View style={styles.sendToRow}>
                  <Text style={styles.sendToLabel}>Send to:</Text>
                  <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={seats}
                    keyExtractor={(s) => String(s.seatNumber)}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[styles.seatChip, targetSeat === item.seatNumber && styles.activeSeatChip]}
                        onPress={() => setTargetSeat(item.seatNumber)}
                      >
                        <Text style={styles.seatChipText}>#{item.seatNumber}</Text>
                      </TouchableOpacity>
                    )}
                  />
                  <TouchableOpacity onPress={() => setGiftModal(false)}>
                    <Ionicons name="close-circle" size={26} color="#8E8E93" />
                  </TouchableOpacity>
                </View>

                <View style={styles.catTabs}>
                  {Object.keys(GIFT_CATEGORIES).map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[styles.catTab, giftCategory === cat && styles.activeCatTab]}
                      onPress={() => {
                        setGiftCategory(cat);
                        setSelectedGift(GIFT_CATEGORIES[cat][0]);
                      }}
                    >
                      <Text style={[styles.catText, giftCategory === cat && styles.activeCatText]}>{cat}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <FlatList
                  data={GIFT_CATEGORIES[giftCategory]}
                  numColumns={4}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => {
                    const isSelected = selectedGift?.id === item.id;
                    return (
                      <TouchableOpacity
                        style={[styles.giftCard, isSelected && styles.selectedGiftCard]}
                        onPress={() => setSelectedGift(item)}
                      >
                        <Text style={styles.giftEmoji}>{item.icon}</Text>
                        <Text style={styles.giftName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.giftPrice}>
                          {item.coins === 0 ? 'FREE' : `🪙 ${item.coins}`}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />

                <View style={styles.sheetFooter}>
                  <Text style={styles.walletFooterText}>🪙 {coins.toLocaleString()}</Text>
                  <View style={styles.comboRow}>
                    {[1, 5, 10].map((num) => (
                      <TouchableOpacity
                        key={num}
                        style={[styles.comboBtn, combo === num && styles.activeCombo]}
                        onPress={() => setCombo(num)}
                      >
                        <Text style={styles.comboText}>x{num}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <TouchableOpacity style={styles.sendBtn} onPress={sendGift}>
                    <Text style={styles.sendBtnText}>Send</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      ) : (
        <View style={styles.center}>
          <Text style={styles.title}>{activeTab} Screen</Text>
          <Text style={styles.sub}>Neeche "Live" dabao ShareChat Gift Room dekhn layi</Text>
        </View>
      )}

      <View style={styles.navBar}>
        {tabs.map((tab) => {
          const isCenter = tab.name === 'Create';
          const isActive = activeTab === tab.name;
          return (
            <TouchableOpacity key={tab.name} style={styles.tab} onPress={() => setActiveTab(tab.name)}>
              <Ionicons
                name={isActive ? tab.icon : `${tab.icon}-outline`}
                size={isCenter ? 36 : 24}
                color={isCenter ? '#FF3B30' : isActive ? '#007AFF' : '#8E8E93'}
              />
              {!isCenter && <Text style={[styles.label, isActive && styles.activeLabel]}>{tab.label}</Text>}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#121214' },
  liveContainer: { flex: 1, padding: 16 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  roomTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  coinPill: { backgroundColor: '#2C2C2E', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#FFD60A' },
  coinText: { color: '#FFD60A', fontWeight: '700', fontSize: 13 },
  giftPopup: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FF2D55', padding: 10, borderRadius: 25, marginBottom: 12 },
  giftPopupIcon: { fontSize: 28, marginRight: 10 },
  giftPopupText: { color: '#FFF', fontWeight: '800', fontSize: 14, flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 10 },
  seatBox: { width: '23%', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 58, height: 58, borderRadius: 29, justifyContent: 'center', alignItems: 'center' },
  occupied: { backgroundColor: '#5E5CE6' },
  empty: { backgroundColor: '#2C2C2E', borderWidth: 1, borderColor: '#636366', borderStyle: 'dashed' },
  micBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#FF3B30', borderRadius: 10, padding: 3 },
  seatName: { color: '#E5E5EA', fontSize: 11, marginTop: 6 },
  roomBottomBar: { flexDirection: 'row', alignItems: 'center', marginTop: 'auto', gap: 10 },
  chatInputFake: { flex: 1, backgroundColor: '#2C2C2E', padding: 12, borderRadius: 24 },
  giftCircleBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FF2D55', justifyContent: 'center', alignItems: 'center' },
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  giftSheet: { height: '56%', backgroundColor: '#1C1C1E', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 14 },
  sendToRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 6 },
  sendToLabel: { color: '#AEAEB2', fontSize: 12, fontWeight: '600' },
  seatChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, backgroundColor: '#2C2C2E', marginRight: 6 },
  activeSeatChip: { backgroundColor: '#FF2D55' },
  seatChipText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  catTabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#2C2C2E', marginBottom: 10 },
  catTab: { marginRight: 16, paddingBottom: 8 },
  activeCatTab: { borderBottomWidth: 2, borderBottomColor: '#FFD60A' },
  catText: { color: '#8E8E93', fontWeight: '600', fontSize: 14 },
  activeCatText: { color: '#FFD60A', fontWeight: '800' },
  giftCard: { width: '23%', margin: '1%', backgroundColor: '#2C2C2E', borderRadius: 12, padding: 8, alignItems: 'center', borderWidth: 1.5, borderColor: 'transparent' },
  selectedGiftCard: { borderColor: '#FFD60A', backgroundColor: '#3A3A3C' },
  giftEmoji: { fontSize: 28, marginBottom: 4 },
  giftName: { color: '#FFF', fontSize: 11, fontWeight: '600' },
  giftPrice: { color: '#FFD60A', fontSize: 10, marginTop: 2, fontWeight: '700' },
  sheetFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTopWidth: 1, borderTopColor: '#2C2C2E' },
  walletFooterText: { color: '#FFD60A', fontWeight: '800', fontSize: 14 },
  comboRow: { flexDirection: 'row', backgroundColor: '#2C2C2E', borderRadius: 16, padding: 2 },
  comboBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 14 },
  activeCombo: { backgroundColor: '#5E5CE6' },
  comboText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  sendBtn: { backgroundColor: '#FF2D55', paddingHorizontal: 22, paddingVertical: 9, borderRadius: 20 },
  sendBtnText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F2F7' },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 14, color: '#666', marginTop: 6 },
  navBar: { flexDirection: 'row', height: 64, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E5E5EA', alignItems: 'center', justifyContent: 'space-around', paddingBottom: 6 },
  tab: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  label: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  activeLabel: { color: '#007AFF', fontWeight: '600' },
});
