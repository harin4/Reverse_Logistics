// ── RETURNS ─────────────────────────────────────────────────────────────
export const returns = [
  { id: 'RT-8821', product: 'Laptop Pro 15"',    customer: 'Jordan Lee',  date: '2024-03-20', status: 'In Transit',     value: 1240, reason: 'Defective',     hub: 'Hub-CHN-01' },
  { id: 'RT-8820', product: 'Wireless Headphones', customer: 'Aisha Patel', date: '2024-03-19', status: 'Inspection',    value: 320,  reason: 'Wrong Item',    hub: 'Hub-MUM-02' },
  { id: 'RT-8819', product: 'Smart TV 55"',       customer: 'Carlos Wu',   date: '2024-03-18', status: 'Approved',       value: 850,  reason: 'Defective',     hub: 'Hub-DEL-01' },
  { id: 'RT-8818', product: 'Coffee Maker',        customer: 'Linda Ross',  date: '2024-03-17', status: 'Completed',     value: 130,  reason: 'Changed Mind',  hub: 'Hub-BLR-03' },
  { id: 'RT-8817', product: 'Gaming Console',      customer: 'Tom Nguyen',  date: '2024-03-16', status: 'Pending',       value: 495,  reason: 'Defective',     hub: 'Hub-HYD-01' },
  { id: 'RT-8816', product: 'Tablet Air',          customer: 'Emma Stone',  date: '2024-03-15', status: 'Refunded',      value: 640,  reason: 'Not as Described', hub: 'Hub-CHN-01' },
  { id: 'RT-8815', product: 'Robot Vacuum',        customer: 'Raj Mehta',   date: '2024-03-14', status: 'In Transit',    value: 299,  reason: 'Defective',     hub: 'Hub-MUM-02' },
  { id: 'RT-8814', product: 'Air Purifier',        customer: 'Sophie K.',   date: '2024-03-13', status: 'Completed',     value: 218,  reason: 'Wrong Item',    hub: 'Hub-DEL-01' },
];

export const statusColor = (s) => ({
  'Pending':    'badge-yellow',
  'Approved':   'badge-cyan',
  'In Transit': 'badge-cyan',
  'Inspection': 'badge-orange',
  'Completed':  'badge-green',
  'Refunded':   'badge-gray',
  'Rejected':   'badge-red',
}[s] || 'badge-gray');

// ── PARTNERS ─────────────────────────────────────────────────────────────
export const partners = [
  { id: 'P-001', name: 'GreenFix Solutions',  type: 'Repair',   status: 'Active',   rating: 4.8, tasks: 142, sla: 97, city: 'Chennai'   },
  { id: 'P-002', name: 'FastLogix Express',   type: 'Logistics',status: 'Active',   rating: 4.6, tasks: 318, sla: 94, city: 'Mumbai'    },
  { id: 'P-003', name: 'EcoRefurb Ltd.',       type: 'Refurb',   status: 'Active',   rating: 4.9, tasks: 87,  sla: 99, city: 'Bangalore' },
  { id: 'P-004', name: 'QuickCourier India',   type: 'Pickup',   status: 'Inactive', rating: 3.9, tasks: 54,  sla: 82, city: 'Delhi'     },
  { id: 'P-005', name: 'TechRecycle Corp',     type: 'Recycle',  status: 'Active',   rating: 4.5, tasks: 203, sla: 96, city: 'Hyderabad' },
  { id: 'P-006', name: 'SecureShip Co.',       type: 'Logistics',status: 'Active',   rating: 4.3, tasks: 190, sla: 91, city: 'Pune'      },
];

// ── METRICS OVERVIEW ─────────────────────────────────────────────────────
export const adminMetrics = [
  { label: 'Total Returns',      value: '24,592', unit: 'units',     change: '+12.5%', up: true,  icon: 'inventory_2',   color: 'cyan'  },
  { label: 'Active Partners',    value: '148',     unit: 'locations', change: '+3 New', up: true,  icon: 'storefront',    color: 'blue'  },
  { label: 'Recovery Rate',      value: '78.4%',   unit: '',          change: '+3.2%',  up: true,  icon: 'trending_up',   color: 'green' },
  { label: 'Pending Resolution', value: '1,247',   unit: 'items',     change: '-8.1%',  up: false, icon: 'pending_actions',color:'yellow'},
];

export const customerMetrics = [
  { label: 'Active Returns',    value: '3',    change: '+2 this week', up: true,  icon: 'inventory_2',     color: 'cyan'   },
  { label: 'Total Refunded',    value: '₹4,820', change: 'Lifetime',   up: true,  icon: 'account_balance', color: 'green'  },
  { label: 'Eco Points Earned', value: '1,340', change: '+120 today',  up: true,  icon: 'eco',             color: 'emerald'},
];

// ── CHARTS DATA ──────────────────────────────────────────────────────────
export const weeklyReturns = [
  { day: 'Mon', returns: 320, resolved: 280 },
  { day: 'Tue', returns: 410, resolved: 360 },
  { day: 'Wed', returns: 380, resolved: 340 },
  { day: 'Thu', returns: 490, resolved: 420 },
  { day: 'Fri', returns: 550, resolved: 510 },
  { day: 'Sat', returns: 290, resolved: 260 },
  { day: 'Sun', returns: 210, resolved: 190 },
];

export const monthlyTrend = [
  { month: 'Oct', value: 3200 }, { month: 'Nov', value: 3800 },
  { month: 'Dec', value: 4100 }, { month: 'Jan', value: 3600 },
  { month: 'Feb', value: 4400 }, { month: 'Mar', value: 4900 },
];

export const categoryBreakdown = [
  { name: 'Electronics', value: 42 }, { name: 'Appliances', value: 28 },
  { name: 'Clothing',    value: 18 }, { name: 'Furniture',   value: 12 },
];

export const hubCapacity = [
  { hub: 'CHN-01', capacity: 80, current: 64, max: 500 },
  { hub: 'MUM-02', capacity: 60, current: 45, max: 600 },
  { hub: 'DEL-01', capacity: 90, current: 72, max: 450 },
  { hub: 'BLR-03', capacity: 45, current: 36, max: 550 },
  { hub: 'HYD-01', capacity: 70, current: 56, max: 400 },
];

// ── SHIPMENTS ─────────────────────────────────────────────────────────────
export const shipments = [
  { id: 'SH-4421', from: 'Chennai Hub', to: 'Mumbai Hub', status: 'In Transit', items: 48, eta: 'Today 4PM',  carrier: 'FastLogix' },
  { id: 'SH-4420', from: 'Delhi Hub',   to: 'GreenFix',   status: 'Delivered',  items: 22, eta: 'Delivered',  carrier: 'QuickCourier' },
  { id: 'SH-4419', from: 'Bangalore',   to: 'Chennai Hub',status: 'Pending',    items: 15, eta: 'Tomorrow',   carrier: 'SecureShip' },
  { id: 'SH-4418', from: 'Mumbai Hub',  to: 'EcoRefurb',  status: 'In Transit', items: 67, eta: 'Today 7PM',  carrier: 'FastLogix' },
];

// ── REPAIR TASKS ──────────────────────────────────────────────────────────
export const repairTasks = [
  { id: 'RP-3301', item: 'Laptop Pro 15"',    issue: 'Screen Replacement', priority: 'High',   status: 'In Progress', assigned: 'Ravi Kumar',  due: 'Today' },
  { id: 'RP-3300', item: 'Smart TV 55"',       issue: 'Board Repair',       priority: 'Medium', status: 'Queued',       assigned: 'Unassigned',  due: 'Tomorrow' },
  { id: 'RP-3299', item: 'Gaming Console',     issue: 'HDMI Port',          priority: 'Low',    status: 'Completed',    assigned: 'Priya R.',    due: 'Done' },
  { id: 'RP-3298', item: 'Wireless Headphones',issue: 'Battery Swap',       priority: 'High',   status: 'In Progress',  assigned: 'Amit Shah',   due: 'Today' },
  { id: 'RP-3297', item: 'Robot Vacuum',        issue: 'Sensor Calibration', priority: 'Medium', status: 'Queued',       assigned: 'Unassigned',  due: '2 Days' },
];

// ── PICKUPS ───────────────────────────────────────────────────────────────
export const pickups = [
  { id: 'PK-7701', customer: 'Jordan Lee',   address: '12 MG Road, Chennai',    slot: 'Today 10-12am',   status: 'Confirmed', item: 'Laptop' },
  { id: 'PK-7700', customer: 'Aisha Patel',  address: '4 Bandra West, Mumbai',  slot: 'Today 2-4pm',     status: 'In Route',  item: 'Headphones' },
  { id: 'PK-7699', customer: 'Carlos Wu',    address: '8 Connaught Pl, Delhi',  slot: 'Tomorrow 9-11am', status: 'Pending',   item: 'Smart TV' },
  { id: 'PK-7698', customer: 'Linda Ross',   address: '5 Whitefield, Bangalore',slot: 'Tomorrow 3-5pm',  status: 'Scheduled', item: 'Coffee Maker' },
];

// ── ESG DATA ──────────────────────────────────────────────────────────────
export const esgData = {
  co2Saved: '142.8 tons',
  itemsRefurbed: 8420,
  landfillDiverted: '98.2%',
  ecoScore: 87,
  monthlyCarbon: [
    { month: 'Oct', saved: 18 }, { month: 'Nov', saved: 22 },
    { month: 'Dec', saved: 19 }, { month: 'Jan', saved: 25 },
    { month: 'Feb', saved: 28 }, { month: 'Mar', saved: 31 },
  ],
};

// ── FINANCIAL ─────────────────────────────────────────────────────────────
export const financialData = {
  totalRecovered: '₹28.4L',
  avgRecovery: '₹1,156',
  pendingRefunds: '₹4.2L',
  recoveryRate: 78.4,
  byCategory: [
    { name: 'Electronics', recovered: 14.2, total: 18.0 },
    { name: 'Appliances',  recovered: 8.1,  total: 10.5 },
    { name: 'Clothing',    recovered: 3.8,  total: 5.2  },
    { name: 'Furniture',   recovered: 2.3,  total: 4.0  },
  ],
};