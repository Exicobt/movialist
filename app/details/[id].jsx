import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { fetchMovieDetails } from '../../utils/api';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovieDetails = async () => {
      try {
        setLoading(true);
        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);
      } catch (error) {
        console.error('Error loading movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle" size={48} color="#888" />
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/2c2c2c/ffffff?text=No+Image' }}
        style={styles.poster}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>{movie.Title}</Text>
        
        <View style={styles.metaContainer}>
          <Text style={styles.metaText}>{movie.Year}</Text>
          <Text style={styles.metaSeparator}>•</Text>
          <Text style={styles.metaText}>{movie.Runtime}</Text>
          <Text style={styles.metaSeparator}>•</Text>
          <Text style={styles.metaText}>{movie.Rated}</Text>
        </View>

        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={20} color="#FFD700" />
          <Text style={styles.ratingText}>{movie.imdbRating}/10</Text>
          <Text style={styles.ratingVotes}>({movie.imdbVotes} votes)</Text>
        </View>

        <View style={styles.genreContainer}>
          {movie.Genre.split(', ').map((genre, index) => (
            <View key={index} style={styles.genreTag}>
              <Text style={styles.genreText}>{genre}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Plot</Text>
          <Text style={styles.plotText}>{movie.Plot}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Director:</Text>
            <Text style={styles.detailValue}>{movie.Director}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Writer:</Text>
            <Text style={styles.detailValue}>{movie.Writer}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Actors:</Text>
            <Text style={styles.detailValue}>{movie.Actors}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Language:</Text>
            <Text style={styles.detailValue}>{movie.Language}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Country:</Text>
            <Text style={styles.detailValue}>{movie.Country}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Awards:</Text>
            <Text style={styles.detailValue}>{movie.Awards}</Text>
          </View>
        </View>

        {movie.Website && movie.Website !== 'N/A' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Website</Text>
            <Text 
              style={styles.linkText}
              onPress={() => Linking.openURL(movie.Website)}
            >
              {movie.Website}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#888',
    marginTop: 16,
    fontSize: 16,
  },
  poster: {
    width: '100%',
    height: 450,
  },
  content: {
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metaText: {
    color: '#aaa',
    fontSize: 14,
  },
  metaSeparator: {
    color: '#aaa',
    marginHorizontal: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  ratingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 6,
  },
  ratingVotes: {
    color: '#aaa',
    fontSize: 14,
    marginLeft: 6,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  genreTag: {
    backgroundColor: '#2c2c2c',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: {
    color: '#fff',
    fontSize: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  plotText: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 24,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
    width: 80,
  },
  detailValue: {
    color: '#ccc',
    fontSize: 14,
    flex: 1,
  },
  linkText: {
    color: '#1E90FF',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});