
import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from 'react-native';

// ==========================================
// AIRLINK COLOUR PALETTE
// ==========================================

const COLORS = {
  background: '#101827',
  card: '#19283A',
  primary: '#24A9E8',
  accent: '#55D4FF',
  white: '#F4F8FF',
  muted: '#9BB0C4',
  green: '#52D6A0',
};

// ==========================================
// DEVICE DATA
// ==========================================

const devices = [
  {
    id: 1,
    name: 'My Windows Laptop',
    type: 'Laptop',
    connected: true,
  },
  {
    id: 2,
    name: 'Office Laptop',
    type: 'Laptop',
    connected: false,
  },
];

// ==========================================
// HEADER COMPONENT
// ==========================================

function Header() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.logo}>AIRlink</Text>

        <Text style={styles.subtitle}>
          Gesture-powered connectivity
        </Text>
      </View>

      <View style={styles.onlineBadge}>
        <Text style={styles.onlineText}>
          ● Online
        </Text>
      </View>
    </View>
  );
}

// ==========================================
// DEVICE CARD COMPONENT
// ==========================================

function DeviceCard({ device }) {
  return (
    <View style={styles.deviceCard}>
      <Text style={styles.deviceIcon}>💻</Text>

      <View style={styles.deviceInfo}>
        <Text style={styles.deviceName}>
          {device.name}
        </Text>

        <Text style={styles.mutedText}>
          {device.type}
        </Text>
      </View>

      <Text
        style={[
          styles.deviceStatus,
          {
            color: device.connected
              ? COLORS.green
              : COLORS.accent,
          },
        ]}
      >
        {device.connected ? 'Connected' : 'Nearby'}
      </Text>
    </View>
  );
}

// ==========================================
// GESTURE BUTTON COMPONENT
// ==========================================

function GestureButton({
  symbol,
  title,
  description,
}) {
  return (
    <View style={styles.gestureCard}>
      <Text style={styles.gestureIcon}>
        {symbol}
      </Text>

      <Text style={styles.gestureTitle}>
        {title}
      </Text>

      <Text style={styles.gestureDescription}>
        {description}
      </Text>
    </View>
  );
}

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  const [gestureActive, setGestureActive] = useState(false);

  const toggleGestureMode = () => {
    setGestureActive(previousState => !previousState);
  };

  return (
    <SafeAreaView style={styles.container}>

      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}

        <Header />

        {/* NEARBY DEVICES */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Nearby Devices
          </Text>

          {devices.map(device => (
            <DeviceCard
              key={device.id}
              device={device}
            />
          ))}

        </View>

        {/* GESTURE MODE */}

        <View style={styles.gesturePanel}>

          <Text style={styles.gesturePanelIcon}>
            ✋
          </Text>

          <Text style={styles.gesturePanelTitle}>
            Gesture Mode
          </Text>

          <Text style={styles.gesturePanelDescription}>
            Transfer content naturally using hand gestures.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.activateButton,
              gestureActive && styles.activeButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={toggleGestureMode}
          >
            <Text style={styles.activateButtonText}>
              {gestureActive
                ? 'Deactivate Gesture Mode'
                : 'Activate Gesture Mode'}
            </Text>
          </Pressable>

          <Text style={styles.modeStatus}>
            {gestureActive
              ? 'Gesture mode enabled'
              : 'Gesture mode inactive'}
          </Text>

        </View>

        {/* QUICK GESTURES */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Quick Gestures
          </Text>

          <View style={styles.gestureGrid}>

            <GestureButton
              symbol="✊"
              title="Grab"
              description="Select content"
            />

            <GestureButton
              symbol="🖐"
              title="Release"
              description="Transfer content"
            />

            <GestureButton
              symbol="☝️"
              title="Point"
              description="Send to devices"
            />

            <GestureButton
              symbol="🤏"
              title="Pinch"
              description="Select small content"
            />

          </View>

        </View>

        {/* RECENT ACTIVITY */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Recent Activity
          </Text>

          <View style={styles.activityCard}>

            <Text style={styles.activityIcon}>
              📄
            </Text>

            <View style={styles.activityInfo}>

              <Text style={styles.deviceName}>
                No recent transfers
              </Text>

              <Text style={styles.mutedText}>
                Your transfer history will appear here.
              </Text>

            </View>

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// ==========================================
// APPLICATION STYLES
// ==========================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // HEADER

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 3,
  },

  onlineBadge: {
    backgroundColor: '#173B32',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  onlineText: {
    color: COLORS.green,
    fontSize: 12,
  },

  // GENERAL SECTIONS

  section: {
    marginBottom: 25,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 13,
  },

  // DEVICE CARDS

  deviceCard: {
    backgroundColor: COLORS.card,
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  deviceIcon: {
    fontSize: 25,
    marginRight: 13,
  },

  deviceInfo: {
    flex: 1,
  },

  deviceName: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },

  mutedText: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 4,
  },

  deviceStatus: {
    fontSize: 11,
    fontWeight: '600',
  },

  // GESTURE MODE PANEL

  gesturePanel: {
    backgroundColor: '#173B57',
    padding: 22,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 28,
  },

  gesturePanelIcon: {
    fontSize: 42,
    marginBottom: 10,
  },

  gesturePanelTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: 'bold',
  },

  gesturePanelDescription: {
    color: '#B8D6E8',
    textAlign: 'center',
    fontSize: 13,
    marginVertical: 12,
  },

  activateButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },

  activeButton: {
    backgroundColor: '#247B60',
  },

  buttonPressed: {
    opacity: 0.8,
  },

  activateButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  modeStatus: {
    color: '#B8D6E8',
    fontSize: 11,
    marginTop: 12,
  },

  // GESTURE GUIDE

  gestureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  gestureCard: {
    backgroundColor: COLORS.card,
    width: '48%',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
  },

  gestureIcon: {
    fontSize: 27,
    marginBottom: 9,
  },

  gestureTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },

  gestureDescription: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  // RECENT ACTIVITY

  activityCard: {
    backgroundColor: COLORS.card,
    padding: 15,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityIcon: {
    fontSize: 25,
    marginRight: 15,
  },

  activityInfo: {
    flex: 1,
  },

});
