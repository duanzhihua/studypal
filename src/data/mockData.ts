/**
 * Mock Data for StudyPal Application
 * Contains interfaces and mock data for courses, notes, statistics, and settings
 */

// Course interfaces
export interface Course {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  category: string;
  thumbnail: string;
}

// Note interfaces
export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

// Statistics interfaces
export interface Statistics {
  studyDays: number;
  totalHours: number;
  completedGoals: number;
  todayHours: number;
  weeklyData: {
    day: string;
    hours: number;
  }[];
  categoryBreakdown: {
    category: string;
    hours: number;
    percentage: number;
  }[];
}

// Settings interfaces
export interface Settings {
  profile: {
    name: string;
    email: string;
    avatar: string;
    bio: string;
  };
  preferences: {
    theme: 'light' | 'dark';
    language: string;
    notifications: boolean;
    emailUpdates: boolean;
  };
  account: {
    memberSince: Date;
    accountType: string;
  };
}

// Mock Courses Data
export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: 'React 19 完全指南',
    description: '深入学习 React 19 的新特性，包括 Server Components、Actions 和 Hooks。',
    progress: 65,
    totalLessons: 20,
    completedLessons: 13,
    category: '前端开发',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop'
  },
  {
    id: 'course-2',
    title: 'TypeScript 高级编程',
    description: '掌握 TypeScript 高级特性，提升代码质量和开发效率。',
    progress: 40,
    totalLessons: 15,
    completedLessons: 6,
    category: '前端开发',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=300&fit=crop'
  },
  {
    id: 'course-3',
    title: 'Node.js 微服务架构',
    description: '学习使用 Node.js 构建可扩展的微服务架构。',
    progress: 20,
    totalLessons: 18,
    completedLessons: 4,
    category: '后端开发',
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop'
  },
  {
    id: 'course-4',
    title: 'Python 数据分析实战',
    description: '使用 Python 进行数据分析，包括 Pandas、NumPy 和数据可视化。',
    progress: 80,
    totalLessons: 25,
    completedLessons: 20,
    category: '数据科学',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=300&fit=crop'
  },
  {
    id: 'course-5',
    title: '机器学习入门',
    description: '从零开始学习机器学习基础概念和常用算法。',
    progress: 10,
    totalLessons: 30,
    completedLessons: 3,
    category: '人工智能',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop'
  },
  {
    id: 'course-6',
    title: 'UI/UX 设计原理',
    description: '学习用户界面和用户体验设计的基本原理。',
    progress: 55,
    totalLessons: 12,
    completedLessons: 7,
    category: '设计',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
  }
];

// Mock Notes Data
export const mockNotes: Note[] = [
  {
    id: 'note-1',
    title: 'React Hooks 使用笔记',
    content: '# React Hooks\n\n## useState\n用于管理组件状态。\n\n## useEffect\n用于处理副作用操作。',
    category: '前端开发',
    createdAt: new Date('2026-04-15T10:30:00'),
    updatedAt: new Date('2026-04-18T14:20:00'),
    tags: ['React', 'Hooks', 'JavaScript']
  },
  {
    id: 'note-2',
    title: 'TypeScript 类型系统',
    content: '# TypeScript 类型系统\n\n- 基础类型\n- 接口\n- 泛型\n- 联合类型',
    category: '前端开发',
    createdAt: new Date('2026-04-16T09:15:00'),
    updatedAt: new Date('2026-04-17T16:45:00'),
    tags: ['TypeScript', '类型系统']
  },
  {
    id: 'note-3',
    title: '算法：二分查找',
    content: '# 二分查找\n\n时间复杂度：O(log n)\n\n```python\ndef binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n```',
    category: '算法',
    createdAt: new Date('2026-04-14T11:00:00'),
    updatedAt: new Date('2026-04-14T11:00:00'),
    tags: ['算法', 'Python', '查找']
  },
  {
    id: 'note-4',
    title: 'Docker 常用命令',
    content: '# Docker 命令\n\n- `docker ps` - 查看运行中的容器\n- `docker images` - 查看镜像\n- `docker build` - 构建镜像\n- `docker-compose up` - 启动服务',
    category: 'DevOps',
    createdAt: new Date('2026-04-13T15:30:00'),
    updatedAt: new Date('2026-04-19T10:00:00'),
    tags: ['Docker', 'DevOps', '容器']
  },
  {
    id: 'note-5',
    title: 'RESTful API 设计',
    content: '# RESTful API 设计原则\n\n1. 使用名词表示资源\n2. 使用 HTTP 方法表示操作\n3. 状态码标准化\n4. 版本控制',
    category: '后端开发',
    createdAt: new Date('2026-04-12T13:45:00'),
    updatedAt: new Date('2026-04-12T13:45:00'),
    tags: ['API', 'REST', '后端']
  },
  {
    id: 'note-6',
    title: 'CSS Grid 布局',
    content: '# CSS Grid\n\n```css\n.container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n```',
    category: '前端开发',
    createdAt: new Date('2026-04-11T10:20:00'),
    updatedAt: new Date('2026-04-17T09:30:00'),
    tags: ['CSS', 'Grid', '布局']
  },
  {
    id: 'note-7',
    title: 'Git 工作流',
    content: '# Git 工作流\n\n- Feature Branch Workflow\n- Gitflow Workflow\n- Forking Workflow',
    category: '工具',
    createdAt: new Date('2026-04-10T14:00:00'),
    updatedAt: new Date('2026-04-10T14:00:00'),
    tags: ['Git', '版本控制', '工作流']
  },
  {
    id: 'note-8',
    title: '数据库索引优化',
    content: '# 数据库索引\n\n- B-Tree 索引\n- 复合索引\n- 索引优化技巧',
    category: '数据库',
    createdAt: new Date('2026-04-09T11:30:00'),
    updatedAt: new Date('2026-04-18T15:00:00'),
    tags: ['数据库', '索引', '优化']
  },
  {
    id: 'note-9',
    title: 'Webpack 配置',
    content: '# Webpack 配置\n\n- Entry\n- Output\n- Loaders\n- Plugins',
    category: '前端工程',
    createdAt: new Date('2026-04-08T16:15:00'),
    updatedAt: new Date('2026-04-15T10:45:00'),
    tags: ['Webpack', '构建工具', '前端']
  },
  {
    id: 'note-10',
    title: '敏捷开发方法论',
    content: '# 敏捷开发\n\n- Scrum\n- Kanban\n- XP (Extreme Programming)',
    category: '项目管理',
    createdAt: new Date('2026-04-07T09:00:00'),
    updatedAt: new Date('2026-04-07T09:00:00'),
    tags: ['敏捷', 'Scrum', '项目管理']
  }
];

// Mock Statistics Data
export const mockStatistics: Statistics = {
  studyDays: 45,
  totalHours: 127,
  completedGoals: 38,
  todayHours: 3.5,
  weeklyData: [
    { day: '周一', hours: 4.5 },
    { day: '周二', hours: 3.0 },
    { day: '周三', hours: 5.5 },
    { day: '周四', hours: 2.5 },
    { day: '周五', hours: 4.0 },
    { day: '周六', hours: 6.0 },
    { day: '周日', hours: 3.5 }
  ],
  categoryBreakdown: [
    { category: '前端开发', hours: 52, percentage: 41 },
    { category: '后端开发', hours: 35, percentage: 28 },
    { category: '算法', hours: 22, percentage: 17 },
    { category: '数据库', hours: 18, percentage: 14 }
  ]
};

// Mock Settings Data
export const mockSettings: Settings = {
  profile: {
    name: '学习者',
    email: 'learner@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Learner',
    bio: '热爱学习，专注于前端开发领域。'
  },
  preferences: {
    theme: 'dark',
    language: 'zh-CN',
    notifications: true,
    emailUpdates: false
  },
  account: {
    memberSince: new Date('2026-01-15'),
    accountType: 'Free Plan'
  }
};

// Course categories
export const courseCategories = ['全部', '前端开发', '后端开发', '数据科学', '人工智能', '设计'];

// Note categories
export const noteCategories = ['全部', '前端开发', '后端开发', '算法', 'DevOps', '数据库', '前端工程', '工具', '项目管理'];
