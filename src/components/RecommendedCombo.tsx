import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  ProductDetail: {
    name: string;
    price: number;
    image: any;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RecommendedCombo = () => {
  const navigation = useNavigation<NavigationProp>();
  const Recommended = [
    {
      id: 1,
      name: 'Honey lime combo',
      price: 2000,
      image: require('../assets/food1.png'),
    },
    {
      id: 2,
      name: 'Berry mango combo',
      price: 8000,
      image: require('../assets/food2.png'),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recommended Combo</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {Recommended.map(item => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ProductDetail', {
              name: item.name,
              price: item.price,
              image: item.image
            })}
          >
            <TouchableOpacity style={styles.heartButton} activeOpacity={0.7}>
              <Image source={require('../assets/heart.png')} />
            </TouchableOpacity>

            <Image source={item.image} style={styles.image} />

            <Text style={styles.comboName}>{item.name}</Text>

            <View style={styles.priceContainer}>
              <Image source={require('../assets/money.png')} />
              <Text style={styles.price}>{item.price.toLocaleString()}</Text>

              <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
                <Image source={require('../assets/plus.png')} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default RecommendedCombo;

const styles = StyleSheet.create({
  container: {
    marginTop: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
    color: '#27214D',
    marginLeft: 24,
    marginBottom: 16,
  },
  scrollContent: {
    paddingLeft: 23,
    paddingRight: 24,
      
  },
  card: {
    width: 170,
    
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  heartButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    fontSize: 20,
    color: '#FFA451',
  },
  image: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 8,
  },
  comboName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#27214D',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  currency: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFA451',
  },
  price: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFA451',
    marginLeft: 4,
    flex: 1,
  },
  addButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF9F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFA451',
  },
  addIcon: {
    fontSize: 18,
    color: '#FFA451',
    fontWeight: '500',
  },
});
