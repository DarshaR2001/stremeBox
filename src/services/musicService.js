// src/services/musicService.js
import axios from 'axios';
import apiClient from './apiClient';

const USE_CUSTOM_BACKEND = process.env.EXPO_PUBLIC_USE_CUSTOM_BACKEND === 'true';
const AUDIO_DB_API = 'https://www.theaudiodb.com/api/v1/json/2';

export const fetchTracks = async () => {
  if (USE_CUSTOM_BACKEND) {
    try {
      const response = await apiClient.get('/tracks');
      const data = response.data?.tracks || response.data;
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch (error) {
      console.warn('Custom backend fetch failed, falling back to mock data:', error.message);
    }
  }

  try {
    const response = await axios.get(`${AUDIO_DB_API}/track.php?m=2115888`);
    
    if (response.data && Array.isArray(response.data.track) && response.data.track.length > 0) {
      return response.data.track.map((track, index) => ({
        ...track,
        idTrack: String(track.idTrack || index + 1),
        strTrack: track.strTrack || 'Unknown Track',
        strArtist: track.strArtist || 'Unknown Artist',
        strAlbum: track.strAlbum || 'Unknown Album',
        intDuration: track.intDuration || '180000',
        strGenre: track.strGenre || 'Pop',
        intYearReleased: track.intYearReleased || '2023',
        strTrackThumb: track.strTrackThumb || `https://picsum.photos/seed/${track.idTrack || index + 1}/400/400`,
      }));
    }
    
    // If external API returns empty or null, fallback to rich mock data
    return getMockTracks();
  } catch (error) {
    console.error('Error fetching tracks from API:', error);
    return getMockTracks();
  }
};

export const searchTracks = async (query) => {
  if (!query || query.trim() === '') {
    return [];
  }

  if (USE_CUSTOM_BACKEND) {
    try {
      const response = await apiClient.get(`/tracks/search?q=${encodeURIComponent(query)}`);
      return response.data?.tracks || response.data || [];
    } catch (error) {
      console.warn('Custom backend search failed:', error.message);
    }
  }

  try {
    const response = await axios.get(
      `${AUDIO_DB_API}/searchtrack.php?s=${encodeURIComponent(query)}`
    );
    
    if (response.data && Array.isArray(response.data.track) && response.data.track.length > 0) {
      return response.data.track.map((track, index) => ({
        ...track,
        idTrack: String(track.idTrack || index + 1),
        strTrack: track.strTrack || 'Unknown Track',
        strArtist: track.strArtist || 'Unknown Artist',
        strAlbum: track.strAlbum || 'Unknown Album',
        intDuration: track.intDuration || '180000',
        strGenre: track.strGenre || 'Pop',
        intYearReleased: track.intYearReleased || '2023',
        strTrackThumb: track.strTrackThumb || `https://picsum.photos/seed/${track.idTrack || index + 1}/400/400`,
      }));
    }
    
    // Filter mock tracks by search query if external API fails or yields 0 results
    const mock = getMockTracks();
    const q = query.toLowerCase();
    return mock.filter(
      (t) =>
        t.strTrack.toLowerCase().includes(q) ||
        t.strArtist.toLowerCase().includes(q) ||
        t.strAlbum.toLowerCase().includes(q)
    );
  } catch (error) {
    console.error('Error searching tracks:', error);
    return [];
  }
};

export const fetchTrackLyrics = async (trackId) => {
  if (USE_CUSTOM_BACKEND) {
    try {
      const response = await apiClient.get(`/tracks/${trackId}/lyrics`);
      return response.data?.lines || response.data || [];
    } catch (error) {
      console.warn('Custom lyrics fetch failed, using fallback lyrics:', error.message);
    }
  }

  return [
    { timeMs: 0, text: '♪ (Intro Music) ♪' },
    { timeMs: 12000, text: 'I hit the road again under the starlight' },
    { timeMs: 18000, text: 'Searching for a rhythm in the quiet night' },
    { timeMs: 25000, text: 'Every sound brings me closer to home' },
    { timeMs: 32000, text: 'StreamBox playing through the headphones stereo' },
    { timeMs: 40000, text: '♪ (Chorus Drop) ♪' },
  ];
};

// Rich Mock Tracks Fallback
const getMockTracks = () => {
  return [
    {
      idTrack: '1',
      strTrack: 'Blinding Lights',
      strArtist: 'The Weeknd',
      strAlbum: 'After Hours',
      intDuration: '200000',
      strGenre: 'Synthwave',
      intYearReleased: '2020',
      strTrackThumb: 'https://picsum.photos/seed/1/400/400',
      strDescriptionEN: 'A synthwave masterpiece that topped charts worldwide.',
    },
    {
      idTrack: '2',
      strTrack: 'Shape of You',
      strArtist: 'Ed Sheeran',
      strAlbum: 'Divide',
      intDuration: '233000',
      strGenre: 'Pop',
      intYearReleased: '2017',
      strTrackThumb: 'https://picsum.photos/seed/2/400/400',
      strDescriptionEN: 'One of the best-selling digital singles of all time.',
    },
    {
      idTrack: '3',
      strTrack: 'Bad Guy',
      strArtist: 'Billie Eilish',
      strAlbum: 'When We All Fall Asleep',
      intDuration: '194000',
      strGenre: 'Alternative',
      intYearReleased: '2019',
      strTrackThumb: 'https://picsum.photos/seed/3/400/400',
      strDescriptionEN: 'Grammy-winning alternative pop sensation.',
    },
    {
      idTrack: '4',
      strTrack: 'Levitating',
      strArtist: 'Dua Lipa',
      strAlbum: 'Future Nostalgia',
      intDuration: '203000',
      strGenre: 'Disco-Pop',
      intYearReleased: '2020',
      strTrackThumb: 'https://picsum.photos/seed/4/400/400',
      strDescriptionEN: 'Infectious disco-pop that dominated dance floors.',
    },
    {
      idTrack: '5',
      strTrack: 'As It Was',
      strArtist: 'Harry Styles',
      strAlbum: "Harry's House",
      intDuration: '167000',
      strGenre: 'Pop',
      intYearReleased: '2022',
      strTrackThumb: 'https://picsum.photos/seed/5/400/400',
      strDescriptionEN: 'Chart-topping hit from Harry Styles.',
    },
    {
      idTrack: '6',
      strTrack: 'Anti-Hero',
      strArtist: 'Taylor Swift',
      strAlbum: 'Midnights',
      intDuration: '200000',
      strGenre: 'Pop',
      intYearReleased: '2022',
      strTrackThumb: 'https://picsum.photos/seed/6/400/400',
      strDescriptionEN: 'Self-reflective anthem from Midnights album.',
    },
  ];
};