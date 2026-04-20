/**
 * Notes Page
 * Displays notes list with filtering and editing capabilities
 */
import { useState } from 'react';
import { mockNotes, noteCategories } from '../data/mockData';
import NoteCard from '../components/notes/NoteCard';
import NoteCategories from '../components/notes/NoteCategories';
import { Plus, Search } from 'lucide-react';

export default function NotesPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter notes by category and search query
  const filteredNotes = mockNotes.filter((note) => {
    const matchesCategory = selectedCategory === '全部' || note.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            我的笔记
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {mockNotes.length} 条笔记
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
          <Plus className="w-4 h-4" />
          新建笔记
        </button>
      </header>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="搜索笔记标题、内容或标签..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
          />
        </div>

        <NoteCategories
          categories={noteCategories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">
            {searchQuery ? '未找到匹配的笔记' : selectedCategory === '全部' ? '还没有笔记' : '该分类下暂无笔记'}
          </p>
          {searchQuery === '' && selectedCategory === '全部' && (
            <button className="text-indigo-600 dark:text-indigo-400 hover:underline">
              创建第一条笔记
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
