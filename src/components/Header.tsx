import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const Header = () => {
      const navigation = useNavigation<any>();
  
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.menuButton} activeOpacity={0.7}>
        <Image 
          source={require('../assets/sidebar.png')}
          style={styles.menuIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.basketButton} activeOpacity={0.7}onPress={()=>navigation.navigate('mybasket')}>
        <Image 
          source={require('../assets/cart.png')}
          style={styles.cartIcon}
          resizeMode="contain"
        />
        <Text style={styles.basketText}>My basket</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 15,
    paddingBottom: 16,  },
  menuButton: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    width: 24,
    height: 16,
    tintColor: '#27214D',
  },
  basketButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIcon: {
    width: 32,
    height: 32,
    tintColor: '#FFA451',
  },
  basketText: {
    fontSize: 10,
    color: '#27214D',
    marginTop: 4,
    fontWeight: '500',
  },
})
