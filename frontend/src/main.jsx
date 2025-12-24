import './index.css'; // 必须放在最顶部
import React from 'react';
import { createRoot } from 'react-dom/client'; // 确保使用正确的导入路径
import App from './App';

console.log('✅ React loaded:', React);
const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('❌ No element with id="root" found!');
  // 不要在这里使用 return，而是继续执行或添加其他逻辑
} else {
  const root = createRoot(rootElement);
  console.log('✅ Creating root...', root);

  try {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log('✅ React app rendered successfully!');
  } catch (err) {
    console.error('❌ Error rendering React app:', err);
  }
}