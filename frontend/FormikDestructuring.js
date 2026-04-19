import React from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { Formik } from 'formik';

export default function FormikDestructuring({ onSubmitData }) {

  return (
    <Formik
      initialValues={{ name: '', email: '' }}
      onSubmit={(values) => {
        onSubmitData ? onSubmitData(values) : console.log(values);
      }}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values
      }) => (

        <View style={{ padding: 20 }}>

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

        </View>

      )}
    </Formik>
  );
}