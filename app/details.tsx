// app/details.tsx
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { toggleFavourite } from '../src/redux/slices/favouritesSlice';
import { downloadTrack, removeTrack } from '../src/redux/slices/offlineSlice';
import { getLyrics } from '../src/redux/slices/lyricsSlice';
import { getTheme } from '../src/constants/themes';

// Demo royalty-free audio streams for music playback demonstration
const DEMO_AUDIO_STREAMS = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
];

export default function TrackDetailScreen() {
  const router = useRouter();
  const dispatch = useDispatch<any>();
  const params = useLocalSearchParams();

  const selectedTrackFromStore = useSelector((state: any) => state.tracks.selectedTrack);
  const favourites = useSelector((state: any) => state.favourites.items);
  const downloadedTracks = useSelector((state: any) => state.offline.downloadedTracks);
  const { currentLyrics } = useSelector((state: any) => state.lyrics);
  const themeMode = useSelector((state: any) => state.theme.mode);
  const theme = getTheme(themeMode);

  // Determine active track
  const track = selectedTrackFromStore || {
    idTrack: params.trackId || '1',
    strTrack: 'Blinding Lights',
    strArtist: 'The Weeknd',
    strAlbum: 'After Hours',
    intDuration: '200000',
    strGenre: 'Synthwave',
    strTrackThumb: 'https://picsum.photos/seed/1/400/400',
  };

  const isFavourite = favourites.some((fav: any) => fav.idTrack === track.idTrack);
  const isDownloaded = !!downloadedTracks[track.idTrack];

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(parseInt(track.intDuration) || 180000);
  const [showLyrics, setShowLyrics] = useState(false);

  // Audio Ref (Web & Native Compatible HTML5 / Native Player)
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    dispatch(getLyrics(track.idTrack));

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const sampleIndex = Math.abs(parseInt(track.idTrack) || 0) % DEMO_AUDIO_STREAMS.length;
      const audioUrl = DEMO_AUDIO_STREAMS[sampleIndex];

      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onloadedmetadata = () => {
        if (audio.duration && !isNaN(audio.duration)) {
          setDurationMs(Math.round(audio.duration * 1000));
        }
      };

      audio.ontimeupdate = () => {
        setPositionMs(Math.round(audio.currentTime * 1000));
      };

      audio.onended = () => {
        setIsPlaying(false);
        setPositionMs(0);
      };

      // Autoplay upon entering screen
      audio.play().then(() => setIsPlaying(true)).catch((err) => {
        console.log('Autoplay prevented by browser:', err);
      });

      return () => {
        audio.pause();
        audioRef.current = null;
      };
    }
  }, [track.idTrack]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true));
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (percentage: number) => {
    const targetMs = Math.round((percentage / 100) * durationMs);
    setPositionMs(targetMs);
    if (audioRef.current) {
      audioRef.current.currentTime = targetMs / 1000;
    }
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const progressPercent = durationMs > 0 ? (positionMs / durationMs) * 100 : 0;
  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Feather name="chevron-down" size={28} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.topTitle}>PLAYING FROM ALBUM</Text>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setShowLyrics(!showLyrics)}
        >
          <Feather name="file-text" size={22} color={showLyrics ? theme.primary : theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Album Artwork or Lyrics View */}
        {showLyrics ? (
          <View style={styles.lyricsContainer}>
            <Text style={styles.lyricsHeader}>Synchronized Lyrics</Text>
            {currentLyrics && currentLyrics.length > 0 ? (
              currentLyrics.map((line: any, idx: number) => (
                <Text
                  key={idx}
                  style={[
                    styles.lyricLine,
                    positionMs >= line.timeMs && styles.activeLyricLine,
                  ]}
                >
                  {line.text}
                </Text>
              ))
            ) : (
              <Text style={styles.lyricLine}>Loading lyrics...</Text>
            )}
          </View>
        ) : (
          <View style={styles.artworkContainer}>
            <Image
              source={{ uri: track.strTrackThumb || 'https://picsum.photos/400' }}
              style={styles.artwork}
            />
          </View>
        )}

        {/* Track Title & Artist */}
        <View style={styles.metadataContainer}>
          <View style={styles.titleWrapper}>
            <Text style={styles.trackTitle} numberOfLines={1}>
              {track.strTrack}
            </Text>
            <Text style={styles.artistName} numberOfLines={1}>
              {track.strArtist} • {track.strAlbum}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.favouriteBtn}
            onPress={() => dispatch(toggleFavourite(track))}
          >
            <Feather
              name="heart"
              size={24}
              color={isFavourite ? theme.error : theme.textMuted}
              fill={isFavourite ? theme.error : 'transparent'}
            />
          </TouchableOpacity>
        </View>

        {/* Progress Bar & Seek Bar */}
        <View style={styles.progressContainer}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.progressBarBackground}
            onPress={(e) => {
              const { locationX } = e.nativeEvent;
              const width = 300; // standard bar width fallback
              const percent = Math.min(100, Math.max(0, (locationX / width) * 100));
              handleSeek(percent);
            }}
          >
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </TouchableOpacity>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatTime(positionMs)}</Text>
            <Text style={styles.timeText}>{formatTime(durationMs)}</Text>
          </View>
        </View>

        {/* Media Controls (Previous, Play/Pause, Next) */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={styles.controlIcon}
            onPress={() => {
              if (isDownloaded) {
                dispatch(removeTrack(track.idTrack));
              } else {
                dispatch(downloadTrack(track));
              }
            }}
          >
            <Feather
              name={isDownloaded ? 'check-circle' : 'download-cloud'}
              size={22}
              color={isDownloaded ? theme.primary : theme.textMuted}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlIcon}>
            <Feather name="skip-back" size={28} color={theme.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.playPauseBtn} onPress={togglePlayPause}>
            <Feather
              name={isPlaying ? 'pause' : 'play'}
              size={32}
              color="#fff"
              style={{ marginLeft: isPlaying ? 0 : 4 }}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlIcon}>
            <Feather name="skip-forward" size={28} color={theme.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlIcon}>
            <Feather name="repeat" size={22} color={theme.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 8,
    },
    topTitle: {
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 1.2,
      color: theme.textSecondary,
    },
    iconBtn: {
      padding: 8,
    },
    scrollContent: {
      paddingHorizontal: 24,
      paddingBottom: 40,
      alignItems: 'center',
    },
    artworkContainer: {
      marginVertical: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.35,
      shadowRadius: 15,
      elevation: 10,
    },
    artwork: {
      width: 280,
      height: 280,
      borderRadius: 16,
      backgroundColor: theme.surface,
    },
    lyricsContainer: {
      width: '100%',
      height: 280,
      marginVertical: 24,
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.border,
    },
    lyricsHeader: {
      fontSize: 14,
      fontWeight: 'bold',
      color: theme.primary,
      marginBottom: 12,
      textAlign: 'center',
    },
    lyricLine: {
      fontSize: 15,
      color: theme.textMuted,
      marginBottom: 8,
      textAlign: 'center',
    },
    activeLyricLine: {
      fontSize: 17,
      fontWeight: 'bold',
      color: theme.primary,
    },
    metadataContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 24,
    },
    titleWrapper: {
      flex: 1,
      marginRight: 16,
    },
    trackTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    artistName: {
      fontSize: 15,
      color: theme.textSecondary,
    },
    favouriteBtn: {
      padding: 8,
    },
    progressContainer: {
      width: '100%',
      marginBottom: 32,
    },
    progressBarBackground: {
      height: 6,
      width: '100%',
      backgroundColor: theme.border,
      borderRadius: 3,
      overflow: 'hidden',
    },
    progressBarFill: {
      height: '100%',
      backgroundColor: theme.primary,
      borderRadius: 3,
    },
    timeRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 8,
    },
    timeText: {
      fontSize: 12,
      color: theme.textMuted,
    },
    controlsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      paddingHorizontal: 8,
    },
    controlIcon: {
      padding: 12,
    },
    playPauseBtn: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: theme.primary,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 8,
      elevation: 6,
    },
  });
