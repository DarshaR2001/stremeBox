// app/Home.tsx (If you use the 'Home' name directly as a route)
// OR
// app/(tabs)/index.tsx (If this is your main tab screen)

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  // Note: Removed 'navigation' from props as Expo Router uses 'useRouter' or 'Link'
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
// 💡 IMPORTANT: These relative imports need to be fixed
// to match your new folder structure (e.g., if you keep 'redux' in the root)
import { getTracks, setSelectedTrack } from '../src/redux/slices/themeSlice';
import TrackCard from '../src/components/TrackCard';
// 💡 IMPORTANT: Adjust this import path if 'constants' is moved
import { getTheme, Theme } from '../src/constants/themes'; 
import { useNavigation } from 'expo-router'; // Use useNavigation for programmatic navigation

// --- Type Definitions (Needed for TypeScript) ---

// Define the shape of a Track (adjust according to your actual API response)
interface Track {
    idTrack: string;
    // Add other properties like name, artist, album, etc.
    [key: string]: any; 
}

// Define the shape of the Redux State (adjust names based on your slices)
interface RootState {
    tracks: {
        tracks: Track[];
        loading: boolean;
        error: string | null;
        selectedTrack: Track | null;
    };
    auth: {
        user: { 
            firstName?: string; 
            username?: string; 
            [key: string]: any; 
        } | null;
    };
    theme: {
        mode: string;
    };
}

// Get the Dispatch type (for better type safety with async thunks)
// Replace 'any' with the actual AppDispatch type if defined elsewhere
type AppDispatch = any; 

// --- Component ---

export default function HomeScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation(); // Get navigation object from Expo Router

  const { tracks, loading } = useSelector((state: RootState) => state.tracks);
  const { user } = useSelector((state: RootState) => state.auth);
  const themeMode = useSelector((state: RootState) => state.theme.mode);
  
  // Type assertion for theme, assuming getTheme returns the Theme type
  const theme = getTheme(themeMode) as Theme; 

  const styles = createStyles(theme);

  useEffect(() => {
    loadTracks();
  }, []);

  const loadTracks = () => {
    dispatch(getTracks());
  };

  const handleTrackPress = (track: Track) => {
    dispatch(setSelectedTrack(track));
    
    // 💡 IMPORTANT: Use Expo Router navigation with full path
    // Assuming 'Details' is a screen defined at app/details.tsx
    // You may need to stringify or serialize the track data for URL params, 
    // or rely only on Redux state for data transfer.
    navigation.navigate('details' as never, { trackId: track.idTrack } as never); 
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.username}>
          {user?.firstName || user?.username || 'Music Lover'}!
        </Text>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No tracks available</Text>
      <Text style={styles.emptySubtext}>Pull down to refresh</Text>
    </View>
  );

  if (loading && tracks.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={styles.loadingText}>Loading tracks...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tracks}
        // 💡 Ensure 'idTrack' is always present and unique, as required by the keyExtractor
        keyExtractor={(item) => item.idTrack}
        renderItem={({ item }) => (
          <TrackCard
            track={item}
            onPress={() => handleTrackPress(item)}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadTracks}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
      />
    </View>
  );
}

// --- Styles ---

// Define Theme type (if not already defined)
interface ThemeStyle {
    background: string;
    primary: string;
    text: string;
    textSecondary: string;
    // Add other theme properties you use
}

const createStyles = (theme: ThemeStyle) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  listContent: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 8,
  },
  greeting: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.text,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: theme.textSecondary,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.textSecondary,
  },
});