import React, { useState } from 'react';
import { MegaphoneIcon, CalendarIcon, GlobeIcon, UsersIcon, BellIcon, CheckCircleIcon, PlusIcon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
export const Announcements: React.FC = () => {
  const [showNewAnnouncementForm, setShowNewAnnouncementForm] = useState(false);
  const {
    darkMode
  } = useTheme();
  const announcementStats = [{
    name: 'Total Announcements',
    value: '42',
    change: '+3',
    icon: <MegaphoneIcon className="h-6 w-6" />,
    color: 'bg-blue-600'
  }, {
    name: 'Active Announcements',
    value: '12',
    change: '+1',
    icon: <BellIcon className="h-6 w-6" />,
    color: 'bg-green-600'
  }, {
    name: 'Scheduled',
    value: '5',
    change: '+2',
    icon: <CalendarIcon className="h-6 w-6" />,
    color: 'bg-purple-600'
  }, {
    name: 'Read Rate',
    value: '82.5%',
    change: '+1.8%',
    icon: <CheckCircleIcon className="h-6 w-6" />,
    color: 'bg-teal-600'
  }];
  const announcements = [{
    id: 'ANN-001',
    title: 'Weather Advisory for Eastern Coast',
    content: 'Strong winds and high waves expected along the eastern coast for the next 48 hours. Please secure your boats and avoid going out to sea.',
    type: 'Weather',
    audience: 'Fishers',
    regions: 'Eastern Region',
    status: 'Active',
    publishDate: '2023-05-18',
    expiryDate: '2023-05-20',
    readCount: 245,
    totalRecipients: 320
  }, {
    id: 'ANN-002',
    title: 'New Verification Process',
    content: 'We have updated our verification process to make it faster and easier. Please visit the verification center to update your documents.',
    type: 'System',
    audience: 'All Users',
    regions: 'All Regions',
    status: 'Active',
    publishDate: '2023-05-15',
    expiryDate: '2023-05-30',
    readCount: 412,
    totalRecipients: 520
  }, {
    id: 'ANN-003',
    title: 'Community Meeting',
    content: 'Join us for a community meeting on sustainable fishing practices on May 25, 2023 at the town hall.',
    type: 'Event',
    audience: 'Fishers',
    regions: 'Central Region',
    status: 'Scheduled',
    publishDate: '2023-05-20',
    expiryDate: '2023-05-26',
    readCount: 0,
    totalRecipients: 180
  }];
  const getStatusBadge = status => {
    switch (status) {
      case 'Active':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800'}`}>
            Active
          </span>;
      case 'Scheduled':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-800'}`}>
            Scheduled
          </span>;
      case 'Expired':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'}`}>
            Expired
          </span>;
      default:
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'}`}>
            {status}
          </span>;
    }
  };
  const getTypeBadge = type => {
    switch (type) {
      case 'Weather':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-800'}`}>
            Weather
          </span>;
      case 'System':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-100 text-purple-800'}`}>
            System
          </span>;
      case 'Event':
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800'}`}>
            Event
          </span>;
      default:
        return <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'}`}>
            {type}
          </span>;
    }
  };
  return <div>
      <div className="mb-6">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          Announcements
        </h1>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Create and manage announcements for fishers in your region
        </p>
      </div>
      {/* Announcement Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {announcementStats.map(stat => <div key={stat.name} className={`${darkMode ? 'bg-gray-800 border-gray-700 shadow-md' : 'bg-white border-gray-200 shadow-sm'} p-6 rounded-lg border transition-colors duration-300`}>
            <div className="flex items-center">
              <div className={`flex-shrink-0 rounded-md p-3 ${stat.color} text-white`}>
                {stat.icon}
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} truncate`}>
                  {stat.name}
                </dt>
                <dd className="flex items-baseline">
                  <div className={`text-2xl font-semibold ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                    {stat.value}
                  </div>
                  <div className={`ml-2 flex items-baseline text-sm font-semibold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                    {stat.change}
                  </div>
                </dd>
              </div>
            </div>
          </div>)}
      </div>
      {/* New Announcement Form */}
      {showNewAnnouncementForm ? <div className={`${darkMode ? 'bg-gray-800 border-gray-700 shadow-md' : 'bg-white border-gray-200 shadow-sm'} p-6 rounded-lg border mb-8 transition-colors duration-300`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className={`text-lg font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
              Create New Announcement
            </h2>
            <button onClick={() => setShowNewAnnouncementForm(false)} className={`${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-500'}`}>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <form>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-4">
                <label htmlFor="title" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Title
                </label>
                <div className="mt-1">
                  <input type="text" name="title" id="title" className={`shadow-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:ring-teal-500 focus:border-teal-500' : 'bg-white border-gray-300 focus:ring-teal-500 focus:border-teal-500'} block w-full sm:text-sm rounded-md transition-colors duration-300`} placeholder="Announcement title" />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="type" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Type
                </label>
                <div className="mt-1">
                  <select id="type" name="type" className={`shadow-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:ring-teal-500 focus:border-teal-500' : 'bg-white border-gray-300 focus:ring-teal-500 focus:border-teal-500'} block w-full sm:text-sm rounded-md transition-colors duration-300`}>
                    <option>Weather</option>
                    <option>System</option>
                    <option>Event</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="content" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Content
                </label>
                <div className="mt-1">
                  <textarea id="content" name="content" rows={4} className={`shadow-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:ring-teal-500 focus:border-teal-500' : 'bg-white border-gray-300 focus:ring-teal-500 focus:border-teal-500'} block w-full sm:text-sm rounded-md transition-colors duration-300`} placeholder="Announcement content"></textarea>
                </div>
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="publishDate" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Publish Date
                </label>
                <div className="mt-1">
                  <input type="date" name="publishDate" id="publishDate" className={`shadow-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:ring-teal-500 focus:border-teal-500' : 'bg-white border-gray-300 focus:ring-teal-500 focus:border-teal-500'} block w-full sm:text-sm rounded-md transition-colors duration-300`} />
                </div>
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="expiryDate" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Expiry Date
                </label>
                <div className="mt-1">
                  <input type="date" name="expiryDate" id="expiryDate" className={`shadow-sm ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:ring-teal-500 focus:border-teal-500' : 'bg-white border-gray-300 focus:ring-teal-500 focus:border-teal-500'} block w-full sm:text-sm rounded-md transition-colors duration-300`} />
                </div>
              </div>
              <div className="sm:col-span-6">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input id="urgent" name="urgent" type="checkbox" className={`focus:ring-teal-500 h-4 w-4 text-teal-600 ${darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300'} rounded transition-colors duration-300`} />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="urgent" className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      Mark as Urgent
                    </label>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      This will send push notifications to all recipients
                      immediately.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button type="button" className={`${darkMode ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'} py-2 px-4 border rounded-md shadow-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-300`} onClick={() => setShowNewAnnouncementForm(false)}>
                Cancel
              </button>
              <button type="submit" className={`inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white ${darkMode ? 'bg-teal-600 hover:bg-teal-700' : 'bg-teal-600 hover:bg-teal-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-300`}>
                Publish
              </button>
            </div>
          </form>
        </div> : <div className="flex justify-end mb-6">
          <button onClick={() => setShowNewAnnouncementForm(true)} className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${darkMode ? 'bg-teal-600 hover:bg-teal-700' : 'bg-teal-600 hover:bg-teal-700'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors duration-300`}>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Announcement
          </button>
        </div>}
      {/* Announcements List */}
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700 shadow-md' : 'bg-white border-gray-200 shadow-sm'} p-6 rounded-lg border transition-colors duration-300`}>
        <h2 className={`text-lg font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-6`}>
          All Announcements
        </h2>
        <div className="overflow-x-auto">
          <table className={`min-w-full divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            <thead className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  ID
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Title
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Type
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Publish Date
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Status
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Read Rate
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className={`${darkMode ? 'bg-gray-800 divide-y divide-gray-700' : 'bg-white divide-y divide-gray-200'}`}>
              {announcements.map((announcement, index) => {
              const readRate = Math.round(announcement.readCount / announcement.totalRecipients * 100) || 0;
              return <tr key={index} className={`${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors duration-200`}>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                      {announcement.id}
                    </td>
                    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                      {announcement.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getTypeBadge(announcement.type)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {new Date(announcement.publishDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(announcement.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {announcement.status === 'Scheduled' ? <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Not published yet
                        </span> : <div className="flex items-center">
                          <span className={`text-sm ${darkMode ? 'text-gray-200' : 'text-gray-900'} mr-2`}>
                            {readRate}%
                          </span>
                          <div className={`w-16 ${darkMode ? 'bg-gray-600' : 'bg-gray-200'} rounded-full h-2`}>
                            <div className={`h-2 rounded-full ${readRate >= 80 ? darkMode ? 'bg-green-500/70' : 'bg-green-500' : readRate >= 60 ? darkMode ? 'bg-blue-500/70' : 'bg-blue-500' : readRate >= 40 ? darkMode ? 'bg-yellow-500/70' : 'bg-yellow-500' : darkMode ? 'bg-red-500/70' : 'bg-red-500'}`} style={{
                        width: `${readRate}%`
                      }}></div>
                          </div>
                        </div>}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium`}>
                      <button className={`${darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-teal-600 hover:text-teal-900'} mr-3`}>
                        Edit
                      </button>
                      {announcement.status === 'Active' && <button className={`${darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-900'}`}>
                          End
                        </button>}
                      {announcement.status === 'Scheduled' && <button className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-900'}`}>
                          Publish Now
                        </button>}
                    </td>
                  </tr>;
            })}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};