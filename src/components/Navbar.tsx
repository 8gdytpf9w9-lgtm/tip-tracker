interface NavbarProps {
  active: string;
  onChange: (page: string) => void;
}

const tabs = [
  { key: 'dashboard', label: 'Trang chủ', icon: '🏠' },
  { key: 'history', label: 'Lịch sử', icon: '📋' },
  { key: 'stats', label: 'Thống kê', icon: '📊' },
  { key: 'goal', label: 'Mục tiêu', icon: '🎯' },
];

export default function Navbar({ active, onChange }: NavbarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t-2 border-border z-50">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`flex-1 flex flex-col items-center py-3 text-xs font-medium ${
              active === tab.key
                ? 'text-primary font-bold border-t-2 border-primary -mt-[2px]'
                : 'text-text-muted'
            }`}
          >
            <span className="text-lg mb-0.5">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
