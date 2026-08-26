/* DECK: Professional OLED Edition - Main React Native Entry Point */

import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { THEME_DARK, THEME_LIGHT } from './src/theme/theme';
import CommandBar from './src/components/CommandBar';
import CardViewport from './src/components/CardViewport';
import DeckOverview from './src/components/DeckOverview';
import DeepSearchModal from './src/components/DeepSearchModal';
import BiometricLock from './src/components/BiometricLock';
import OnboardingSplash from './src/components/OnboardingSplash';
import SettingsModal from './src/components/SettingsModal';

export default function App() {
  const [appsOrder, setAppsOrder] = useState(['github', 'discord', 'reddit', 'whatsapp', 'instagram', 'spotify']);
  const [activeAppId, setActiveAppId] = useState('github');
  const [themeMode, setThemeMode] = useState('oled'); // 'oled' | 'light'
  const [isDeckMode, setIsDeckMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(true);
  const [isOnboarding, setIsOnboarding] = useState(true);

  const theme = themeMode === 'oled' ? THEME_DARK : THEME_LIGHT;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bgPrimary }]}>
      <StatusBar style={themeMode === 'oled' ? 'light' : 'dark'} backgroundColor={theme.bgPrimary} />

      {/* Main Command Bar Top Dock */}
      <CommandBar
        appsOrder={appsOrder}
        activeAppId={activeAppId}
        onSelectApp={(id) => {
          setActiveAppId(id);
          setIsDeckMode(false);
        }}
        onToggleDeck={() => setIsDeckMode(!isDeckMode)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onToggleTheme={() => setThemeMode(themeMode === 'oled' ? 'light' : 'oled')}
        onLongPressLogo={() => setIsSettingsOpen(true)}
        theme={theme}
        isDeckMode={isDeckMode}
        isAmbientGlow={false}
      />

      {/* Main Card Viewport */}
      <CardViewport activeAppId={activeAppId} theme={theme} />

      {/* 3D Isometric Deck Overview */}
      {isDeckMode && (
        <DeckOverview
          appsOrder={appsOrder}
          onSelectApp={(id) => {
            setActiveAppId(id);
            setIsDeckMode(false);
          }}
          theme={theme}
        />
      )}

      {/* Deep Search Overlay */}
      <DeepSearchModal
        visible={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={(id) => {
          setActiveAppId(id);
          setIsSearchOpen(false);
          setIsDeckMode(false);
        }}
        theme={theme}
      />

      {/* Settings Modal */}
      <SettingsModal
        visible={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        theme={theme}
      />

      {/* Biometric Gate Lock */}
      {isLocked && !isOnboarding && (
        <BiometricLock onUnlock={() => setIsLocked(false)} />
      )}

      {/* Onboarding Screen */}
      {isOnboarding && (
        <OnboardingSplash onComplete={() => setIsOnboarding(false)} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
