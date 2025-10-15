import { StyleSheet, Text, TouchableOpacity, View, FlatList, Image, TextInput, Modal } from 'react-native';
import React, { useState } from 'react';
import MybasketHeader from '../components/MybasketHeader';
import { useBasket } from '../context/BasketContext';
import OrderCompleteScreen from './OrderCompleteScreen';

const MyBasketScreen = () => {
  const { basket, updateQuantity, removeFromBasket, getTotalPrice } = useBasket();
  const [modalVisible, setModalVisible] = useState(false);
  const [orderCompleteVisible, setOrderCompleteVisible] = useState(false);

  const handlePayment = () => {
    setModalVisible(false);
    setOrderCompleteVisible(true);
  };

  const handleContinueShopping = () => {
    setOrderCompleteVisible(false);
  };

  const handleTrackOrder = () => {
    setOrderCompleteVisible(false);
    // Navigate to track order screen if you have one
  };


  const renderBasketItem = ({ item }: { item: any }) => (
    <View style={styles.itemCard}>
      <Image source={item.image} style={styles.itemImage} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₦ {(item.price * item.quantity).toLocaleString()}</Text>
        
        <View style={styles.quantityContainer}>
          <TouchableOpacity 
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
            activeOpacity={0.7}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>
          
          <Text style={styles.quantityText}>{item.quantity}</Text>
          
          <TouchableOpacity 
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
            activeOpacity={0.7}
            
          >
            <Text style={styles.quantityButtonTextOrange}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => removeFromBasket(item.id)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteIcon}>×</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <MybasketHeader />
      
      {/* Basket items list */}
      <View style={styles.listContainer}>
        {basket.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Your basket is empty</Text>
            <Text style={styles.emptySubText}>Add some delicious fruit salads!</Text>
          </View>
        ) : (
          <FlatList
            data={basket}
            renderItem={renderBasketItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* total and checkout section */}
      <View style={styles.paymentSection}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>₦ {getTotalPrice().toLocaleString()}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.checkoutButton, basket.length === 0 && styles.checkoutButtonDisabled]} 
          activeOpacity={0.8}
          disabled={basket.length === 0}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
      {/** Modal for Checkout */}
       <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
              activeOpacity={0.7}
            >
              <Text style={styles.closeIcon}>×</Text>
            </TouchableOpacity>

            <View style={styles.modalContent}>
              <Text style={styles.inputLabel}>Delivery address</Text>
              <TextInput 
                placeholder="10th avenue, Lekki, Lagos State"
                placeholderTextColor="#C2BDBD"
                style={styles.input}
              />

              <Text style={styles.inputLabel}>Number we can call</Text>
              <TextInput 
                placeholder="09090605708"
                placeholderTextColor="#C2BDBD"
                style={styles.input}
                keyboardType="phone-pad"
              />

              <View style={styles.paymentButtons}>
                <TouchableOpacity 
                  style={styles.paymentButton} 
                  activeOpacity={0.7}
                  onPress={handlePayment}
                >
                  <Text style={styles.paymentButtonText}>Pay on delivery</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={styles.paymentButton} 
                  activeOpacity={0.7}
                  onPress={handlePayment}
                >
                  <Text style={styles.paymentButtonText}>Pay with card</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Order Complete Success Modal */}
      <OrderCompleteScreen
        visible={orderCompleteVisible}
        onTrackOrder={handleTrackOrder}
        onContinueShopping={handleContinueShopping}
      />
    </View>
    
  );
};

export default MyBasketScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    justifyContent: 'space-between',
  },

  paymentSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },

  totalLabel: {
    color: '#999',
    fontSize: 14,
  },

  totalAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#27214D',
  },

  checkoutButton: {
    backgroundColor: '#FFA451',
    borderRadius: 15,
    paddingVertical: 14,
    paddingHorizontal: 28,
    width:200
  },

  checkoutText: {
    
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  checkoutButtonDisabled: {
    backgroundColor: '#CCC',
    opacity: 0.5,
  },

  listContainer: {
    flex: 1,
    paddingBottom: 100,
  },

  listContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
  },

  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },

  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },

  itemDetails: {
    flex: 1,
    marginLeft: 16,
  },

  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#27214D',
    marginBottom: 4,
  },

  itemPrice: {
    fontSize: 14,
    color: '#FFA451',
    fontWeight: '600',
    marginBottom: 8,
  },

  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F3F1F1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  quantityButtonText: {
    fontSize: 18,
    color: '#27214D',
    fontWeight: '400',
  },

  quantityButtonTextOrange: {
    fontSize: 18,
    color: '#FFA451',
    fontWeight: '400',
  },

  quantityText: {
    fontSize: 16,
    color: '#27214D',
    fontWeight: '500',
    minWidth: 24,
    textAlign: 'center',
  },

  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  deleteIcon: {
    fontSize: 24,
    color: '#FF4444',
    fontWeight: '300',
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },

  emptyText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#27214D',
    marginBottom: 8,
  },

  emptySubText: {
    fontSize: 14,
    color: '#999',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    width: '100%',
    height: 450,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingTop: 20,
  },

  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F3F3',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },

  closeIcon: {
    fontSize: 28,
    color: '#27214D',
    fontWeight: '300',
  },

  modalContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  inputLabel: {
    fontSize: 16,
    color: '#27214D',
    fontWeight: '500',
    marginBottom: 12,
    marginTop: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#F3F1F1',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#27214D',
    backgroundColor: '#F9F9F9',
  },

  paymentButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    gap: 16,
  },

  paymentButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#FFA451',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  paymentButtonText: {
    color: '#FFA451',
    fontSize: 16,
    fontWeight: '500',
  },
});
