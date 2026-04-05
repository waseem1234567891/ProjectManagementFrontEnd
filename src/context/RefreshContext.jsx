// src/context/RefreshContext.jsx
import React, { createContext, useState, useContext } from 'react';

const RefreshContext = createContext();

export const RefreshProvider = ({ children }) => {
  const [workspaceFlag, setWorkspaceFlag] = useState(false);
  const [sprintFlag, setSprintFlag] = useState(false);
  const [issueFlag, setIssueFlag] = useState(false);

  const triggerWorkspaceRefresh = () => setWorkspaceFlag(prev => !prev);
  const triggerSprintRefresh = () => setSprintFlag(prev => !prev);
  const triggerIssueRefresh = () => setIssueFlag(prev => !prev);

  return (
    <RefreshContext.Provider value={{
      workspaceFlag, triggerWorkspaceRefresh,
      sprintFlag, triggerSprintRefresh,
      issueFlag, triggerIssueRefresh
    }}>
      {children}
    </RefreshContext.Provider>
  );
};

export const useRefreshContext = () => useContext(RefreshContext);