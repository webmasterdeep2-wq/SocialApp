import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, TextInput, Modal, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Exact 5 ShareChat Tabs x 100 Items = 500 Items (Zero Faltu Tabs)
const STORE_TABS = ['Gifts', 'Frames', 'Animated Avatars', 'Entry Effect', 'Chat Bubble'];

const build100Items = (tab) => {
  const dataMap = {
    'Gifts': {
      icons: ['🌹', '☕', '❤️', '🍫', '💍', '🎂', '🥁', '🚜', '🏍️', '🚁'],
      names: ['Gulab', 'Chai', 'Dil', 'Chocolate', 'Ring', 'Cake', 'Punjabi Dhol', 'Ford 3600', 'Bullet 350', 'Helicopter'],
      prices: [9, 19, 29, 49, 99, 199, 299, 499, 999, 2499],
    },
    'Frames': {
      icons: ['🔥', '🦋', '🐉', '🌹', '⭕', '🌿', '👑', '💫', '🎭', '⚡'],
      names: ['Agni Ring', 'Blue Wing', 'Dragon Gold', 'Rose Frame', 'Neon Circle', 'Leaf Crown', 'Royal Taj', 'Star Aura', 'Mask Ring', 'Thunder'],
      prices: [5, 6, 10, 30, 59, 99, 149, 199, 299, 499],
    },
    'Animated Avatars': {
      icons: ['👧', '🧑', '👸', '🧸', '🐰', '🦁', '🐼', '🦊', '🐯', '🐸'],
      names: ['Punjabi Kudi', 'Gabru Jawan', 'Rani Avatar', 'Cute Bear', 'Bunny', 'Sher Avatar', 'Panda', 'Fox', 'Tiger', 'Frog'],
      prices: [19, 29, 49, 79, 99, 149, 199, 249, 299, 399],
    },
    'Entry Effect': {
      icons: ['🏰', '🔥', '🏎️', '❤️‍🔥', '🎤', '🚀', '🛸', '🐉', '⚡', '👑'],
      names: ['Royal Castle', 'Fire Storm', 'Sports Car', 'Heart Portal', 'Best Singer', 'Space Rocket', 'UFO Entry', 'Golden Dragon', 'Lightning', 'Maharaja'],
      prices: [499, 599, 899, 1199, 1499, 1999, 2499, 2999, 3999, 4999],
    },
    'Chat Bubble': {
      icons: ['💬', '🗨️', '💭', '💌', '🎀', '🍀', '🌸', '🦋', '🔥', '💎'],
      names: ['Hello! Leaf', 'Hello! Heart', 'Hello! Butterfly', 'Hello! Holly', 'Hello! Ribbon', 'Hello! Clover', 'Hello! Sakura', 'Hello! Wing', 'Hello! Flame', 'Hello! Gem'],
      prices: [10, 29, 49, 69, 99, 129, 149, 199, 249, 299],
    },
  };

  const set = dataMap[tab];
  return Array.from({ length: 100 }, (_, i) => {
    const levelReq = i < 40 ? 0 : Math.min(100, Math.floor((i - 30) * 1.4));
    return {
      id: `${tab}_${i + 1}`,
      tab,
      icon: set.icons[i % 10],
      name: `${set.names[i % 10]} #${i + 1}`,
      price: set.prices[i % 10] + Math.floor(i / 10) * 10,
      levelReq,
    };
  });
};

const STORE_DATA = STORE_TABS.reduce((acc, tab) => {
  acc[tab] = build100Items(tab);
  return acc;
}, {});

// Gurmukhi Punjabi Stickers
const GURMUKHI_STICKERS = {
  'ਵਧੀਆ': [
    { id: 'v1', emoji: '🤩', text: 'ਸੁਪਰ', bg: '#FF3B30' },
    { id: 'v2', emoji: '💥', text: 'ਓਏ ਹੋਏ', bg: '#FFCC00', dark: true },
    { id: 'v3', emoji: '💁‍♀️', text: 'ਅੱਤ', bg: '#FF2D55' },
    { id: 'v4', emoji: '😍', text: 'ਅੱਤ ਸਿਰਾ', bg: '#5856D6' },
    { id: 'v5', emoji: '💚', text: 'ਵਾਹ ਜੀ ਵਾਹ!!', bg: '#34C759' },
    { id: 'v6', emoji: '🥁', text: 'ਓ ਬੱਲੇ', bg: '#AF52DE' },
  ],
  'ਹੱਸੋ': [
    { id: 'h1', emoji: '😂', text: 'ਹਾਹਾਹਾ', bg: '#FF9500' },
    { id: 'h2', emoji: '🤣', text: 'ਲੋਟ ਪੋਟ', bg: '#FF2D55' },
    { id: 'h3', emoji: '😎', text: 'ਕੈਮ ਆ', bg: '#1C1C1E' },
  ],
  'ਪਿਆਰ': [
    { id: 'p1', emoji: '❤️', text: 'ਲਵ ਯੂ', bg: '#FF2D55' },
    { id: 'p2', emoji: '💖', text: 'ਮੇਰੀ ਜਾਨ', bg: '#AF52DE' },
    { id: 'p3', emoji: '🌹', text: 'ਸੋਹਣਾ', bg: '#D70015' },
  ],
  'ਉਦਾਸ': [
    { id: 'u1', emoji: '😢', text: 'ਉਦਾਸ', bg: '#007AFF' },
    { id: 'u2', emoji: '💔', text: 'ਦਿਲ ਟੁੱਟ ਗਿਆ', bg: '#3A3A3C' },
  ],
  'ਗੁੱਸਾ': [
    { id: 'g1', emoji: '😡', text: 'ਗੁੱਸਾ', bg: '#D70015' },
    { id: 'g2', emoji: '🤫', text: 'ਚੁੱਪ ਕਰ', bg: '#FF3B30' },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Live');
  const [coins, setCoins] = useState(50000);
  const [userLevel, setUserLevel] = useState(14);

  // Home Feed
  const [posts, setPosts] = useState([
    { id: '1', author: 'dil deep ★', text: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ ਸਾਰਿਆਂ ਨੂੰ! 🙏 ਪੰਜਾਬੀ ਮਹਿਫ਼ਲ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ।', likes: 45 },
    { id: '2', author: 'Maan ❤️', text: 'ਮਿਹਨਤਾਂ ਨਾਲ ਬਣਦੇ ਨੇ ਮੁਕਾਮ ਬੱਲਿਆ, ਐਵੇਂ ਨਹੀਂ ਮਿਲਦੇ ਸਲਾਮ ਬੱਲਿਆ! 🔥', likes: 112 },
  ]);
  const [newPostText, setNewPostText] = useState('');

  // Live 8-Seat Room
  const [seats, setSeats] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      seatNumber: i + 1,
      userName: i === 0 ? 'dil deep ★' : null,
      vipFrame: i === 0,
    }))
  );
  const [messages, setMessages] = useState([
    { id: 'm1', user: 'dil deep ★', lv: 14, text: null, sticker: { emoji: '🥁', text: 'ਓ ਬੱਲੇ', bg: '#5856D6' } },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Store & Sticker Modals
  const [storeModal, setStoreModal] = useState(false);
  const [storeTab, setStoreTab] = useState('Gifts');
  const [searchText, setSearchText] = useState('');
  const [multiplier, setMultiplier] = useState(1);
  const [targetSeat, setTargetSeat] = useState(1);

  const [stickerModal, setStickerModal] = useState(false);
  const [stickerCat, setStickerCat] = useState('ਵਧੀਆ');

  const buyOrSendItem = (item) => {
    if (item.levelReq > userLevel) {
      Alert.alert('Locked 🔒', `Reach Lv.${item.levelReq} to unlock this item!`);
      return;
    }
    const cost = item.price * multiplier;
    if (coins < cost) {
      Alert.alert('Low Coins', 'Wallet vich coins ghat ne!');
      return;
    }
    setCoins((c) => c - cost);
    setUserLevel((lv) => lv + 1);
    const suffix = item.tab === 'Gifts' ? '' : '/1d';
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        user: 'dil deep ★',
        lv: userLevel,
        text: `🎁 Sent ${item.icon} ${item.name} x${multiplier} to Seat #${targetSeat} (🪙 ${cost}${suffix})`,
        sticker: null,
      },
    ]);
    setStoreModal(false);
  };

  const filteredStoreItems = STORE_DATA[storeTab].filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const tabs = [
    { name: 'Home', icon: 'home', label: 'Home' },
    { name: 'Live', icon: 'radio', label: 'Live' },
    { name: 'Create', icon: 'add-circle', label: 'Post' },
    { name: 'Chat', icon: 'chatbubbles', label: 'Chat' },
    { name: 'Profile', icon: 'person', label: 'Profile' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {activeTab === 'Home' && (
        <View style={styles.page}>
          <View style={styles.topHeader}>
            <Text style={styles.brandTitle}>ਪੰਜਾਬੀ ਮਹਿਫ਼ਲ</Text>
            <Text style={styles.coinPill}>🪙 {coins.toLocaleString()}</Text>
          </View>
          <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.postCard}>
                <Text style={styles.postAuthor}>{item.author}</Text>
                <Text style={styles.postBody}>{item.text}</Text>
                <TouchableOpacity
                  style={styles.likeBtn}
                  onPress={() => setPosts((p) => p.map((x) => (x.id === item.id ? { ...x, likes: x.likes + 1 } : x)))}
                >
                  <Text style={{ color: '#FF2D55', fontWeight: '700' }}>❤️ {item.likes} Like</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}

      {activeTab === 'Live' && (
        <View style={styles.liveRoom}>
          <View style={styles.liveTop}>
            <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 16 }}>← Punjab 🔥 (Lv.{userLevel})</Text>
            <Text style={styles.coinPill}>🪙 {coins.toLocaleString()}</Text>
          </View>

          <View style={styles.seatsGrid}>
            {seats.map((seat) => (
              <TouchableOpacity
                key={seat.seatNumber}
                style={styles.seatBox}
                onPress={() =>
                  setSeats((prev) =>
                    prev.map((s) =>
                      s.seatNumber === seat.seatNumber
                        ? { ...s, userName: s.userName ? null : `Guest ${seat.seatNumber}` }
                        : s
                    )
                  )
                }
              >
                <View style={[styles.micCircle, seat.vipFrame && seat.userName && styles.goldRing]}>
                  <Ionicons name={seat.userName ? 'person' : 'mic'} size={22} color="#FFD60A" />
                </View>
                <Text style={styles.seatName} numberOfLines={1}>{seat.userName || `Seat ${seat.seatNumber}`}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.chatPanel}>
            <FlatList
              data={messages}
              keyExtractor={(m) => m.id}
              renderItem={({ item }) => (
                <View style={styles.msgCard}>
                  <Text style={styles.msgUser}>{item.user} <Text style={styles.lvTag}>LV {item.lv}</Text></Text>
                  {item.text && <Text style={{ color: '#000', marginTop: 2 }}>{item.text}</Text>}
                  {item.sticker && (
                    <View style={[styles.stickerBubble, { backgroundColor: item.sticker.bg }]}>
                      <Text style={{ fontSize: 22 }}>{item.sticker.emoji}</Text>
                      <Text style={{ color: item.sticker.dark ? '#000' : '#FFF', fontWeight: '900' }}>
                        {item.sticker.text}
                      </Text>
                    </View>
                  )}
                </View>
              )}
            />

            <View style={styles.bottomBar}>
              <TouchableOpacity style={styles.iconBtnRed} onPress={() => setStoreModal(true)}>
                <Text style={{ fontSize: 20 }}>🎁</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtnYellow} onPress={() => setStickerModal(true)}>
                <Text style={{ fontSize: 20 }}>😊</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.inputField}
                placeholder="Type..."
                value={chatInput}
                onChangeText={setChatInput}
              />
              <TouchableOpacity
                onPress={() => {
                  if (!chatInput.trim()) return;
                  setMessages((p) => [...p, { id: String(Date.now()), user: 'dil deep ★', lv: userLevel, text: chatInput }]);
                  setChatInput('');
                }}
              >
                <Ionicons name="send" size={24} color="#007AFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Exact 500-Item Store Modal (100 per Tab) */}
          <Modal visible={storeModal} transparent animationType="slide">
            <View style={styles.modalBg}>
              <View style={styles.storeSheet}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 13 }}>
                    🪙 Send gifts to reach Lv {userLevel + 1}
                  </Text>
                  <TouchableOpacity onPress={() => setStoreModal(false)}>
                    <Ionicons name="close-circle" size={26} color="#8E8E93" />
                  </TouchableOpacity>
                </View>

                <View style={styles.searchBar}>
                  <Ionicons name="search" size={16} color="#8E8E93" />
                  <TextInput
                    style={{ flex: 1, color: '#FFF', marginLeft: 8, fontSize: 13 }}
                    placeholder={`Search ${storeTab} (100 items)...`}
                    placeholderTextColor="#8E8E93"
                    value={searchText}
                    onChangeText={setSearchText}
                  />
                </View>

                {/* 5 Exact Tabs (Each has 100 items) */}
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={{ maxHeight: 36, marginBottom: 8 }}
                  data={STORE_TABS}
                  keyExtractor={(t) => t}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[styles.tabPill, storeTab === item && styles.activeTabPill]}
                      onPress={() => setStoreTab(item)}
                    >
                      <Text style={{ color: storeTab === item ? '#FFD60A' : '#AEAEB2', fontWeight: '800', fontSize: 13 }}>
                        {item} ({STORE_DATA[item].length})
                      </Text>
                    </TouchableOpacity>
                  )}
                />

                {/* 3-Column 100-Item Grid */}
                <FlatList
                  data={filteredStoreItems}
                  numColumns={3}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => {
                    const isLocked = item.levelReq > userLevel;
                    return (
                      <View style={styles.itemCard}>
                        <Text style={{ fontSize: 32 }}>{item.icon}</Text>
                        <Text style={{ color: '#FFF', fontSize: 11, fontWeight: '700', marginVertical: 3 }} numberOfLines={1}>
                          {item.name}
                        </Text>
                        {isLocked ? (
                          <>
                            <Text style={{ color: '#AEAEB2', fontSize: 10, marginBottom: 4 }}>Reach Lv{item.levelReq}</Text>
                            <TouchableOpacity style={styles.lockedBtn} onPress={() => buyOrSendItem(item)}>
                              <Text style={{ color: '#AEAEB2', fontWeight: '700', fontSize: 11 }}>Locked</Text>
                            </TouchableOpacity>
                          </>
                        ) : (
                          <>
                            <Text style={{ color: '#FFD60A', fontSize: 11, fontWeight: '800', marginBottom: 4 }}>
                              🪙 {item.price}{item.tab === 'Gifts' ? '' : '/1d'}
                            </Text>
                            <TouchableOpacity style={styles.buyBtn} onPress={() => buyOrSendItem(item)}>
                              <Text style={{ color: '#000', fontWeight: '900', fontSize: 12 }}>
                                {item.tab === 'Gifts' ? 'Send' : 'Buy'}
                              </Text>
                            </TouchableOpacity>
                          </>
                        )}
                      </View>
                    );
                  }}
                />

                {/* Bottom Seat & x1 Multiplier Bar */}
                <View style={styles.footerBar}>
                  <TouchableOpacity
                    style={styles.seatPick}
                    onPress={() => setTargetSeat((s) => (s >= 8 ? 1 : s + 1))}
                  >
                    <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 12 }}>Choose user: Seat #{targetSeat} ▾</Text>
                  </TouchableOpacity>
                  <View style={{ flexDirection: 'row', gap: 6 }}>
                    {[1, 5, 10].map((num) => (
                      <TouchableOpacity
                        key={num}
                        style={[styles.xChip, multiplier === num && { backgroundColor: '#FFD60A' }]}
                        onPress={() => setMultiplier(num)}
                      >
                        <Text style={{ color: multiplier === num ? '#000' : '#FFF', fontWeight: '800', fontSize: 12 }}>
                          x{num}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </Modal>

          {/* Gurmukhi Stickers Modal */}
          <Modal visible={stickerModal} transparent animationType="slide">
            <View style={styles.modalBg}>
              <View style={[styles.sheetBox, { backgroundColor: '#FFF' }]}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                  {Object.keys(GURMUKHI_STICKERS).map((cat) => (
                    <TouchableOpacity key={cat} onPress={() => setStickerCat(cat)}>
                      <Text style={{ color: stickerCat === cat ? '#FF2D55' : '#666', fontWeight: '800', fontSize: 15 }}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                  <TouchableOpacity onPress={() => setStickerModal(false)}>
                    <Ionicons name="close-circle" size={26} color="#8E8E93" />
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={GURMUKHI_STICKERS[stickerCat]}
                  numColumns={3}
                  keyExtractor={(s) => s.id}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[styles.stickerCard, { backgroundColor: item.bg }]}
                      onPress={() => {
                        setMessages((p) => [...p, { id: String(Date.now()), user: 'dil deep ★', lv: userLevel, sticker: item }]);
                        setStickerModal(false);
                      }}
                    >
                      <Text style={{ fontSize: 28 }}>{item.emoji}</Text>
                      <Text style={{ color: item.dark ? '#000' : '#FFF', fontWeight: '900', marginTop: 4 }}>
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
              </View>
            </View>
          </Modal>
        </View>
      )}

      {activeTab === 'Create' && (
        <View style={styles.page}>
          <Text style={styles.brandTitle}>Nayi Post / Shayari Paao</Text>
          <TextInput
            style={styles.postInput}
            placeholder="Apni Punjabi shayari ya status likho..."
            multiline
            value={newPostText}
            onChangeText={setNewPostText}
          />
          <TouchableOpacity
            style={styles.publishBtn}
            onPress={() => {
              if (!newPostText.trim()) return;
              setPosts([{ id: String(Date.now()), author: 'dil deep ★', text: newPostText, likes: 1 }, ...posts]);
              setNewPostText('');
              setActiveTab('Home');
            }}
          >
            <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 16 }}>Post Karo</Text>
          </TouchableOpacity>
        </View>
      )}

      {(activeTab === 'Chat' || activeTab === 'Profile') && (
        <View style={styles.page}>
          <Text style={styles.brandTitle}>{activeTab === 'Chat' ? '💬 Messages' : `👤 dil deep ★ (Lv.${userLevel})`}</Text>
          <View style={styles.postCard}>
            <Text style={{ fontSize: 16, fontWeight: '700' }}>
              {activeTab === 'Chat' ? 'Maan ❤️: Sat Sri Akal veer!' : `Wallet Balance: 🪙 ${coins.toLocaleString()} Coins`}
            </Text>
            {activeTab === 'Profile' && (
              <TouchableOpacity
                style={[styles.publishBtn, { marginTop: 12 }]}
                onPress={() => setCoins((c) => c + 10000)}
              >
                <Text style={{ color: '#FFF', fontWeight: '800' }}>+10,000 Free Coins Add Karo</Text>
              </TouchableOpacity>
            )}
          </View>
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
  safeArea: { flex: 1, backgroundColor: '#F2F2F7' },
  page: { flex: 1, padding: 16 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  brandTitle: { fontSize: 22, fontWeight: '900', color: '#1C1C1E' },
  coinPill: { backgroundColor: '#1C1C1E', color: '#FFD60A', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, fontWeight: '800' },
  postCard: { backgroundColor: '#FFF', padding: 16, borderRadius: 14, marginBottom: 12 },
  postAuthor: { fontWeight: '800', fontSize: 15, color: '#007AFF', marginBottom: 6 },
  postBody: { fontSize: 16, color: '#1C1C1E', lineHeight: 24 },
  likeBtn: { marginTop: 12, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#F2F2F7' },
  postInput: { backgroundColor: '#FFF', borderRadius: 14, padding: 16, height: 140, fontSize: 16, textAlignVertical: 'top', marginTop: 14 },
  publishBtn: { backgroundColor: '#FF2D55', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 14 },
  liveRoom: { flex: 1, backgroundColor: '#121212' },
  liveTop: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, alignItems: 'center' },
  seatsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 14, marginBottom: 8 },
  seatBox: { width: '23%', alignItems: 'center', marginBottom: 10 },
  micCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#2C2C2E', borderWidth: 1.5, borderColor: '#FFD60A', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  goldRing: { borderStyle: 'solid', borderWidth: 2.5 },
  seatName: { color: '#FFF', fontSize: 11, marginTop: 4 },
  chatPanel: { flex: 1, backgroundColor: '#F5F5F7', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 12 },
  msgCard: { backgroundColor: '#FFF', padding: 10, borderRadius: 12, marginBottom: 8, alignSelf: 'flex-start' },
  msgUser: { fontWeight: '800', fontSize: 12, color: '#333' },
  lvTag: { backgroundColor: '#34C759', color: '#FFF', fontSize: 10, paddingHorizontal: 4, borderRadius: 4 },
  stickerBubble: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 12, gap: 6, marginTop: 4 },
  bottomBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 6 },
  iconBtnRed: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#FF2D55', justifyContent: 'center', alignItems: 'center' },
  iconBtnYellow: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#FFD60A', justifyContent: 'center', alignItems: 'center' },
  inputField: { flex: 1, backgroundColor: '#FFF', borderRadius: 20, paddingHorizontal: 14, height: 40 },
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  storeSheet: { height: '72%', backgroundColor: '#242422', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 14 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#3A3A3C', borderRadius: 18, paddingHorizontal: 12, height: 36, marginBottom: 8 },
  tabPill: { marginRight: 16, paddingBottom: 6 },
  activeTabPill: { borderBottomWidth: 2.5, borderBottomColor: '#FFD60A' },
  itemCard: { width: '31.3%', margin: '1%', backgroundColor: '#333330', borderRadius: 14, padding: 10, alignItems: 'center' },
  buyBtn: { backgroundColor: '#FFD60A', width: '100%', paddingVertical: 5, borderRadius: 12, alignItems: 'center' },
  lockedBtn: { backgroundColor: '#48484A', width: '100%', paddingVertical: 5, borderRadius: 12, alignItems: 'center' },
  footerBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#3A3A3C' },
  seatPick: { backgroundColor: '#3A3A3C', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 14 },
  xChip: { backgroundColor: '#3A3A3C', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  sheetBox: { height: '48%', backgroundColor: '#1C1C1E', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 16 },
  stickerCard: { width: '31%', margin: '1%', height: 80, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  navBar: { flexDirection: 'row', height: 60, backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: '#E5E5EA', alignItems: 'center', justifyContent: 'space-around' },
  tab: { alignItems: 'center', flex: 1 },
  label: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  activeLabel: { color: '#007AFF', fontWeight: '600' },
});
