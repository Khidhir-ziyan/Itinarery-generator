interface DashboardTabsProps {
  activeTab: 'create' | 'view';
  onTabChange: (tab: 'create' | 'view') => void;
  itinerariesCount: number;
}

export const DashboardTabs = ({ activeTab, onTabChange, itinerariesCount }: DashboardTabsProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <nav className="flex">
        <button
          className={`flex-1 py-4 px-6 font-semibold text-sm transition-all relative ${
            activeTab === 'create'
              ? "text-gray-600 bg-primary/50"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
          onClick={() => onTabChange('create')}
        >
          {activeTab === 'create' && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary"></div>
          )}
          Create Itinerary
        </button>
        <button
          className={`flex-1 py-4 px-6 font-semibold text-sm transition-all relative ${
            activeTab === 'view'
              ? "text-gray-600 bg-primary/50"
              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
          }`}
          onClick={() => onTabChange('view')}
        >
          {activeTab === 'view' && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary"></div>
          )}
          Saved Itineraries ({itinerariesCount})
        </button>
      </nav>
    </div>
  );
};
