import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import SectionHeader from '../components/SectionHeader';
import MovieCard from '../components/MovieCard';
import { fetchMovies } from '../utils/api';

export default function HomeScreen() {
  const router = useRouter();
  const [topMovies, setTopMovies] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [indonesianMovies, setIndonesianMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        
        // Top 10 movies (using popular search terms)
        const topMoviesData = await fetchMovies('action');
        setTopMovies(topMoviesData.slice(0, 10));
        
        // Recommended movies
        const recommendedData = await fetchMovies('drama');
        setRecommendedMovies(recommendedData.slice(0, 10));
        
        // Indonesian movies
        const indonesianData = await fetchMovies('indonesia');
        setIndonesianMovies(indonesianData.slice(0, 10));
      } catch (error) {
        console.error('Error loading movies:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <TouchableOpacity 
        style={styles.searchBar}
        onPress={() => router.push('/search')}
      >
        <Ionicons name="search" size={20} color="#888" />
        <Text style={styles.searchText}>Search for movies...</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top 10 Movies Section */}
        <SectionHeader title="Top 10 Popular Movies" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {topMovies.map((movie) => (
            <View key={movie.imdbID} style={styles.horizontalCard}>
              <MovieCard movie={movie} />
            </View>
          ))}
        </ScrollView>

        {/* Recommended Movies Section */}
        <SectionHeader title="Recommended For You" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {recommendedMovies.map((movie) => (
            <View key={movie.imdbID} style={styles.horizontalCard}>
              <MovieCard movie={movie} />
            </View>
          ))}
        </ScrollView>

        {/* Indonesian Movies Section */}
        <SectionHeader title="Popular Indonesian Movies" />
        <View style={styles.grid}>
          {indonesianMovies.map((movie) => (
            <View key={movie.imdbID} style={styles.gridItem}>
              <MovieCard movie={movie} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c2c2c',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchText: {
    color: '#888',
    marginLeft: 10,
    fontSize: 16,
  },
  horizontalScroll: {
    marginBottom: 16,
  },
  horizontalCard: {
    width: 150,
    marginRight: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
});