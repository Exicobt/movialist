import React, { useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
  ActivityIndicator,
  Text,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMovies } from '../hooks/useMovies';
import MovieCard from '../components/MovieCard';

export default function SearchScreen() {
  const [searchTerm, setSearchTerm] = useState('');
  const { movies, loading, error } = useMovies(searchTerm);
  const router = useRouter();

  const handleMoviePress = (movie) => {
    router.push({
      pathname: `/details/${movie.imdbID}`,
      params: { title: movie.Title }
    });
  };

  const renderMovieItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleMoviePress(item)}>
      <MovieCard movie={item} />
    </TouchableOpacity>
  );

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {/* Search Input */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#888" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#888"
            value={searchTerm}
            onChangeText={setSearchTerm}
            autoFocus
          />
          {searchTerm.length > 0 && (
            <Ionicons 
              name="close-circle" 
              size={20} 
              color="#888" 
              style={styles.clearIcon}
              onPress={() => setSearchTerm('')}
            />
          )}
        </View>

        {/* Results */}
        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : error ? (
          <View style={styles.centerContainer}>
            <Ionicons name="alert-circle" size={48} color="#888" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <FlatList
            data={movies}
            keyExtractor={(item) => item.imdbID}
            renderItem={renderMovieItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              searchTerm ? (
                <View style={styles.centerContainer}>
                  <Ionicons name="film-outline" size={48} color="#888" />
                  <Text style={styles.emptyText}>No movies found</Text>
                </View>
              ) : (
                <View style={styles.centerContainer}>
                  <Ionicons name="search" size={48} color="#888" />
                  <Text style={styles.emptyText}>Search for movies</Text>
                </View>
              )
            }
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c2c2c',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 12,
  },
  clearIcon: {
    marginLeft: 10,
  },
  list: {
    paddingBottom: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#888',
    marginTop: 16,
    fontSize: 16,
  },
  emptyText: {
    color: '#888',
    marginTop: 16,
    fontSize: 16,
  },
});