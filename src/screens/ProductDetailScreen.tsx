import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useBasket } from '../context/BasketContext';

type RootStackParamList = {
  Home: undefined;
  ProductDetail: {
    name: string;
    price: number;
    image: any;
  };
};

type ProductDetailScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProductDetail'>;
  route: RouteProp<RootStackParamList, 'ProductDetail'>;
};

const ProductDetailScreen = ({
  navigation,
  route,
}: ProductDetailScreenProps) => {
  const { name, price, image } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToBasket } = useBasket();

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToBasket = () => {
    addToBasket({
      name,
      price,
      image,
      quantity,
    });
    Alert.alert(
      'Added to Basket',
      `${quantity} x ${name} added to your basket!`,
      [
        {
          text: 'Continue Shopping',
          style: 'cancel',
        },
        {
          text: 'View Basket',
          onPress: () => navigation.navigate('mybasket' as any),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section with Orange Background */}
        <View style={styles.headerSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
          >
            <Image
              source={require('../assets/back.png')}
              style={styles.backIcon}
            />
            <Text style={styles.backText}>Go back</Text>
          </TouchableOpacity>

          <View style={styles.imageContainer}>
            <Image source={image} style={styles.productImage} />
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          <Text style={styles.productName}>{name}</Text>

          {/* Quantity and Price Row */}
          <View style={styles.quantityPriceRow}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleDecrement}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.quantityText}>{quantity}</Text>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleIncrement}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonTextOrange}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.priceContainer}>
              <Text style={styles.currency}>₦</Text>
              <Text style={styles.price}>
                {(price * quantity).toLocaleString()}
              </Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* One Pack Contains Section */}
          <View style={styles.packSection}>
            <Text style={styles.packTitle}>One Pack Contains:</Text>
            <View style={styles.packUnderline} />
          </View>

          <Text style={styles.packDescription}>
            Red Quinoa, Lime, Honey, Blueberries, Strawberries, Mango, Fresh
            mint.
          </Text>

          {/* Description */}
          <Text style={styles.description}>
            If you are looking for a new fruit salad to eat today, quinoa is the
            perfect brunch for you. make
          </Text>

          {/* Bottom Actions */}
          <View style={styles.bottomActions}>
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => setIsFavorite(!isFavorite)}
              activeOpacity={0.7}
            >
              <Text style={styles.heartIcon}>{isFavorite ? '♥' : '♡'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.addToBasketButton}
              activeOpacity={0.8}
              onPress={handleAddToBasket}
            >
              <Text style={styles.addToBasketText}>Add to basket</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFA451',
  },
  headerSection: {
    backgroundColor: '#FFA451',
    paddingTop: 50,
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backIcon: {
    fontSize: 20,
    color: '#27214D',
    marginRight: 8,
  },
  backText: {
    fontSize: 16,
    color: '#27214D',
    fontWeight: '500',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  contentSection: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 30,
    paddingHorizontal: 24,
    paddingBottom: 40,
    minHeight: 400,
  },
  productName: {
    fontSize: 32,
    fontWeight: '500',
    color: '#27214D',
    marginBottom: 20,
  },
  quantityPriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F1F1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  quantityButtonText: {
    fontSize: 20,
    color: '#27214D',
    fontWeight: '400',
  },
  quantityButtonTextOrange: {
    fontSize: 20,
    color: '#FFA451',
    fontWeight: '400',
  },
  quantityText: {
    fontSize: 24,
    color: '#27214D',
    fontWeight: '400',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#27214D',
  },
  price: {
    fontSize: 24,
    fontWeight: '500',
    color: '#27214D',
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F1F1',
    marginVertical: 20,
  },
  packSection: {
    marginBottom: 12,
  },
  packTitle: {
    fontSize: 20,
    fontWeight: '500',
    color: '#27214D',
    marginBottom: 8,
  },
  packUnderline: {
    width: 60,
    height: 2,
    backgroundColor: '#FFA451',
  },
  packDescription: {
    fontSize: 16,
    color: '#27214D',
    lineHeight: 24,
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    color: '#646464',
    lineHeight: 22,
    marginBottom: 30,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  favoriteButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FFA451',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    fontSize: 24,
    color: '#FFA451',
  },
  addToBasketButton: {
    flex: 1,
    backgroundColor: '#FFA451',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToBasketText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});
