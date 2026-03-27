import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const ROLES = {
  ADMIN: 'admin',
  BUSINESS: 'business',
  CUSTOMER: 'customer',
  PARTNER: 'partner',
  LOGISTICS: 'logistics',
};

const DEMO_USERS = {
  admin:     { name: 'Alex Morgan',   role: ROLES.ADMIN,     email: 'admin@ecoloop.io',    avatar: 'AM' },
  business:  { name: 'Sarah Chen',    role: ROLES.BUSINESS,  email: 'sarah@acmecorp.com',  avatar: 'SC' },
  customer:  { name: 'Jordan Lee',    role: ROLES.CUSTOMER,  email: 'jordan@gmail.com',    avatar: 'JL' },
  partner:   { name: 'Mike Torres',   role: ROLES.PARTNER,   email: 'mike@greenfix.com',   avatar: 'MT' },
  logistics: { name: 'Priya Sharma',  role: ROLES.LOGISTICS, email: 'priya@fastlogix.com', avatar: 'PS' },
};

export function AppProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const login = (role) => { setUser(DEMO_USERS[role]); };
  const logout = () => { setUser(null); };

  return (
    <AppContext.Provider value={{ user, login, logout, sidebarOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);