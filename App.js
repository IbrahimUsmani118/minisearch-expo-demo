import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';
import MiniSearch from 'minisearch';
import JinaAI from 'jinaai';
import { filterService } from './services/filterService';
import { jinaSearchService } from './services/jinaSearchService';
import { combinedSearchData } from './data/benchmarkData';
import CategorySlider from './components/CategorySlider';
import FilterUploadPage from './components/FilterUploadPage';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createStackNavigator();

function SearchScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDynamicSearching, setIsDynamicSearching] = useState(false);
  const [dynamicResults, setDynamicResults] = useState([]);
  const [searchMode, setSearchMode] = useState('dynamic'); // Only 'dynamic' mode now
  const [searchOptions, setSearchOptions] = useState({
    fuzzy: true,
    prefix: true,
    fields: ['title', 'content'],
    combineWith: 'OR',
  });
  const [categoryFilters, setCategoryFilters] = useState({
    relevance: 50,
    recency: 50,
    popularity: 50,
    category: 50,
  });
  const [miniSearch, setMiniSearch] = useState(null);
  const [jinaAI, setJinaAI] = useState(null);

  useEffect(() => {
    // Initialize Jina AI for search functionality
    const jina = new JinaAI({
      secrets: {
        'jinachat-secret': 'jina_4514d45cd27f4e8c8b093814bfe4031fHvS-KajBS-HEhanuLSzKVXKA1eEb',
      },
    });
    setJinaAI(jina);

    setIsLoading(false);
  }, []);

  useEffect(() => {
    // All searches now use Jina AI API
    if (jinaAI && searchQuery.length > 1) {
      performDynamicSearch(searchQuery);
    } else {
      setSearchResults([]);
      setSuggestions([]);
      setDynamicResults([]);
    }
  }, [searchQuery, categoryFilters, jinaAI]);

  const performDynamicSearch = async (query) => {
    if (!jinaSearchService) return;
    
    setIsDynamicSearching(true);
    try {
      // Use the real Jina AI search API
      const results = await jinaSearchService.searchWithFallback(query, {
        category: getCategoryFromFilter(categoryFilters.category),
        relevance: categoryFilters.relevance / 100
      });
      
      // Apply additional filtering based on category sliders
      const filteredResults = results.filter(result => {
        const categoryMatch = result.category === getCategoryFromFilter(categoryFilters.category) || 
                            categoryFilters.category < 20; // Allow all categories if slider is low
        
        const relevanceMatch = result.relevance_score >= (categoryFilters.relevance / 100) * 0.5;
        
        return categoryMatch && relevanceMatch;
      });
      
      // Apply content filtering to remove blocked keywords/images
      const finalResults = filterService.filterResults(filteredResults);
      
      // Additional check to ensure blocked content is completely filtered out
      const cleanResults = finalResults.filter(result => {
        // Check if any blocked keyword appears in title or content
        const blockedKeywords = filterService.getBlockedKeywords();
        const textToCheck = `${result.title} ${result.content}`.toLowerCase();
        
        const hasBlockedKeyword = blockedKeywords.some(keyword => 
          textToCheck.includes(keyword.toLowerCase())
        );
        
        return !hasBlockedKeyword;
      });
      
      setDynamicResults(cleanResults);
      setSearchResults(cleanResults); // Also set search results for consistency
    } catch (error) {
      console.error('Dynamic search error:', error);
      Alert.alert('Search Error', 'Failed to perform dynamic search. Please try again.');
    } finally {
      setIsDynamicSearching(false);
    }
  };

  const getCategoryFromFilter = (filterValue) => {
    const categories = ['technology', 'science', 'business', 'health', 'entertainment'];
    const index = Math.floor((filterValue / 100) * (categories.length - 1));
    return categories[index];
  };

  const handleSuggestionPress = (suggestion) => {
    setSearchQuery(suggestion);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const renderResultItem = ({ item }) => {
    // Double-check to ensure blocked content doesn't appear
    const blockedKeywords = filterService.getBlockedKeywords();
    const textToCheck = `${item.title} ${item.content}`.toLowerCase();
    const hasBlockedKeyword = blockedKeywords.some(keyword => 
      textToCheck.includes(keyword.toLowerCase())
    );
    
    // Don't render if blocked content detected
    if (hasBlockedKeyword) {
      return null;
    }
    
    return (
      <View style={[styles.resultItem, styles.dynamicResultItem]}>
        <Text style={styles.resultTitle}>{capitalize(item.title)}</Text>
        <View style={styles.resultDetails}>
          {item.content && (
            <Text style={styles.resultContent}>{item.content}</Text>
          )}
          {item.category && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Category:</Text> {capitalize(item.category)}</Text>
          )}
          {item.date && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Date:</Text> {item.date}</Text>
          )}
          {item.source && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Source:</Text> {item.source}</Text>
          )}
          {item.author && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Author:</Text> {item.author}</Text>
          )}
          {item.language && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Language:</Text> {capitalize(item.language)}</Text>
          )}
          {item.canto && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Canto:</Text> {item.canto}</Text>
          )}
          {item.relevance_score && (
            <Text style={styles.resultDetail}><Text style={styles.label}>Relevance:</Text> {(item.relevance_score * 100).toFixed(1)}%</Text>
          )}
          <Text style={styles.dynamicBadge}>🌐 Jina AI</Text>
        </View>
      </View>
    );
  };

  const renderSuggestion = ({ item }) => (
    <TouchableOpacity
      style={styles.suggestionItem}
      onPress={() => handleSuggestionPress(item.suggestion)}
    >
      <Text style={styles.suggestionText}>{item.suggestion}</Text>
    </TouchableOpacity>
  );

  const capitalize = (string) => string.replace(/(\b\w)/gi, (char) => char.toUpperCase());

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>General Search Engine</Text>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('FilterUpload')}
          >
            <Text style={styles.filterButtonText}>🔧 Filters</Text>
          </TouchableOpacity>
        </View>
          
          <View style={styles.searchContainer}>
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search anything..."
                autoComplete="none"
                autoCorrect={false}
                autoCapitalize="none"
                spellCheck={false}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity style={styles.clearButton} onPress={clearSearch}>
                  <Text style={styles.clearButtonText}>×</Text>
                </TouchableOpacity>
              )}
            </View>

            {suggestions.length > 0 && (
              <FlatList
                data={suggestions}
                renderItem={renderSuggestion}
                keyExtractor={(item, index) => index.toString()}
                style={styles.suggestionsList}
              />
            )}
          </View>

          <View style={styles.optionsContainer}>
            <Text style={styles.optionsTitle}>Search Options</Text>
            
            <View style={styles.optionRow}>
              <Text style={styles.optionLabel}>Search Engine</Text>
              <View style={styles.modeToggle}>
                <TouchableOpacity
                  style={[styles.modeButton, styles.modeButtonActive]}
                >
                  <Text style={[styles.modeButtonText, styles.modeButtonTextActive]}>
                    🌐 Jina AI API
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <CategorySlider
              label="Relevance"
              value={categoryFilters.relevance}
              onValueChange={(value) => setCategoryFilters(prev => ({ ...prev, relevance: value }))}
              categoryLabels={['Low', 'Medium', 'High', 'Very High']}
              color="#007AFF"
            />

            <CategorySlider
              label="Recency"
              value={categoryFilters.recency}
              onValueChange={(value) => setCategoryFilters(prev => ({ ...prev, recency: value }))}
              categoryLabels={['Old', 'Recent', 'Very Recent', 'Latest']}
              color="#34C759"
            />

            <CategorySlider
              label="Popularity"
              value={categoryFilters.popularity}
              onValueChange={(value) => setCategoryFilters(prev => ({ ...prev, popularity: value }))}
              categoryLabels={['Niche', 'Moderate', 'Popular', 'Trending']}
              color="#FF9500"
            />

            <CategorySlider
              label="Category"
              value={categoryFilters.category}
              onValueChange={(value) => setCategoryFilters(prev => ({ ...prev, category: value }))}
              categoryLabels={['Technology', 'Science', 'Business', 'Health', 'Entertainment']}
              color="#FF3B30"
            />


            <View style={styles.dynamicInfo}>
              <Text style={styles.dynamicInfoText}>
                🌐 Real-time search using Jina AI API. Search the web for any topic and get live results!
              </Text>
            </View>

          </View>

        <View style={styles.explanation}>
          <Text style={styles.explanationText}>
            This is a comprehensive search engine powered by <Text style={styles.link}>Jina AI</Text>.
            • <Text style={styles.bold}>Real-time Search:</Text> Dynamic web search powered by Jina AI API
            • <Text style={styles.bold}>Category Filtering:</Text> Sliders for precise result control
            • <Text style={styles.bold}>Content Filtering:</Text> AWS-powered filtering system blocks inappropriate content
            • <Text style={styles.bold}>Image & Keyword Blocking:</Text> Upload images or add keywords to block from results
          </Text>
        </View>

        {isDynamicSearching && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>AI is searching...</Text>
          </View>
        )}

        <FlatList
          data={dynamicResults}
          renderItem={renderResultItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.resultsList}
          showsVerticalScrollIndicator={false}
        />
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 8,
  },
  clearButtonText: {
    fontSize: 20,
    color: '#666',
  },
  suggestionsList: {
    maxHeight: 200,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderTopWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  suggestionText: {
    fontSize: 16,
    color: '#333',
  },
  optionsContainer: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  optionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionLabel: {
    fontSize: 16,
    color: '#333',
  },
  explanation: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  explanationText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#666',
    textAlign: 'center',
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
  resultsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  resultItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  resultContent: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginBottom: 10,
  },
  resultDetails: {
    gap: 4,
  },
  resultDetail: {
    fontSize: 14,
    color: '#666',
  },
  label: {
    fontWeight: '600',
    color: '#333',
  },
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 2,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  modeButtonActive: {
    backgroundColor: '#007AFF',
  },
  modeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  modeButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  dynamicInfo: {
    backgroundColor: '#e8f4fd',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  dynamicInfoText: {
    fontSize: 14,
    color: '#0066cc',
    textAlign: 'center',
    lineHeight: 20,
  },
  localInfo: {
    backgroundColor: '#f0f8f0',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  localInfoText: {
    fontSize: 14,
    color: '#006600',
    textAlign: 'center',
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
  },
  dynamicResultItem: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  filterButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  filterButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  dynamicBadge: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Search">
        <Stack.Screen 
          name="Search" 
          component={SearchScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="FilterUpload" 
          component={FilterUploadPage}
          options={{ 
            title: 'Content Filter',
            headerStyle: { backgroundColor: '#007AFF' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: 'bold' }
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
