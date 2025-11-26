// src/services/musicService.js
import axios from 'axios';

const AUDIO_DB_API = 'https://www.theaudiodb.com/api/v1/json/2';

// Popular artists to fetch tracks from
const POPULAR_ARTISTS = [
  'Coldplay',
  'The Weeknd',
  'Ed Sheeran',
  'Taylor Swift',
  'Drake',
  'Adele',
  'Bruno Mars',
  'Billie Eilish'
];

export const fetchTracks = async () => {
  try {
    // Fetch tracks from multiple artists
    const randomArtist = POPULAR_ARTISTS[Math.floor(Math.random() * POPULAR_ARTISTS.length)];
    const response = await axios.get(
      `${AUDIO_DB_API}/track.php?m=2115888`
    );
    
    if (response.data.track) {
      // Add some additional mock data for better display
      return response.data.track.map((track, index) => ({
        ...track,
        idTrack: track.idTrack || String(Date.now() + index),
        strTrack: track.strTrack || 'Unknown Track',
        strArtist: track.strArtist || 'Unknown Artist',
        strAlbum: track.strAlbum || 'Unknown Album',
        intDuration: track.intDuration || '180000',
        strGenre: track.strGenre || 'Pop',
        intYearReleased: track.intYearReleased || '2023',
        strTrackThumb: track.strTrackThumb || `https://picsum.photos/seed/${track.idTrack}/400/400`,
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error fetching tracks:', error);
    // Return mock data as fallback
    return getMockTracks();
  }
};

export const searchTracks = async (query) => {
  try {
    if (!query || query.trim() === '') {
      return [];
    }

    const response = await axios.get(
      `${AUDIO_DB_API}/searchtrack.php?s=${encodeURIComponent(query)}`
    );
    
    if (response.data.track) {
      return response.data.track.map((track, index) => ({
        ...track,
        idTrack: track.idTrack || String(Date.now() + index),
        strTrack: track.strTrack || 'Unknown Track',
        strArtist: track.strArtist || 'Unknown Artist',
        strAlbum: track.strAlbum || 'Unknown Album',
        intDuration: track.intDuration || '180000',
        strGenre: track.strGenre || 'Pop',
        intYearReleased: track.intYearReleased || '2023',
        strTrackThumb: track.strTrackThumb || `https://picsum.photos/seed/${track.idTrack}/400/400`,
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error searching tracks:', error);
    return [];
  }
};

// Mock data fallback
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