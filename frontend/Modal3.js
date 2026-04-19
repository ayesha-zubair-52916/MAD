import React from 'react';
import { View, Text, Button, Modal, StyleSheet } from 'react-native';

export default function Modal3({ visible, setVisible }) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setVisible(false)}
    >
      {/* Overlay */}
      <View style={styles.overlay}>
        
        {/* Modal Box */}
        <View style={styles.modalBox}>
          <Text style={styles.title}>Proper Modal</Text>
          <Text>This is a clean modal with global styling.</Text>

          <Button 
            title="Close" 
            onPress={() => setVisible(false)} 
          />
        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 300,
    backgroundColor: 'white',
    padding: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 10,
  },
});