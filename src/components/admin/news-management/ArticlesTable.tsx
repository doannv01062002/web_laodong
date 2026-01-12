'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Article {
  id: string;
  title: string;
  image: string;
  category: string;
  categoryColor: string;
  author: {
    name: string;
    avatar?: string;
  };
  date: string;
  views: number;
  status: 'published' | 'draft' | 'hidden';
}

export default function ArticlesTable() {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const articles: Article[] = [
    {
      id: '1',
      title: '5 Mẹo an toàn lao động tại công trường',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200&h=150&fit=crop',
      category: 'Mẹo làm nghề',
      categoryColor: 'bg-blue-100 text-blue-800',
      author: { name: 'Nguyễn Văn A', avatar: 'https://i.pravatar.cc/150?img=33' },
      date: '20/10/2023',
      views: 1250,
      status: 'published',
    },
    {
      id: '2',
      title: 'Hướng dẫn đăng ký bảo hiểm xã hội tự nguyện',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=150&fit=crop',
      category: 'Hướng dẫn',
      categoryColor: 'bg-purple-100 text-purple-800',
      author: { name: 'Trần Thị B', avatar: 'https://i.pravatar.cc/150?img=45' },
      date: '22/10/2023',
      views: 856,
      status: 'draft',
    },
    {
      id: '3',
      title: 'Thông báo bảo trì hệ thống ngày 25/10',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=150&fit=crop',
      category: 'Thông báo hệ thống',
      categoryColor: 'bg-gray-100 text-gray-800',
      author: { name: 'Admin' },
      date: '19/10/2023',
      views: 3421,
      status: 'hidden',
    },
    {
      id: '4',
      title: 'Kỹ năng đàm phán lương hiệu quả',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=150&fit=crop',
      category: 'Mẹo làm nghề',
      categoryColor: 'bg-blue-100 text-blue-800',
      author: { name: 'Lê Văn C', avatar: 'https://i.pravatar.cc/150?img=25' },
      date: '23/10/2023',
      views: 542,
      status: 'published',
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { bg: string; text: string; label: string }> = {
      published: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-700',
        label: 'Đã xuất bản',
      },
      draft: {
        bg: 'bg-amber-100',
        text: 'text-amber-700',
        label: 'Bản nháp',
      },
      hidden: {
        bg: 'bg-slate-100',
        text: 'text-slate-600',
        label: 'Đã ẩn',
      },
    };
    const s = statusMap[status] || statusMap.draft;
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${s.bg} ${s.text} border border-inherit shadow-sm`}>
        {s.label}
      </span>
    );
  };

  const toggleRow = (id: string) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((row) => row !== id) : [...prev, id]
    );
  };

  const toggleAllRows = () => {
    setSelectedRows((prev) =>
      prev.length === articles.length ? [] : articles.map((a) => a.id)
    );
  };

  return (
    <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-gray-700 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="bg-background-light dark:bg-gray-800 border-b border-border-light dark:border-gray-700">
              <th className="py-4 px-6 text-left w-12">
                <input
                  checked={selectedRows.length === articles.length && articles.length > 0}
                  className="rounded border-gray-300 text-primary focus:ring-primary size-4 cursor-pointer"
                  onChange={toggleAllRows}
                  type="checkbox"
                />
              </th>
              <th className="py-4 px-6 text-left text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Bài viết
              </th>
              <th className="py-4 px-6 text-left text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Danh mục
              </th>
              <th className="py-4 px-6 text-left text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Tác giả
              </th>
              <th className="py-4 px-6 text-left text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Ngày đăng
              </th>
              <th className="py-4 px-6 text-center text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Lượt xem
              </th>
              <th className="py-4 px-6 text-left text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Trạng thái
              </th>
              <th className="py-4 px-6 text-right text-xs font-bold text-text-secondary dark:text-gray-400 uppercase tracking-widest">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-light dark:divide-gray-700">
            {articles.map((article) => (
              <tr
                key={article.id}
                className="group hover:bg-blue-50/30 dark:hover:bg-gray-800/50 transition-colors"
              >
                <td className="py-4 px-6">
                  <input
                    checked={selectedRows.includes(article.id)}
                    className="rounded border-gray-300 text-primary focus:ring-primary size-4 cursor-pointer"
                    onChange={() => toggleRow(article.id)}
                    type="checkbox"
                  />
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-4">
                    <img
                      alt={article.title}
                      className="w-16 h-12 rounded-lg object-cover shrink-0 shadow-sm"
                      src={article.image}
                    />
                    <div>
                      <h4 className="text-sm font-bold text-text-main dark:text-gray-200 group-hover:text-primary transition-colors cursor-pointer line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-xs text-text-secondary dark:text-gray-400 mt-0.5">
                        ID: #BLOG-{article.id}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${article.categoryColor}`}
                  >
                    {article.category}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    {article.author.avatar ? (
                      <img
                        alt={article.author.name}
                        className="size-6 rounded-full object-cover"
                        src={article.author.avatar}
                      />
                    ) : (
                      <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] font-bold">
                        AD
                      </div>
                    )}
                    <span className="text-sm text-text-main dark:text-gray-200 font-medium">
                      {article.author.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm text-text-secondary dark:text-gray-400 font-medium font-mono">
                    {article.date}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <span className="text-sm text-text-main dark:text-gray-200 font-bold font-mono">
                    {article.views.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-6">{getStatusBadge(article.status)}</td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 border border-border-light dark:border-gray-600 text-text-secondary dark:text-gray-400 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-200 shadow-sm"
                      title="Xem trước"
                    >
                      <span className="material-symbols-outlined text-[18px]">visibility</span>
                    </button>
                    <button
                      className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 border border-border-light dark:border-gray-600 text-text-secondary dark:text-gray-400 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/20 transition-all duration-200 shadow-sm"
                      title="Chỉnh sửa"
                    >
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                    </button>
                    <button
                      className="size-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-700 border border-border-light dark:border-gray-600 text-text-secondary dark:text-gray-400 hover:text-red-600 hover:border-red-600 hover:bg-red-50 dark:hover:bg-red-500/20 transition-all duration-200 shadow-sm"
                      title="Xóa"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-gray-700 px-6 py-4 flex items-center justify-between">
        <p className="text-sm text-text-secondary dark:text-gray-400">
          Hiển thị <span className="font-bold text-text-main dark:text-white">1-4</span> trong số{' '}
          <span className="font-bold text-text-main dark:text-white">124</span> bài viết
        </p>
        <div className="flex items-center gap-2">
          <button className="size-9 rounded-lg border border-border-light dark:border-gray-700 flex items-center justify-center text-text-secondary hover:bg-background-light dark:hover:bg-gray-800 disabled:opacity-50">
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button className="size-9 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm shadow-md shadow-primary/20">
            1
          </button>
          <button className="size-9 rounded-lg border border-border-light dark:border-gray-700 flex items-center justify-center text-text-main dark:text-gray-200 font-medium text-sm hover:bg-background-light dark:hover:bg-gray-800">
            2
          </button>
          <button className="size-9 rounded-lg border border-border-light dark:border-gray-700 flex items-center justify-center text-text-main dark:text-gray-200 font-medium text-sm hover:bg-background-light dark:hover:bg-gray-800">
            3
          </button>
          <span className="text-text-secondary dark:text-gray-400 text-sm px-1">...</span>
          <button className="size-9 rounded-lg border border-border-light dark:border-gray-700 flex items-center justify-center text-text-main dark:text-gray-200 font-medium text-sm hover:bg-background-light dark:hover:bg-gray-800">
            12
          </button>
          <button className="size-9 rounded-lg border border-border-light dark:border-gray-700 flex items-center justify-center text-text-secondary hover:bg-background-light dark:hover:bg-gray-800">
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
