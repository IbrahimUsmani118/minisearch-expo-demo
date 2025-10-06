// Jina AI Search Service - Uses the official Jina AI search API
export class JinaSearchService {
  constructor() {
    this.apiKey = 'jina_4514d45cd27f4e8c8b093814bfe4031fHvS-KajBS-HEhanuLSzKVXKA1eEb';
    this.baseUrl = 'https://s.jina.ai/';
  }

  /**
   * Search using Jina AI API
   * @param {string} query - Search query
   * @param {Object} options - Search options
   * @returns {Promise<Array>} - Search results
   */
  async search(query, options = {}) {
    try {
      const encodedQuery = encodeURIComponent(query);
      const url = `${this.baseUrl}?q=${encodedQuery}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Respond-With': 'no-content', // Get structured response
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Transform Jina AI response to our format
      return this.transformResults(data, query);
    } catch (error) {
      console.error('Jina AI search error:', error);
      throw error;
    }
  }

  /**
   * Transform Jina AI response to our app format
   * @param {Object} data - Jina AI response
   * @param {string} query - Original query
   * @returns {Array} - Transformed results
   */
  transformResults(data, query) {
    const results = [];
    
    // Handle different response formats from Jina AI
    if (data.results && Array.isArray(data.results)) {
      data.results.forEach((item, index) => {
        results.push({
          id: `jina-${index}`,
          title: item.title || `Search Result for "${query}"`,
          content: item.content || item.text || item.summary || 'No content available',
          url: item.url || '',
          source: item.source || 'Jina AI',
          date: item.date || new Date().toISOString().split('T')[0],
          category: this.extractCategory(item),
          relevance_score: item.score || (1 - index * 0.1),
          isDynamic: true,
          isJinaAI: true
        });
      });
    } else if (data.content || data.text) {
      // Single result format
      results.push({
        id: 'jina-single',
        title: `AI Search: ${query}`,
        content: data.content || data.text || data.summary,
        source: 'Jina AI',
        date: new Date().toISOString().split('T')[0],
        category: this.extractCategory(data),
        relevance_score: 0.95,
        isDynamic: true,
        isJinaAI: true
      });
    } else {
      // Fallback for unexpected format
      results.push({
        id: 'jina-fallback',
        title: `Search Results for "${query}"`,
        content: JSON.stringify(data, null, 2),
        source: 'Jina AI',
        date: new Date().toISOString().split('T')[0],
        category: 'general',
        relevance_score: 0.8,
        isDynamic: true,
        isJinaAI: true
      });
    }

    return results;
  }

  /**
   * Extract category from search result
   * @param {Object} item - Search result item
   * @returns {string} - Category
   */
  extractCategory(item) {
    const categories = ['technology', 'science', 'business', 'health', 'entertainment'];
    const content = (item.content || item.text || '').toLowerCase();
    
    if (content.includes('tech') || content.includes('ai') || content.includes('software')) {
      return 'technology';
    } else if (content.includes('research') || content.includes('study') || content.includes('scientific')) {
      return 'science';
    } else if (content.includes('business') || content.includes('market') || content.includes('economic')) {
      return 'business';
    } else if (content.includes('health') || content.includes('medical') || content.includes('wellness')) {
      return 'health';
    } else if (content.includes('entertainment') || content.includes('movie') || content.includes('music')) {
      return 'entertainment';
    }
    
    return categories[Math.floor(Math.random() * categories.length)];
  }

  /**
   * Search with fallback to local search
   * @param {string} query - Search query
   * @param {Object} options - Search options
   * @returns {Promise<Array>} - Search results
   */
  async searchWithFallback(query, options = {}) {
    try {
      return await this.search(query, options);
    } catch (error) {
      console.warn('Jina AI search failed, using fallback:', error.message);
      
      // Return a fallback result
      return [{
        id: 'fallback',
        title: `Search: ${query}`,
        content: `Unable to connect to Jina AI search service. Please check your internet connection and try again.`,
        source: 'Fallback',
        date: new Date().toISOString().split('T')[0],
        category: 'general',
        relevance_score: 0.5,
        isDynamic: true,
        isFallback: true
      }];
    }
  }
}

// Create singleton instance
export const jinaSearchService = new JinaSearchService();
