'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '../types';
import Image from 'next/image';

const AdminPanel = () => {
  const { isAdminLoggedIn, products, updateProduct, logout, exportProducts } = useAppStore();
  const router = useRouter();
  const [editingProduct, setEditingProduct] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    price: '',
    imageUrl: '',
  });
  const [exportMessage, setExportMessage] = useState('');

  useEffect(() => {
    if (!isAdminLoggedIn) {
      router.push('/login');
    }
  }, [isAdminLoggedIn, router]);

  if (!isAdminLoggedIn) {
    return <div>Redirecting to login...</div>;
  }

  const handleEdit = (product: any) => {
    setEditingProduct(product.id);
    setEditForm({
      name: product.name,
      price: product.price.toString(),
      imageUrl: product.imageUrl,
    });
  };

  const handleSave = () => {
    if (editingProduct !== null) {
      updateProduct(editingProduct, {
        name: editForm.name,
        price: parseFloat(editForm.price),
        imageUrl: editForm.imageUrl,
      });
      setEditingProduct(null);
    }
  };

  const handleCancel = () => {
    setEditingProduct(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setEditForm({ ...editForm, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleExport = () => {
    const data = exportProducts();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'products.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setExportMessage('产品数据已成功导出！请查看下载文件夹。');
    setTimeout(() => setExportMessage(''), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-end items-center mb-6">
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            登出
          </button>
        </div>
        {exportMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
            {exportMessage}
          </div>
        )}
        
        {/* Prominent Export Section */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 rounded-xl p-6 mb-6 shadow-lg">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">📤 数据导出工具</h2>
            <p className="text-gray-600 mb-6">将当前产品数据导出为 JSON 文件，用于发布到服务器</p>
            <button
              onClick={handleExport}
              className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-5 rounded-xl hover:from-green-600 hover:to-green-700 font-bold text-2xl shadow-2xl border-4 border-green-400 transform hover:scale-105 transition-all duration-200 animate-pulse"
            >
              🚀 立即导出产品数据
            </button>
            <p className="text-sm text-gray-500 mt-4">文件将自动下载为 products.json</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">产品管理</h2>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                {editingProduct === product.id ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">产品名称</label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">价格</label>
                      <input
                        type="number"
                        value={editForm.price}
                        onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">图片</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      />
                      {editForm.imageUrl && (
                        <Image
                          src={editForm.imageUrl}
                          alt="Preview"
                          width={400}
                          height={192}
                          className="mt-2 w-full h-full object-cover rounded-md"
                        />
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={handleSave}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                      >
                        保存
                      </button>
                      <button
                        onClick={handleCancel}
                        className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={400}
                        height={192}
                        className="w-full h-full object-cover rounded-md"
                      />
                      <div>
                        <h3 className="text-lg font-semibold">{product.name}</h3>
                        <p className="text-gray-600">¥{product.price}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    >
                      编辑
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AdminPage() {
  return <AdminPanel />;
}