// src/components/TrackCard.js
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavourite } from '../redux/slices/favouritesSlice';
import { downloadTrack, removeTrack } from '../redux/slices/offlineSlice';
import { getTheme } from '../constants/themes';

export default function TrackCard({ track, onPress }) {
  const dispatch = useDispatch();
  const themeMode = useSelector((state) => state.theme.mode);
  const favourites = useSelector((state) => state.favourites.items);
  const downloadedTracks = useSelector((state) => state.offline.downloadedTracks);
  const downloadProgress = useSelector((state) => state.offline.progress);

  const theme = getTheme(themeMode);

  const isFavourite = favourites.some((fav) => fav.idTrack === track.idTrack);
  const isDownloaded = !!downloadedTracks[track.idTrack];
  const progress = downloadProgress[track.idTrack];
  const isDownloading = progress !== undefined;

  const styles = createStyles(theme);

  const handleFavouriteToggle = () => {
    dispatch(toggleFavourite(track));
  };

  const handleOfflineToggle = () => {
    if (isDownloading) return;
    if (isDownloaded) {
      dispatch(removeTrack(track.idTrack));
    } else {
      dispatch(downloadTrack(track));
    }
  };

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(0);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: track.strTrackThumb || 'https://picsum.photos/200' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {track.strTrack}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.strArtist}
        </Text>
        <View style={styles.footer}>
          <View style={styles.metadata}>
            <Feather name="disc" size={12} color={theme.textMuted} />
            <Text style={styles.metadataText}>{track.strAlbum}</Text>
          </View>
          {track.intDuration && (
            <View style={styles.metadata}>
              <Feather name="clock" size={12} color={theme.textMuted} />
              <Text style={styles.metadataText}>
                {formatDuration(parseInt(track.intDuration))}
              </Text>
            </View>
          )}
        </View>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleOfflineToggle}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <ActivityIndicator size="small" color={theme.primary} />
          ) : (
            <Feather
              name={isDownloaded ? "check-circle" : "download-cloud"}
              size={20}
              color={isDownloaded ? theme.success || '#10b981' : theme.textMuted}
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleFavouriteToggle}
        >
          <Feather
            name="heart"
            size={22}
            color={isFavourite ? theme.error : theme.textMuted}
            fill={isFavourite ? theme.error : 'transparent'}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const createStyles = (theme) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: theme.surface,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  artist: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metadataText: {
    fontSize: 12,
    color: theme.textMuted,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});