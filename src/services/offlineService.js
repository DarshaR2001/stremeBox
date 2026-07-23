// src/services/offlineService.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';

const OFFLINE_INDEX_KEY = '@streambox_offline_tracks';
const DOWNLOAD_DIR = `${FileSystem.documentDirectory}streambox_downloads/`;

const ensureDirectoryExists = async () => {
  const dirInfo = await FileSystem.getInfoAsync(DOWNLOAD_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(DOWNLOAD_DIR, { intermediates: true });
  }
};

export const downloadTrack = async (track, onProgress) => {
  try {
    await ensureDirectoryExists();

    const audioUrl = track.audioUrl || track.strTrackThumb; // Fallback audio URL
    const fileExtension = audioUrl.endsWith('.mp3') ? 'mp3' : 'jpg';
    const localAudioUri = `${DOWNLOAD_DIR}track_${track.idTrack}.${fileExtension}`;

    const downloadResumable = FileSystem.createDownloadResumable(
      audioUrl,
      localAudioUri,
      {},
      (downloadProgress) => {
        const progress =
          (downloadProgress.totalBytesWritten /
            downloadProgress.totalBytesExpectedToWrite) *
          100;
        if (onProgress) {
          onProgress(Math.min(100, Math.max(0, Math.round(progress))));
        }
      }
    );

    const result = await downloadResumable.downloadAsync();
    
    if (result && result.uri) {
      const storedIndex = await getOfflineTracks();
      const updatedIndex = {
        ...storedIndex,
        [track.idTrack]: {
          ...track,
          localAudioUri: result.uri,
          downloadedAt: new Date().toISOString(),
        },
      };
      await AsyncStorage.setItem(OFFLINE_INDEX_KEY, JSON.stringify(updatedIndex));
      return updatedIndex[track.idTrack];
    }
    throw new Error('Download failed');
  } catch (error) {
    console.error('Error downloading track:', error);
    throw error;
  }
};

export const removeDownloadedTrack = async (trackId) => {
  try {
    const storedIndex = await getOfflineTracks();
    const trackData = storedIndex[trackId];

    if (trackData && trackData.localAudioUri) {
      const fileInfo = await FileSystem.getInfoAsync(trackData.localAudioUri);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(trackData.localAudioUri);
      }
    }

    delete storedIndex[trackId];
    await AsyncStorage.setItem(OFFLINE_INDEX_KEY, JSON.stringify(storedIndex));
    return trackId;
  } catch (error) {
    console.error('Error removing downloaded track:', error);
    throw error;
  }
};

export const getOfflineTracks = async () => {
  try {
    const stored = await AsyncStorage.getItem(OFFLINE_INDEX_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading offline tracks:', error);
    return {};
  }
};
