import { StyleSheet, Text, TouchableOpacity, View, Modal } from 'react-native';
import React from 'react';

interface OrderCompleteScreenProps {
  visible: boolean;
  onTrackOrder: () => void;
  onContinueShopping: () => void;
}

const OrderCompleteScreen: React.FC<OrderCompleteScreenProps> = ({ 
  visible, 
  onTrackOrder, 
  onContinueShopping 
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onContinueShopping}
    >
      <View style={styles.container}>
        <View style={styles.content}>
          {/* Success Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.outerCircle}>
              <View style={styles.innerCircle}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            </View>
          </View>

          {/* Congratulations Text */}
          <Text style={styles.title}>Congratulations!!!</Text>
          <Text style={styles.message}>
            Your order have been taken and{'\n'}is being attended to
          </Text>

          {/* Track Order Button */}
          <TouchableOpacity 
            style={styles.trackButton}
            onPress={onTrackOrder}
            activeOpacity={0.8}
          >
            <Text style={styles.trackButtonText}>Track order</Text>
          </TouchableOpacity>

          {/* Continue Shopping Button */}
          <TouchableOpacity 
            style={styles.continueButton}
            onPress={onContinueShopping}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>Continue shopping</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default OrderCompleteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  content: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },

  iconContainer: {
    marginBottom: 32,
  },

  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(76, 217, 100, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  innerCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4CD964',
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkmark: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#27214D',
    marginBottom: 16,
    textAlign: 'center',
  },

  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },

  trackButton: {
    width: '100%',
    backgroundColor: '#FFA451',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 16,
    alignItems: 'center',
  },

  trackButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  continueButton: {
    width: '100%',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFA451',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },

  continueButtonText: {
    color: '#FFA451',
    fontSize: 16,
    fontWeight: '600',
  },
});
