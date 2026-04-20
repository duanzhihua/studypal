/**
 * Courses Page
 * Displays course list with filtering and progress tracking
 */
import { useState } from 'react';
import { mockCourses, courseCategories } from '../data/mockData';
import CourseCard from '../components/courses/CourseCard';
import CourseFilters from '../components/courses/CourseFilters';

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('全部');

  // Filter courses by category
  const filteredCourses = selectedCategory === '全部'
    ? mockCourses
    : mockCourses.filter(course => course.category === selectedCategory);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          我的课程
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          追踪学习进度，管理你的课程
        </p>
      </header>

      <CourseFilters
        categories={courseCategories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {filteredCourses.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            该分类下暂无课程
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
