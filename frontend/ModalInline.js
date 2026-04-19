import React from 'react';
import { View, Text, Button, Modal } from 'react-native';

export default function ModalInline({ visible, setVisible }) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setVisible(false)}
    >
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
        
        <View style={{ 
          width: 350, 
          padding: 20, 
          backgroundColor: 'black' 
        }}>
          
          <Text style={{color:'white'}}>This is a modal</Text>

          <Button 
            title="Close" 
            onPress={() => setVisible(false)} 
          />

        </View>

      </View>
    </Modal>
  );
}