import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';
import { UsersIcon, TrendingUpIcon, BarChartIcon, GlobeIcon, ShieldIcon, ActivityIcon, ServerIcon, ClockIcon, BrainIcon, LockIcon, AlertTriangleIcon, EyeIcon, CalendarIcon, BuildingIcon, UserCheckIcon, UserIcon } from 'lucide-react';
export const AnalyticsInsights: React.FC = () => {
  const [timeRange, setTimeRange] = useState('week');
  // Check if dark mode is enabled from localStorage
  const isDarkMode = localStorage.getItem('darkMode') === 'true';
  // User Overview Data
  const userStats = [{
    title: 'Total Users',
    value: '12,458',
    change: '+156',
    changeType: 'positive',
    icon: <UsersIcon className="h-6 w-6" />,
    color: 'bg-blue-600',
    description: 'Registered users across all roles'
  }, {
    title: 'Active Today',
    value: '843',
    change: '+12%',
    changeType: 'positive',
    icon: <UserCheckIcon className="h-6 w-6" />,
    color: 'bg-teal-600',
    description: 'Users who logged in today'
  }, {
    title: 'Active This Week',
    value: '3,642',
    change: '+8%',
    changeType: 'positive',
    icon: <CalendarIcon className="h-6 w-6" />,
    color: 'bg-indigo-600',
    description: 'Weekly active users'
  }, {
    title: 'User Growth Rate',
    value: '16.2%',
    change: '+2.4%',
    changeType: 'positive',
    icon: <TrendingUpIcon className="h-6 w-6" />,
    color: 'bg-purple-600',
    description: 'Monthly growth rate'
  }];
  // User type distribution
  const userTypeData = [{
    name: 'Fishers',
    value: 11245
  }, {
    name: 'LGU Admins',
    value: 1124
  }, {
    name: 'Super Admins',
    value: 89
  }];
  // System Usage Data
  const systemUsageData = [{
    date: 'Mon',
    logins: 845,
    activities: 2156
  }, {
    date: 'Tue',
    logins: 932,
    activities: 2568
  }, {
    date: 'Wed',
    logins: 1054,
    activities: 3042
  }, {
    date: 'Thu',
    logins: 1208,
    activities: 3512
  }, {
    date: 'Fri',
    logins: 1380,
    activities: 3845
  }, {
    date: 'Sat',
    logins: 984,
    activities: 2845
  }, {
    date: 'Sun',
    logins: 756,
    activities: 1945
  }];
  // Regional Distribution Data
  const regionalData = [{
    region: 'Luzon',
    users: 6245,
    activePercent: 78
  }, {
    region: 'Visayas',
    users: 4128,
    activePercent: 72
  }, {
    region: 'Mindanao',
    users: 2085,
    activePercent: 81
  }];
  // Security Insights Data
  const securityData = [{
    date: 'Mon',
    suspicious: 12,
    breaches: 0
  }, {
    date: 'Tue',
    suspicious: 8,
    breaches: 0
  }, {
    date: 'Wed',
    suspicious: 15,
    breaches: 1
  }, {
    date: 'Thu',
    suspicious: 7,
    breaches: 0
  }, {
    date: 'Fri',
    suspicious: 9,
    breaches: 0
  }, {
    date: 'Sat',
    suspicious: 5,
    breaches: 0
  }, {
    date: 'Sun',
    suspicious: 3,
    breaches: 0
  }];
  // System Performance Data
  const performanceData = [{
    time: '00:00',
    responseTime: 145,
    uptime: 100
  }, {
    time: '04:00',
    responseTime: 128,
    uptime: 100
  }, {
    time: '08:00',
    responseTime: 185,
    uptime: 100
  }, {
    time: '12:00',
    responseTime: 245,
    uptime: 99.8
  }, {
    time: '16:00',
    responseTime: 205,
    uptime: 100
  }, {
    time: '20:00',
    responseTime: 165,
    uptime: 100
  }];
  // AI Predictive Insights
  const predictiveData = [{
    month: 'Jan',
    actual: 8456,
    predicted: 8456
  }, {
    month: 'Feb',
    actual: 9125,
    predicted: 9125
  }, {
    month: 'Mar',
    actual: 9845,
    predicted: 9845
  }, {
    month: 'Apr',
    actual: 10254,
    predicted: 10254
  }, {
    month: 'May',
    actual: 10896,
    predicted: 10896
  }, {
    month: 'Jun',
    actual: 11458,
    predicted: 11458
  }, {
    month: 'Jul',
    actual: 12458,
    predicted: 12458
  }, {
    month: 'Aug',
    actual: null,
    predicted: 13245
  }, {
    month: 'Sep',
    actual: null,
    predicted: 14102
  }, {
    month: 'Oct',
    actual: null,
    predicted: 15024
  }, {
    month: 'Nov',
    actual: null,
    predicted: 15984
  }, {
    month: 'Dec',
    actual: null,
    predicted: 16854
  }];
  // Colors for charts
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];
  return <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Analytics & Insights Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Comprehensive system overview and performance metrics
        </p>
      </div>
      {/* Time Range Filter */}
      <div className="flex flex-wrap gap-4">
        <button onClick={() => setTimeRange('day')} className={`px-4 py-2 rounded-full text-sm font-medium ${timeRange === 'day' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
          Today
        </button>
        <button onClick={() => setTimeRange('week')} className={`px-4 py-2 rounded-full text-sm font-medium ${timeRange === 'week' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
          This Week
        </button>
        <button onClick={() => setTimeRange('month')} className={`px-4 py-2 rounded-full text-sm font-medium ${timeRange === 'month' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
          This Month
        </button>
        <button onClick={() => setTimeRange('quarter')} className={`px-4 py-2 rounded-full text-sm font-medium ${timeRange === 'quarter' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'}`}>
          Last Quarter
        </button>
      </div>
      {/* 1. User Overview Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          User Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {userStats.map((stat, index) => <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center">
                <div className={`flex-shrink-0 rounded-md p-3 ${stat.color} text-white`}>
                  {stat.icon}
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    {stat.title}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                      {stat.value}
                    </div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${stat.changeType === 'positive' ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                      {stat.change}
                    </div>
                  </dd>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    {stat.description}
                  </p>
                </div>
              </div>
            </div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Type Distribution */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 col-span-1">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <UserIcon className="h-5 w-5 mr-2 text-blue-500 dark:text-blue-400" />
              User Type Distribution
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={userTypeData} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" label={({
                  name,
                  percent
                }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                    {userTypeData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={value => [value, 'Users']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          {/* User Growth Over Time */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 col-span-2">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <TrendingUpIcon className="h-5 w-5 mr-2 text-teal-500 dark:text-teal-400" />
              User Growth Over Time
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={predictiveData.filter(item => item.actual !== null)} margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0
              }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                  borderColor: isDarkMode ? '#374151' : '#e5e7eb'
                }} />
                  <Area type="monotone" dataKey="actual" stroke="#0d9488" fill="#0d9488" fillOpacity={0.2} name="Total Users" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>
      {/* 2. System Usage Analytics Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          System Usage Analytics
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 flex items-center">
              <BarChartIcon className="h-5 w-5 mr-2 text-blue-500 dark:text-blue-400" />
              System Activity Metrics
            </h3>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {timeRange === 'day' ? 'Today' : timeRange === 'week' ? 'This Week' : 'This Month'}
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={systemUsageData} margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5
            }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="date" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                fill: isDarkMode ? '#d1d5db' : '#4b5563'
              }} />
                <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                fill: isDarkMode ? '#d1d5db' : '#4b5563'
              }} />
                <Tooltip contentStyle={{
                backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                borderColor: isDarkMode ? '#374151' : '#e5e7eb'
              }} />
                <Legend />
                <Bar dataKey="logins" name="Logins" fill="#3b82f6" />
                <Bar dataKey="activities" name="Total Activities" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="text-blue-700 dark:text-blue-300 text-sm font-medium">
                  Average Daily Logins
                </div>
                <div className="text-blue-800 dark:text-blue-200 text-lg font-semibold">
                  1,023
                </div>
              </div>
              <div className="mt-1 text-xs text-blue-600 dark:text-blue-400">
                +12% from last week
              </div>
            </div>
            <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="text-teal-700 dark:text-teal-300 text-sm font-medium">
                  Peak Activity Time
                </div>
                <div className="text-teal-800 dark:text-teal-200 text-lg font-semibold">
                  2:00 PM
                </div>
              </div>
              <div className="mt-1 text-xs text-teal-600 dark:text-teal-400">
                Friday is busiest day
              </div>
            </div>
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="text-indigo-700 dark:text-indigo-300 text-sm font-medium">
                  Most Used Feature
                </div>
                <div className="text-indigo-800 dark:text-indigo-200 text-lg font-semibold">
                  GPS Tracking
                </div>
              </div>
              <div className="mt-1 text-xs text-indigo-600 dark:text-indigo-400">
                42% of all activities
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 3. Regional Distribution Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          Regional Distribution
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <GlobeIcon className="h-5 w-5 mr-2 text-indigo-500 dark:text-indigo-400" />
              User Distribution by Region
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionalData} margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis type="number" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <YAxis dataKey="region" type="category" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                  borderColor: isDarkMode ? '#374151' : '#e5e7eb'
                }} />
                  <Bar dataKey="users" name="Total Users" fill="#6366f1" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <BuildingIcon className="h-5 w-5 mr-2 text-purple-500 dark:text-purple-400" />
              Regional Activity Rates
            </h3>
            <div className="space-y-6">
              {regionalData.map((region, i) => <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {region.region}
                    </div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {region.activePercent}% Active
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="h-2.5 rounded-full bg-purple-600" style={{
                  width: `${region.activePercent}%`
                }}></div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {region.users.toLocaleString()} total registered users
                  </div>
                </div>)}
            </div>
            <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-md">
                  <TrendingUpIcon className="h-5 w-5 text-purple-700 dark:text-purple-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-purple-700 dark:text-purple-300">
                    Mindanao shows highest activity rate
                  </div>
                  <div className="text-xs text-purple-600 dark:text-purple-400">
                    81% of users active in the last 30 days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 4. Data Privacy & Security Insights Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          Data Privacy & Security Insights
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 lg:col-span-2">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <ShieldIcon className="h-5 w-5 mr-2 text-red-500 dark:text-red-400" />
              Security Events
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={securityData} margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="date" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                  borderColor: isDarkMode ? '#374151' : '#e5e7eb'
                }} />
                  <Legend />
                  <Line type="monotone" dataKey="suspicious" name="Suspicious Activities" stroke="#f59e0b" strokeWidth={2} dot={{
                  r: 4
                }} />
                  <Line type="monotone" dataKey="breaches" name="Security Breaches" stroke="#ef4444" strokeWidth={2} dot={{
                  r: 4
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <LockIcon className="h-5 w-5 mr-2 text-amber-500 dark:text-amber-400" />
              Security Summary
            </h3>
            <div className="space-y-6">
              <div className="flex items-center">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-md">
                  <EyeIcon className="h-5 w-5 text-amber-700 dark:text-amber-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Data Access Logs
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    5,842 authorized accesses this week
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-md">
                  <AlertTriangleIcon className="h-5 w-5 text-red-700 dark:text-red-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Suspicious Login Attempts
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    59 blocked attempts this week
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-md">
                  <ShieldIcon className="h-5 w-5 text-green-700 dark:text-green-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Security Status
                  </div>
                  <div className="text-xs text-green-600 dark:text-green-400">
                    All systems secure
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-lg">
              <div className="text-sm font-medium text-amber-800 dark:text-amber-300">
                Security Recommendations
              </div>
              <ul className="mt-2 text-xs text-amber-700 dark:text-amber-400 space-y-1 list-disc pl-4">
                <li>Enable 2FA for all admin accounts</li>
                <li>Review unusual login patterns from Luzon</li>
                <li>Update security policies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* 5. System Performance Metrics Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          System Performance Metrics
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 lg:col-span-2">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <ActivityIcon className="h-5 w-5 mr-2 text-blue-500 dark:text-blue-400" />
              API Response Time
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData} margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
              }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="time" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                  fill: isDarkMode ? '#d1d5db' : '#4b5563'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                  borderColor: isDarkMode ? '#374151' : '#e5e7eb'
                }} formatter={(value, name) => [name === 'responseTime' ? `${value} ms` : `${value}%`, name === 'responseTime' ? 'Response Time' : 'Uptime']} />
                  <Legend />
                  <Line type="monotone" dataKey="responseTime" name="Response Time (ms)" stroke="#3b82f6" strokeWidth={2} dot={{
                  r: 4
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
              <ServerIcon className="h-5 w-5 mr-2 text-green-500 dark:text-green-400" />
              System Health
            </h3>
            {/* Performance Health Gauge */}
            <div className="flex justify-center mb-6">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke={isDarkMode ? '#374151' : '#e5e7eb'} strokeWidth="10" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="10" strokeDasharray="282.6" strokeDashoffset="28.26" strokeLinecap="round" transform="rotate(-90 50 50)" />
                  <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="18" fontWeight="bold" fill={isDarkMode ? '#d1d5db' : '#111827'}>
                    99.8%
                  </text>
                  <text x="50" y="65" textAnchor="middle" dominantBaseline="middle" fontSize="10" fill={isDarkMode ? '#9ca3af' : '#6b7280'}>
                    Uptime
                  </text>
                </svg>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">
                    CPU Usage
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">38%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{
                  width: '38%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">
                    Memory Usage
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">45%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{
                  width: '45%'
                }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700 dark:text-gray-300">
                    Disk Usage
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">62%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{
                  width: '62%'
                }}></div>
                </div>
              </div>
            </div>
            <div className="mt-6 text-sm text-center text-gray-500 dark:text-gray-400">
              Last system maintenance:{' '}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                July 12, 2023
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* 6. AI Predictive Insights Section */}
      <section>
        <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          AI Predictive Insights
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-base font-medium text-gray-900 dark:text-gray-100 mb-4 flex items-center">
            <BrainIcon className="h-5 w-5 mr-2 text-purple-500 dark:text-purple-400" />
            User Growth Prediction
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictiveData} margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5
            }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                fill: isDarkMode ? '#d1d5db' : '#4b5563'
              }} />
                <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} tick={{
                fill: isDarkMode ? '#d1d5db' : '#4b5563'
              }} />
                <Tooltip contentStyle={{
                backgroundColor: isDarkMode ? '#1f2937' : '#ffffff',
                borderColor: isDarkMode ? '#374151' : '#e5e7eb'
              }} />
                <Legend />
                <Line type="monotone" dataKey="actual" name="Actual Users" stroke="#8884d8" strokeWidth={2} dot={{
                r: 4
              }} />
                <Line type="monotone" dataKey="predicted" name="Predicted Users" stroke="#82ca9d" strokeWidth={2} strokeDasharray="5 5" dot={{
                r: 4
              }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="flex items-start">
                <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-md">
                  <TrendingUpIcon className="h-5 w-5 text-purple-700 dark:text-purple-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-purple-700 dark:text-purple-300">
                    Growth Prediction
                  </div>
                  <div className="mt-1 text-sm text-purple-600 dark:text-purple-400">
                    User base is expected to grow by{' '}
                    <span className="font-semibold">35.3%</span> in the next 6
                    months, reaching approximately{' '}
                    <span className="font-semibold">16,854</span> users by
                    December.
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <div className="flex items-start">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-800 rounded-md">
                  <ClockIcon className="h-5 w-5 text-indigo-700 dark:text-indigo-300" />
                </div>
                <div className="ml-3">
                  <div className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                    Peak Usage Prediction
                  </div>
                  <div className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
                    System load is predicted to peak in{' '}
                    <span className="font-semibold">October</span> during
                    harvest season, with an estimated{' '}
                    <span className="font-semibold">42%</span> increase in daily
                    active users.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};