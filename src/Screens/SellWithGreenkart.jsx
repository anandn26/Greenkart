import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getDatabase, ref as dbRef, push } from "firebase/database";
import { auth, app } from "../firebaseConfig"; // your firebase setup

const SellWithGreenKart = () => {
  const [plantName, setPlantName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const uploadPlant = async () => {
    if (!plantName || !description || !price || !category || !quantity || !image) {
      Alert.alert("Error", "Please fill all fields and select an image");
      return;
    }

    try {
      setLoading(true);
      const storage = getStorage(app);
      const db = getDatabase(app);

      const imageRef = ref(storage, `plants/${Date.now()}.jpg`);
      const img = await fetch(image);
      const bytes = await img.blob();

      await uploadBytes(imageRef, bytes);
      const imageUrl = await getDownloadURL(imageRef);

      const newPlantRef = push(dbRef(db, "plants"));
      await newPlantRef.set({
        name: plantName,
        description: description,
        price: price,
        category: category,
        quantity: quantity,
        image: imageUrl,
        sellerId: auth.currentUser ? auth.currentUser.uid : "guest",
        sellerName: auth.currentUser ? auth.currentUser.email : "Guest",
      });

      Alert.alert("Success", "Your plant has been uploaded!");
      setPlantName("");
      setDescription("");
      setPrice("");
      setCategory("");
      setQuantity("");
      setImage(null);
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to upload plant");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Sell with GreenKart</Text>

      <TouchableOpacity onPress={pickImage} style={styles.imagePicker}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={{ color: "#555" }}>Select Image</Text>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Plant Name"
        value={plantName}
        onChangeText={setPlantName}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="Category (Indoor/Outdoor/Flowering)"
        value={category}
        onChangeText={setCategory}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <TouchableOpacity style={styles.button} onPress={uploadPlant} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Uploading..." : "Upload Plant"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2e7d32",
    marginBottom: 20,
    textAlign: "center",
  },
  imagePicker: {
    height: 150,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2e7d32",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});

export default SellWithGreenKart;
