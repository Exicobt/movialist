import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';

export default function RootLayout() {
  return (
    <View style={styles.container}>
      <Stack 
        screenOptions={{
          headerStyle: {
            backgroundColor: '#121212',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#121212',
          },
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'MoviaList',
            headerTitleAlign: 'left',
          }} 
        />
        <Stack.Screen 
          name="search" 
          options={{ 
            title: 'Search Movies',
            headerTitleAlign: 'center',
            presentation: 'modal',
          }} 
        />
        <Stack.Screen 
          name="details/[id]" 
          options={({ route }) => ({ 
            title: route.params?.title || 'Movie Details',
            headerTitleAlign: 'center',
          })} 
        />
      </Stack>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});