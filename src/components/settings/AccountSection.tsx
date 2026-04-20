/**
 * AccountSection Component
 * Account information and management options
 */
import { Calendar, Shield, AlertTriangle } from 'lucide-react';

interface Account {
  memberSince: Date;
  accountType: string;
}

interface AccountSectionProps {
  account: Account;
}

export default function AccountSection({ account }: AccountSectionProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        账户
      </h2>

      <div className="space-y-4">
        {/* Member Since */}
        <div className="flex items-center gap-3 py-3 border-b border-gray-200 dark:border-gray-700">
          <Calendar className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">注册时间</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {formatDate(account.memberSince)}
            </p>
          </div>
        </div>

        {/* Account Type */}
        <div className="flex items-center gap-3 py-3 border-b border-gray-200 dark:border-gray-700">
          <Shield className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">账户类型</p>
            <p className="font-medium text-gray-900 dark:text-white">
              {account.accountType}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 space-y-3">
          <button className="w-full px-4 py-2 text-left px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors">
            修改密码
          </button>
          <button className="w-full px-4 py-2 text-left px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white transition-colors">
            导出数据
          </button>
          <button className="w-full px-4 py-2 text-left px-4 py-2 border border-red-300 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            删除账户
          </button>
        </div>

        <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ 这些功能需要后端支持，当前仅为演示界面。
          </p>
        </div>
      </div>
    </div>
  );
}
