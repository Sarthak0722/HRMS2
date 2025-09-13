// Simple script to clear localStorage data
// Run this in the browser console if you need to clear corrupted data

console.log('🧹 Clearing localStorage data...');

// Clear all localStorage
localStorage.clear();

console.log('✅ localStorage cleared successfully!');
console.log('🔄 Please refresh the page to see the changes.');

// Also clear sessionStorage for good measure
sessionStorage.clear();
console.log('✅ sessionStorage also cleared!');
