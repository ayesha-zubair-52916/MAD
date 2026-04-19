import React from 'react';
import { View, Text, TextInput, Button, Modal } from 'react-native';
import { Formik } from 'formik';

export default function FormikModal({ visible, setVisible }) {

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
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
      }}>

        <View style={{
          width: 300,
          backgroundColor: 'white',
          padding: 20
        }}>

          <Formik
            initialValues={{ name: '', email: '' }}
            onSubmit={(values) => {
              console.log("Form Submitted:", values);
              setVisible(false); // close modal after submit
            }}
          >
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values
            }) => (

              <View>

                <Text>Name</Text>
                <TextInput
                  placeholder="Enter name"
                  onChangeText={handleChange('name')}
                  onBlur={handleBlur('name')}
                  value={values.name}
                  style={{ borderWidth: 1, marginBottom: 10 }}
                />

                <Text>Email</Text>
                <TextInput
                  placeholder="Enter email"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  style={{ borderWidth: 1, marginBottom: 10 }}
                />

                <Button title="Submit" onPress={handleSubmit} />

                <Button 
                  title="Close" 
                  onPress={() => setVisible(false)} 
                />

              </View>

            )}
          </Formik>

        </View>

      </View>
    </Modal>
  );
}