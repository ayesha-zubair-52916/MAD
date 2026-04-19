import React, { useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import SimpleModal from './frontend/SimpleModal';
import ModalInline from './frontend/ModalInline';
import Modal3 from './frontend/Modal3';
import SimpleFormik from './frontend/SimpleFormik';
import FormikDestructuring from './frontend/FormikDestructuring';
import FormikModal from './frontend/FormikModal';

//simple modal
// export default function App() {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center' }}>
      
//       <Button 
//         title="Open Modal" 
//         onPress={() => setVisible(true)} 
//       />

//       <SimpleModal 
//         visible={visible} 
//         setVisible={setVisible} 
//       />

//     </View>
//   );
// }


// Modal with inline styling
// export default function App() {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center' }}>
      
//       <Button 
//         title="Open Modal" 
//         onPress={() => setVisible(true)} 
//       />

//       <ModalInline
//         visible={visible} 
//         setVisible={setVisible} 
//       />

//     </View>
//   );
// }


//modal with global styling
// export default function App() {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View style={styles.container}>

//       {/* Background Content */}
//       <Text style={styles.text}>This is your main screen content</Text>
//       <Text style={styles.text}>It will be covered when modal opens</Text>

//       <Button 
//         title="Open Modal" 
//         onPress={() => setVisible(true)} 
//       />

//       {/* Modal */}
//       <Modal3 
//         visible={visible} 
//         setVisible={setVisible} 
//       />

//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   text: {
//     marginBottom: 10,
//   },
// });



//formik props
// export default function App() {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center' }}>
      
//       <SimpleFormik
//         onSubmitData={(data) => {
//           console.log("Form Data:", data);
//         }} 
//       />

//     </View>
//   );
// }


// formik destructuring
export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      
      <FormikDestructuring
        onSubmitData={(data) => {
          console.log("Submitted Data:", data);
        }} 
      />

    </View>
  );
}




// //formik modal
// export default function App() {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center' }}>

//       <Button
//         title="Open Formik Modal"
//         onPress={() => setVisible(true)}
//       />

//       <FormikModal
//         visible={visible}
//         setVisible={setVisible}
//       />

//     </View>
//   );
// }