import React from "react";
import { View, Text, TextInput, Button } from "react-native";
import { Formik } from "formik";

export default function SimpleFormik(props) {

  return (
    <Formik
      initialValues={{ name: "", email: "" }}
      onSubmit={(values) => {
       
          console.log(values);
        
      }}
    >
      {(formikProps) => (
        <View style={{ padding: 20 }}>

          <Text>Name</Text>
          <TextInput
            placeholder="Enter name"
            onChangeText={formikProps.handleChange("name")}
            onBlur={formikProps.handleBlur("name")}
            value={formikProps.values.name}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <Text>Email</Text>
          <TextInput
            placeholder="Enter email"
            onChangeText={formikProps.handleChange("email")}
            onBlur={formikProps.handleBlur("email")}
            value={formikProps.values.email}
            style={{ borderWidth: 1, marginBottom: 10 }}
          />

          <Button title="Submit" onPress={formikProps.handleSubmit} />

        </View>
      )}
    </Formik>
  );
}