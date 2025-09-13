// Script to clear browser cache and restart dev server
console.log('🧹 Clearing browser cache...');

// Clear all storage
if (typeof localStorage !== 'undefined') {
  localStorage.clear();
  console.log('✅ localStorage cleared');
}

if (typeof sessionStorage !== 'undefined') {
  sessionStorage.clear();
  console.log('✅ sessionStorage cleared');
}

// Clear cookies (if possible)
if (typeof document !== 'undefined') {
  document.cookie.split(";").forEach(function(c) { 
    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
  });
  console.log('✅ cookies cleared');
}

console.log('🔄 Please refresh the page (Ctrl+F5 or Cmd+Shift+R) to clear cache');
console.log('💡 If still having issues, restart the dev server: npm run dev');
