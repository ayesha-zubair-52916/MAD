import React from 'react';
import { View, Text, Button, Modal } from 'react-native';

export default function SimpleModal({ visible, setVisible }) {
  return (
    <Modal 
      visible={visible} 
      animationType="slide"
    >
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        
        <Text>This is a Modal</Text>

        <Button 
          title="Close Modal" 
          onPress={() => setVisible(false)} 
        />

      </View>
    </Modal>
  );
}