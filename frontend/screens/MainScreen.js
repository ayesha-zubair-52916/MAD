

import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { collection, addDoc, onSnapshot, query, where, deleteDoc, doc } from "firebase/firestore";
import { auth, db } from "../../firebase";
import { globalStyles } from "../styling/globalStyles";
import { signOut } from "firebase/auth";

export default function MainScreen({ navigation }) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ loader state

  // ➜ Add Note
  const addNote = async () => {
    if (!note.trim()) return;

    await addDoc(collection(db, "notes"), {
      text: note,
      userId: auth.currentUser.uid,
      createdAt: Date.now(),
    });

    setNote("");
  };

  // ➜ Delete Note
  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error) {
      alert(error.message);
    }
  };

  // ➜ Fetch Notes
  useEffect(() => {
    const q = query(
      collection(db, "notes"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotes(data);
      setLoading(false); // ✅ stop loader when data arrives
    });

    return unsub;
  }, []);

  // ✅ LOADER
  if (loading) return <ActivityIndicator style={{ marginTop: 50 }} size="large" />;

  return (
    <View style={globalStyles.container}>

      <Text style={globalStyles.title}>Dashboard</Text>

      <TextInput
        placeholder="Write a note..."
        value={note}
        onChangeText={setNote}
        style={globalStyles.input}
      />

      <TouchableOpacity style={globalStyles.button} onPress={addNote}>
        <Text style={globalStyles.buttonText}>Add Note</Text>
      </TouchableOpacity>

      <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "600" }}>
        Your Notes ({notes.length})
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={globalStyles.card}>
            <Text>{item.text}</Text>

            {/* ✅ DELETE BUTTON */}
            <TouchableOpacity
              onPress={() => deleteNote(item.id)}
              style={{
                marginTop: 10,
                backgroundColor: "#ef4444",
                padding: 6,
                borderRadius: 8,
                alignSelf: "flex-start"
              }}
            >
              <Text style={{ color: "#fff", fontSize: 12 }}>Delete</Text>
            </TouchableOpacity>

          </View>
        )}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate("Movies")}
        style={globalStyles.button}
      >
        <Text style={globalStyles.buttonText}>Go to Movies</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[globalStyles.button, { backgroundColor: "red", marginTop: 10 }]}
        onPress={handleLogout}
      >
        <Text style={globalStyles.buttonText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
}