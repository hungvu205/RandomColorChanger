import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const RandomColorChanger = () => {
  // Khởi tạo state với một màu nền mặc định (ví dụ: xanh dương nhạt)
  const [backgroundColor, setBackgroundColor] = useState('#ADD8E6');
  
  // Hàm tạo mã màu Hex ngẫu nhiên
  const generateRandomColor = () => {
    // Các ký tự Hex hợp lệ (0-9 và A-F)
    const letters = '0123456789ABCDEF';
    let color = '#';
    
    // Tạo chuỗi 6 ký tự ngẫu nhiên
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Hàm xử lý khi nhấn nút Đổi màu
  const changeColor = () => {
    const newColor = generateRandomColor();
    // Cập nhật state với màu mới
    setBackgroundColor(newColor);
  };

  return (
    // View ngoài cùng sử dụng style linh hoạt để chứa khối màu và nút
    <View style={styles.container}>
      
      {/* Khối Màu Chính */}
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

// --- Stylesheets ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0', // Màu nền tổng thể
  },
  colorBlock: {
    // Đảm bảo khối màu đủ lớn để người dùng nhìn thấy
    width: 250,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20, // Bo góc cho khối màu
    marginBottom: 40,
    elevation: 10, // Đổ bóng cho Android
    shadowColor: '#000', // Đổ bóng cho iOS
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  colorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff', // Màu chữ trắng (có thể bị khó nhìn nếu màu nền quá sáng)
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.3)', // Thêm nền mờ để chữ dễ đọc hơn
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RandomColorChanger;