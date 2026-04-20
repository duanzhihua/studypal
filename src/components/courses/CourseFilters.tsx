/**
 * CourseFilters Component
 * Category filter dropdown for courses
 */
import { Filter } from 'lucide-react';

interface CourseFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CourseFilters({
  categories,
  selectedCategory,
  onCategoryChange
}: CourseFiltersProps) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="relative">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 pr-10 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 cursor-pointer"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
      </div>

      <span className="text-sm text-gray-600 dark:text-gray-400">
        {selectedCategory === '全部' ? '显示全部课程' : `${selectedCategory}课程`}
      </span>
    </div>
  );
}
