import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/FontAwesome";
import Entypo from "react-native-vector-icons/Entypo";

const DataList = ({ navigation }) => {
  const [mobile, setMobile] = useState("");
  const [mobileError, setMobileError] = useState(""); // Inline validation state

  const handleLogin = async () => {
    // Inline validation
    if (!/^\d{10}$/.test(mobile)) {
      setMobileError("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      setMobileError(""); // Clear error if valid
      await AsyncStorage.setItem("mobile", mobile);
      navigation.navigate("DashBoard");
    } catch (e) {
      console.log("Saving error:", e);
    }
  };

  return (
    <View style={styles.main}>
      <Text style={styles.pName}>WELCOME</Text>

      <View style={styles.inputContainer}>
        <Icon name="user" size={20} style={styles.icon} />
        <TextInput
          style={styles.inputBox}
          placeholder="Mobile Number"
          keyboardType="number-pad"
          maxLength={10}
          value={mobile}
          onChangeText={(text) => {
            setMobile(text);
            if (text.length === 10 && /^\d{10}$/.test(text)) {
              setMobileError("");
            } else {
              setMobileError("Enter a valid 10-digit number");
            }
          }}
        />
      </View>
      {mobileError ? <Text style={styles.errorText}>{mobileError}</Text> : null}

      <View style={styles.inputContainer}>
        <Icon name="lock" size={20} style={styles.icon} />
        <TextInput
          style={styles.inputBox}
          placeholder="Password"
          secureTextEntry
        />
      </View>

      <TouchableOpacity style={styles.buttonStyle} onPress={handleLogin}>
        <Entypo name="login" size={20} style={{ color: "white", marginRight: 8 }} />
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgetText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("DataList")}>
        <Text style={styles.forgetText}>Go to Data List</Text>
      </TouchableOpacity>

      <View style={styles.signUpContainer}>
        <Text style={styles.signText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("FormData")}>
          <Text style={styles.signTextLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <Icon.Button name="facebook" backgroundColor="purple" onPress={() => {}}>
        <Text style={styles.fbText}>Login with Facebook</Text>
      </Icon.Button>

      <View style={{ margin: 30 }}>
        <Icon.Button name="google" backgroundColor="purple" onPress={() => {}}>
          <Text style={styles.fbText}>Login with Google</Text>
        </Icon.Button>
        <View style={{ margin: 15 }} />
        <Icon.Button name="apple" backgroundColor="purple" onPress={() => {}}>
          <Text style={styles.fbText}>Login with Apple</Text>
        </Icon.Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    marginBottom: 10,
    width: "100%",
  },
  icon: {
    marginRight: 10,
    color: "gray",
  },
  inputBox: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  errorText: {
    color: "red",
    fontSize: 13,
    alignSelf: "flex-start",
    marginBottom: 10,
    marginLeft: 5,
  },
  buttonStyle: {
    flexDirection: "row",
    backgroundColor: "purple",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
  },
  forgetText: {
    fontSize: 15,
    color: "blue",
    fontWeight: "400",
    marginBottom: 20,
  },
  signUpContainer: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  signText: {
    fontSize: 16,
    color: "black",
    fontWeight: "600",
    marginRight: 5,
  },
  signTextLink: {
    fontSize: 16,
    color: "blue",
    fontWeight: "600",
  },
  fbText: {
    fontFamily: "Arial",
    color: "white",
    fontSize: 18,
  },
  pName: {
    fontSize: 50,
    fontWeight: "bold",
    marginBottom: 50,
    color: "red",
  },
});

export default DataList;
