import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, Modal, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BASE_STICKERS = [
  '🥁 Dhol', '💃 Bhangra', '👳‍♂️ Sardar Ji', '🥛 Lassi', '🚜 Tractor',
  '🌾 Khet', '🦁 Sher', '⚔️ Khanda', '🎶 Tumbi', '🫓 Makki Roti',
  '🥘 Saag', '🕌 Golden Temple', '🪁 Basant', '🔥 Lohri', '👑 Maharaja'
];
const PUNJABI_STICKERS = Array.from({ length: 105 }, (_, i) => ({
  id: `s_${i + 1}`,
  label: `${BASE_STICKERS[i % BASE_STICKERS.length]} #${i + 1}`,
}));

export default function App() {
  const [activeTab, setActiveTab] = useState('Live');
  const [seats, setSeats] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      seatNumber: i + 1,
      userName: i === 0 ? 'Deep (Host)' : null,
      isMuted: false,
    }))
  );
  const [stickerModal, setStickerModal] = useState(false);
  const [lastSticker, setLastSticker] = useState(null);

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
          <Text style={styles.roomTitle}>🎙️ Punjabi Mehfil (8-Seat Room)</Text>
          {lastSticker && <Text style={styles.banner}>🎉 Sent: {lastSticker}</Text>}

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

          <TouchableOpacity style={styles.stickerBtn} onPress={() => setStickerModal(true)}>
            <Text style={styles.stickerBtnText}>🎉 100+ Punjabi Stickers</Text>
          </TouchableOpacity>

          <Modal visible={stickerModal} transparent animationType="slide">
            <View style={styles.modalBg}>
              <View style={styles.modalBox}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Punjabi Stickers ({PUNJABI_STICKERS.length})</Text>
                  <TouchableOpacity onPress={() => setStickerModal(false)}>
                    <Text style={{ color: '#0A84FF', fontWeight: '700' }}>Close</Text>
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={PUNJABI_STICKERS}
                  numColumns={3}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.stickerItem}
                      onPress={() => { setLastSticker(item.label); setStickerModal(false); }}
                    >
                      <Text style={styles.stickerText}>{item.label}</Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            </View>
          </Modal>
        </View>
      ) : (
        <View style={styles.center}>
          <Text style={styles.title}>{activeTab} Screen</Text>
          <Text style={styles.sub}>Neeche "Live" dabao Voice Room dekhn layi</Text>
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
  safeArea: { flex: 1, backgroundColor: '#1C1C1E' },
  liveContainer: { flex: 1, padding: 16 },
  roomTitle: { color: '#FFF', fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 14 },
  banner: { backgroundColor: '#FF9500', color: '#FFF', textAlign: 'center', padding: 8, borderRadius: 8, fontWeight: '700', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 10 },
  seatBox: { width: '23%', alignItems: 'center', marginBottom: 20 },
  avatar: { width: 58, height: 58, borderRadius: 29, justifyContent: 'center', alignItems: 'center' },
  occupied: { backgroundColor: '#007AFF' },
  empty: { backgroundColor: '#3A3A3C', borderWidth: 1, borderColor: '#636366', borderStyle: 'dashed' },
  micBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#FF3B30', borderRadius: 10, padding: 3 },
  seatName: { color: '#E5E5EA', fontSize: 11, marginTop: 6 },
  stickerBtn: { backgroundColor: '#FF2D55', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 'auto' },
  stickerBtnText: { color: '#FFF', fontWeight: '700', fontSize: 16 },
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalBox: { height: '55%', backgroundColor: '#2C2C2E', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 16 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  modalTitle: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  stickerItem: { flex: 1, margin: 4, padding: 10, backgroundColor: '#3A3A3C', borderRadius: 8, alignItems: 'center' },
  stickerText: { color: '#FFF', fontSize: 11, textAlign: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F2F7' },
  title: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 14, color: '#666', marginTop: 6 },
  navBar: { flexDirection: 'row', height: 64, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E5E5EA', alignItems: 'center', justifyContent: 'space-around', paddingBottom: 6 },
  tab: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  label: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  activeLabel: { color: '#007AFF', fontWeight: '600' },
});
