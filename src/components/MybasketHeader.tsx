import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const MybasketHeader = () => {
    const navigation = useNavigation<any>();

  return (
    
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton}onPress={()=>navigation.navigate('Home')}>
        <Image
          source={require('../assets/back.png')}
          style={{ width: 18, height: 18, marginRight: 6 }}
        />
        <Text style={{ color: '#27214D', fontWeight: '600' }}>Go Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>My Basket</Text>
    </View>
    
  );
};

export default MybasketHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFA451',
    paddingVertical: 20,
    position: 'relative',
    height: 150,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});
