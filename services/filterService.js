// Filter Service - Simplified version for Expo app
export class FilterService {
  constructor() {
    this.blockedImages = new Set();
    this.blockedKeywords = new Set();
    this.userId = 'default-user'; // In a real app, this would come from auth
  }

  /**
   * Upload and process an image for blocking (simplified for Expo)
   * @param {string} imageUri - Local image URI
   * @returns {Promise<Object>} - Upload result with blocking info
   */
  async uploadImageForBlocking(imageUri) {
    try {
      // Simulate image processing for Expo demo
      const fileName = imageUri.split('/').pop() || 'image.jpg';
      const fileHash = `hash_${Date.now()}_${fileName}`;
      
      // Mock successful upload with blocking detection
      const result = {
        success: true,
        fileHash: fileHash,
        fileName: fileName,
        blocked: true, // Assume all uploaded images should be blocked
        message: 'Image uploaded and added to blocklist'
      };

      // Add to blocked images set
      this.blockedImages.add(result.fileHash);

      return result;
    } catch (error) {
      console.error('FilterService: Image upload failed:', error);
      return {
        success: false,
        error: error.message,
        blocked: false
      };
    }
  }

  /**
   * Add a keyword to the blocked list
   * @param {string} keyword - Keyword to block
   */
  addBlockedKeyword(keyword) {
    this.blockedKeywords.add(keyword.toLowerCase().trim());
  }

  /**
   * Remove a keyword from the blocked list
   * @param {string} keyword - Keyword to unblock
   */
  removeBlockedKeyword(keyword) {
    this.blockedKeywords.delete(keyword.toLowerCase().trim());
  }

  /**
   * Check if a keyword is blocked
   * @param {string} keyword - Keyword to check
   * @returns {boolean} - True if blocked
   */
  isKeywordBlocked(keyword) {
    return this.blockedKeywords.has(keyword.toLowerCase().trim());
  }

  /**
   * Check if an image hash is blocked
   * @param {string} imageHash - Image hash to check
   * @returns {boolean} - True if blocked
   */
  isImageBlocked(imageHash) {
    return this.blockedImages.has(imageHash);
  }

  /**
   * Filter search results based on blocked content
   * @param {Array} results - Search results to filter
   * @returns {Array} - Filtered results
   */
  filterResults(results) {
    return results.filter(result => {
      // Check title
      if (result.title && this.isKeywordBlocked(result.title)) {
        return false;
      }

      // Check description
      if (result.description && this.isKeywordBlocked(result.description)) {
        return false;
      }

      // Check artist/author
      if (result.artist && this.isKeywordBlocked(result.artist)) {
        return false;
      }

      // Check any text content
      if (result.content && this.isKeywordBlocked(result.content)) {
        return false;
      }

      return true;
    });
  }

  /**
   * Get all blocked keywords
   * @returns {Array} - List of blocked keywords
   */
  getBlockedKeywords() {
    return Array.from(this.blockedKeywords);
  }

  /**
   * Get all blocked image hashes
   * @returns {Array} - List of blocked image hashes
   */
  getBlockedImages() {
    return Array.from(this.blockedImages);
  }

  /**
   * Clear all blocked content
   */
  clearAllBlocks() {
    this.blockedKeywords.clear();
    this.blockedImages.clear();
  }

  /**
   * Get blocking statistics
   * @returns {Object} - Blocking stats
   */
  getStats() {
    return {
      blockedKeywords: this.blockedKeywords.size,
      blockedImages: this.blockedImages.size,
      totalBlocked: this.blockedKeywords.size + this.blockedImages.size
    };
  }
}

// Create singleton instance
export const filterService = new FilterService();
