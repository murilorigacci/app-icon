import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={[styles.retangulo]} >
        <Feather name="menu" size={24} color="#00bfd8" />
       <Text style={styles.text}>Minha Conta</Text>
       <Feather name="user" size={24} color="#00bfd8" />
       </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    marginTop: 50,
  },

  retangulo: {
    width: 400,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#1b1b1b',
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 10,
  },

  text: {
    color: '#e2e2e2',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 15, 
  },

});