import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  TextInput,
  Image,
  ActivityIndicator,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { filterService } from '../services/filterService';

export default function FilterUploadPage({ navigation }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [blockedKeywords, setBlockedKeywords] = useState([]);
  const [blockedImages, setBlockedImages] = useState([]);

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Please grant camera roll permissions to upload images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const uploadImage = async () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select an image first.');
      return;
    }

    setIsUploading(true);
    try {
      const result = await filterService.uploadImageForBlocking(selectedImage);
      
      if (result.success) {
        if (result.blocked) {
          Alert.alert(
            'Image Blocked',
            `This image has been blocked after ${result.uploadCount} upload attempts. It will be filtered from search results.`
          );
        } else if (result.warning) {
          Alert.alert(
            'Warning',
            `This image has been uploaded ${result.uploadCount} times. One more upload will block it.`
          );
        } else {
          Alert.alert('Success', 'Image uploaded successfully for filtering.');
        }
        
        setSelectedImage(null);
        refreshBlockedContent();
      } else {
        Alert.alert('Upload Failed', result.error || 'Failed to upload image.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert('Error', 'Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const addKeyword = () => {
    const keyword = keywordInput.trim();
    if (!keyword) {
      Alert.alert('Invalid Input', 'Please enter a keyword to block.');
      return;
    }

    if (filterService.isKeywordBlocked(keyword)) {
      Alert.alert('Already Blocked', 'This keyword is already in the blocked list.');
      return;
    }

    filterService.addBlockedKeyword(keyword);
    setKeywordInput('');
    refreshBlockedContent();
    Alert.alert('Success', `"${keyword}" has been added to the blocked list.`);
  };

  const removeKeyword = (keyword) => {
    Alert.alert(
      'Remove Keyword',
      `Remove "${keyword}" from blocked list?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            filterService.removeBlockedKeyword(keyword);
            refreshBlockedContent();
          }
        }
      ]
    );
  };

  const refreshBlockedContent = () => {
    setBlockedKeywords(filterService.getBlockedKeywords());
    setBlockedImages(filterService.getBlockedImages());
  };

  const clearAllBlocks = () => {
    Alert.alert(
      'Clear All Blocks',
      'Are you sure you want to remove all blocked keywords and images?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => {
            filterService.clearAllBlocks();
            refreshBlockedContent();
            Alert.alert('Success', 'All blocks have been cleared.');
          }
        }
      ]
    );
  };

  const stats = filterService.getStats();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Content Filter</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📷 Block Images</Text>
          <Text style={styles.sectionDescription}>
            Upload images that you want to block from appearing in search results. 
            Images are blocked after 3 upload attempts.
          </Text>

          <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
            <Text style={styles.pickButtonText}>Pick Image</Text>
          </TouchableOpacity>

          {selectedImage && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: selectedImage }} style={styles.image} />
              <TouchableOpacity
                style={[styles.uploadButton, isUploading && styles.uploadButtonDisabled]}
                onPress={uploadImage}
                disabled={isUploading}
              >
                {isUploading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.uploadButtonText}>Upload for Blocking</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔤 Block Keywords</Text>
          <Text style={styles.sectionDescription}>
            Add keywords that you want to block from appearing in search results.
          </Text>

          <View style={styles.keywordInput}>
            <TextInput
              style={styles.textInput}
              placeholder="Enter keyword to block..."
              value={keywordInput}
              onChangeText={setKeywordInput}
              onSubmitEditing={addKeyword}
            />
            <TouchableOpacity style={styles.addButton} onPress={addKeyword}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          {blockedKeywords.length > 0 && (
            <View style={styles.blockedList}>
              <Text style={styles.blockedListTitle}>Blocked Keywords:</Text>
              {blockedKeywords.map((keyword, index) => (
                <View key={index} style={styles.blockedItem}>
                  <Text style={styles.blockedItemText}>{keyword}</Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeKeyword(keyword)}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>📊 Filter Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.blockedKeywords}</Text>
              <Text style={styles.statLabel}>Keywords</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.blockedImages}</Text>
              <Text style={styles.statLabel}>Images</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.totalBlocked}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
          </View>

          {stats.totalBlocked > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={clearAllBlocks}>
              <Text style={styles.clearButtonText}>Clear All Blocks</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 15,
  },
  pickButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  pickButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  imagePreview: {
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 15,
  },
  uploadButton: {
    backgroundColor: '#34C759',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 150,
  },
  uploadButtonDisabled: {
    backgroundColor: '#ccc',
  },
  uploadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  keywordInput: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  blockedList: {
    marginTop: 10,
  },
  blockedListTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  blockedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  blockedItemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statsSection: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  clearButton: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
