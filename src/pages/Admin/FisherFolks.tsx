import React, { useState, useMemo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { XIcon, PlusIcon } from 'lucide-react';

interface FisherFolk {
  id: string;
  name: string;
  email: string;
  location: string;
  insurance: string;
  lastActivity: string;
  avatar: string;
}

export const FisherFolks: React.FC = () => {
  const { darkMode } = useTheme();
  
  // State for fisher folks list
  const [fisherFolks, setFisherFolks] = useState<FisherFolk[]>([
    {
      id: 'FF-10045',
      name: 'Juan Dela Cruz',
      email: 'fisher1@example.com',
      location: 'Barangay San Pedro',
      insurance: 'Active',
      lastActivity: 'Today, 8:30 AM',
      avatar: 'https://randomuser.me/api/portraits/men/30.jpg'
    },
    {
      id: 'FF-10046',
      name: 'Maria Reyes',
      email: 'fisher2@example.com',
      location: 'Barangay Santa Ana',
      insurance: 'Active',
      lastActivity: 'Yesterday',
      avatar: 'https://randomuser.me/api/portraits/women/31.jpg'
    },
    {
      id: 'FF-10032',
      name: 'Pedro Santos',
      email: 'fisher3@example.com',
      location: 'Barangay San Juan',
      insurance: 'At Risk',
      lastActivity: '3 days ago',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 'FF-10089',
      name: 'Ana Lim',
      email: 'fisher4@example.com',
      location: 'Barangay Santo Niño',
      insurance: 'Inactive',
      lastActivity: '1 week ago',
      avatar: 'https://randomuser.me/api/portraits/women/33.jpg'
    },
    {
      id: 'FF-10054',
      name: 'Roberto Cruz',
      email: 'fisher5@example.com',
      location: 'Barangay San Pedro',
      insurance: 'Active',
      lastActivity: 'Today, 10:15 AM',
      avatar: 'https://randomuser.me/api/portraits/men/34.jpg'
    },
    {
      id: 'FF-10067',
      name: 'Elena Garcia',
      email: 'fisher6@example.com',
      location: 'Barangay Santa Ana',
      insurance: 'Pending',
      lastActivity: 'Just now',
      avatar: 'https://randomuser.me/api/portraits/women/35.jpg'
    },
    {
      id: 'FF-10078',
      name: 'Carlos Tan',
      email: 'fisher7@example.com',
      location: 'Barangay San Juan',
      insurance: 'Active',
      lastActivity: 'Today, 9:45 AM',
      avatar: 'https://randomuser.me/api/portraits/men/36.jpg'
    }
  ]);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBarangay, setSelectedBarangay] = useState('All Barangays');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newFisher, setNewFisher] = useState({
    name: '',
    email: '',
    location: 'Barangay San Pedro',
    insurance: 'Pending'
  });

  // Filter fisher folks based on search and filters
  const filteredFisherFolks = useMemo(() => {
    return fisherFolks.filter(fisher => {
      const matchesSearch = 
        fisher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fisher.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fisher.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fisher.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesBarangay = 
        selectedBarangay === 'All Barangays' || 
        fisher.location === selectedBarangay;
      
      const matchesStatus = 
        selectedStatus === 'All Status' || 
        fisher.insurance === selectedStatus;

      return matchesSearch && matchesBarangay && matchesStatus;
    });
  }, [fisherFolks, searchTerm, selectedBarangay, selectedStatus]);

  // Handle add fisher folk
  const handleAddFisher = () => {
    if (!newFisher.name || !newFisher.email) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = `FF-${Math.floor(10000 + Math.random() * 90000)}`;
    const newFisherFolk: FisherFolk = {
      id: newId,
      name: newFisher.name,
      email: newFisher.email,
      location: newFisher.location,
      insurance: newFisher.insurance,
      lastActivity: 'Just now',
      avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 70)}.jpg`
    };

    setFisherFolks([newFisherFolk, ...fisherFolks]);
    setIsModalOpen(false);
    setNewFisher({
      name: '',
      email: '',
      location: 'Barangay San Pedro',
      insurance: 'Pending'
    });
  };

  return <div>
      <div className="mb-6">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
          Fisher Folk Management
        </h1>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Manage registered fishermen in your area
        </p>
      </div>
      <div className={`${darkMode ? 'bg-gray-800 border-gray-700 shadow-md' : 'bg-white border-gray-200 shadow-sm'} p-6 rounded-lg border transition-colors duration-300`}>
        <div className="mb-6 flex flex-wrap gap-4 justify-between">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-grow max-w-md">
              <input 
                type="text" 
                placeholder="Search by name, ID, or location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`} 
              />
            </div>
            <div className="w-full sm:w-auto">
              <select 
                value={selectedBarangay}
                onChange={(e) => setSelectedBarangay(e.target.value)}
                className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
              >
                <option>All Barangays</option>
                <option>Barangay San Pedro</option>
                <option>Barangay Santa Ana</option>
                <option>Barangay San Juan</option>
                <option>Barangay Santo Niño</option>
              </select>
            </div>
            <div className="w-full sm:w-auto">
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>At Risk</option>
                <option>Pending</option>
              </select>
            </div>
          </div>
          <div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className={`inline-flex items-center px-4 py-2 ${darkMode ? 'bg-teal-600 hover:bg-teal-700' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded-md transition-colors duration-300`}
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Fisher Folk
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className={`min-w-full divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
            <thead className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
              <tr>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Name
                </th>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  ID
                </th>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Location
                </th>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Insurance
                </th>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Last Activity
                </th>
                <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className={`${darkMode ? 'bg-gray-800 divide-y divide-gray-700' : 'bg-white divide-y divide-gray-200'}`}>
              {filteredFisherFolks.length > 0 ? (
                filteredFisherFolks.map((fisher) => (
                  <tr key={fisher.id} className={`${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors duration-200`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded-full" src={fisher.avatar} alt={fisher.name} />
                        </div>
                        <div className="ml-4">
                          <div className={`text-sm font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                            {fisher.name}
                          </div>
                          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {fisher.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {fisher.id}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {fisher.location}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        fisher.insurance === 'Active' 
                          ? darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800' 
                          : fisher.insurance === 'At Risk' 
                          ? darkMode ? 'bg-yellow-900/30 text-yellow-400' : 'bg-yellow-100 text-yellow-800' 
                          : fisher.insurance === 'Inactive' 
                          ? darkMode ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-800' 
                          : darkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {fisher.insurance}
                      </span>
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {fisher.lastActivity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className={`${darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-blue-600 hover:text-blue-900'} mr-3`}>
                        View
                      </button>
                      <button className={`${darkMode ? 'text-teal-400 hover:text-teal-300' : 'text-blue-600 hover:text-blue-900'} mr-3`}>
                        Edit
                      </button>
                      <button className={`${darkMode ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-900'}`}>
                        Deactivate
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      No fisher folks found matching your filters.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center mt-6">
          <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-700'}`}>
            Showing <span className="font-medium">{filteredFisherFolks.length > 0 ? 1 : 0}</span> to{' '}
            <span className="font-medium">{filteredFisherFolks.length}</span> of{' '}
            <span className="font-medium">{fisherFolks.length}</span> fisher folk
          </div>
          <div className="flex space-x-2">
            <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600' : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'} rounded-md text-sm font-medium transition-colors duration-300`}>
              Previous
            </button>
            <button className={`px-3 py-1 border ${darkMode ? 'border-gray-600 text-gray-300 bg-gray-700 hover:bg-gray-600' : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'} rounded-md text-sm font-medium transition-colors duration-300`}>
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add Fisher Folk Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
              onClick={() => setIsModalOpen(false)}
            ></div>

            {/* Modal panel */}
            <div className={`inline-block align-bottom ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6`}>
              <div className="absolute top-0 right-0 pt-4 pr-4">
                <button
                  type="button"
                  className={`${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-500'} focus:outline-none`}
                  onClick={() => setIsModalOpen(false)}
                >
                  <XIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="sm:flex sm:items-start">
                <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                  <h3 className={`text-lg leading-6 font-medium ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                    Add New Fisher Folk
                  </h3>
                  
                  <div className="mt-4 space-y-4">
                    <div>
                      <label htmlFor="name" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={newFisher.name}
                        onChange={(e) => setNewFisher({ ...newFisher, name: e.target.value })}
                        className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
                        placeholder="Enter full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={newFisher.email}
                        onChange={(e) => setNewFisher({ ...newFisher, email: e.target.value })}
                        className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
                        placeholder="Enter email address"
                      />
                    </div>

                    <div>
                      <label htmlFor="location" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                        Barangay
                      </label>
                      <select
                        id="location"
                        value={newFisher.location}
                        onChange={(e) => setNewFisher({ ...newFisher, location: e.target.value })}
                        className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
                      >
                        <option>Barangay San Pedro</option>
                        <option>Barangay Santa Ana</option>
                        <option>Barangay San Juan</option>
                        <option>Barangay Santo Niño</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="insurance" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>
                        Insurance Status
                      </label>
                      <select
                        id="insurance"
                        value={newFisher.insurance}
                        onChange={(e) => setNewFisher({ ...newFisher, insurance: e.target.value })}
                        className={`block w-full rounded-md ${darkMode ? 'bg-gray-700 border-gray-600 text-gray-100 focus:border-teal-500 focus:ring-teal-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'} shadow-sm sm:text-sm`}
                      >
                        <option>Pending</option>
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>At Risk</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
                <button
                  type="button"
                  onClick={handleAddFisher}
                  className={`w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 ${darkMode ? 'bg-teal-600 hover:bg-teal-700' : 'bg-blue-600 hover:bg-blue-700'} text-base font-medium text-white focus:outline-none sm:w-auto sm:text-sm transition-colors duration-300`}
                >
                  Add Fisher Folk
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={`mt-3 w-full inline-flex justify-center rounded-md border ${darkMode ? 'border-gray-600 bg-gray-700 text-gray-300 hover:bg-gray-600' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'} shadow-sm px-4 py-2 text-base font-medium focus:outline-none sm:mt-0 sm:w-auto sm:text-sm transition-colors duration-300`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>;
};