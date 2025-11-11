import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const RandomColorChanger = () => {
  const [backgroundColor, setBackgroundColor] = useState('#ADD8E6');
  
  const generateRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };


  const changeColor = () => {
    const newColor = generateRandomColor();
    setBackgroundColor(newColor);
  };

  return (
  
    <View style={styles.container}>
      
      {/* Khối Màu Chính - Sử dụng màu từ state */}
      <View style={[styles.colorBlock, { backgroundColor: backgroundColor }]}>
        <Text style={styles.colorText}>
          Mã Màu: {backgroundColor}
        </Text>
      </View>

      {/* Nút Đổi Màu */}
      <TouchableOpacity
        style={styles.button}
        onPress={changeColor} 
      >
        <Text style={styles.buttonText}>Đổi Màu Ngẫu Nhiên</Text>
      </TouchableOpacity>
      
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9', 
  },
  

  colorBlock: {
    width: 280, 
    height: 280, 
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25, 
    marginBottom: 50,
    elevation: 15, // Android
    shadowColor: '#333', // iOS
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  
  
  colorText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff', 
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    borderRadius: 8,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  

  button: {
    backgroundColor: '#1E90FF', 
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30, 
    elevation: 8, 
    shadowColor: '#1E90FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    transform: [{ scale: 1 }],
  },
  buttonText: {
    color: '#FFFFFF', 
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5, 
    textTransform: 'uppercase', 
  },
});

// Xuất component chính
export default RandomColorChanger;