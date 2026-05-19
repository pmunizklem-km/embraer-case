"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export interface ProjectData {
  id: string;
  name: string;
  deadline: string;
  supplier: string;
  riskLevel: number;
  predictedDelay: number;
  estimatedCost: number;
  status: "on-track" | "at-risk" | "delayed";
  certifications: string[];
}

export interface Alert {
  id: string;
  type: "warning" | "critical" | "info";
  supplier: string;
  message: string;
  impacts: { label: string; days: number }[];
  costImpact: number;
  recommendation: string;
}

export const defaultProjects: ProjectData[] = [
  {
    id: "1",
    name: "E-Jet E2",
    deadline: "2026-12-15",
    supplier: "Delta Aerospace",
    riskLevel: 72,
    predictedDelay: 14,
    estimatedCost: 4800000,
    status: "at-risk",
    certifications: ["FAA", "EASA", "ANAC"],
  },
  {
    id: "2",
    name: "C-390 Millennium",
    deadline: "2027-03-20",
    supplier: "AeroTech Solutions",
    riskLevel: 45,
    predictedDelay: 5,
    estimatedCost: 3200000,
    status: "on-track",
    certifications: ["FAA", "EASA"],
  },
  {
    id: "3",
    name: "PHEV eVTOL",
    deadline: "2028-01-10",
    supplier: "VoltAero Systems",
    riskLevel: 88,
    predictedDelay: 28,
    estimatedCost: 6200000,
    status: "delayed",
    certifications: ["EASA", "ANAC"],
  },
  {
    id: "4",
    name: "E-Jet E3 Neo",
    deadline: "2027-08-05",
    supplier: "Global Wings Inc.",
    riskLevel: 35,
    predictedDelay: 3,
    estimatedCost: 2100000,
    status: "on-track",
    certifications: ["FAA", "EASA", "ANAC", "IATA"],
  },
];

export const defaultAlerts: Alert[] = [
  {
    id: "a1",
    type: "critical",
    supplier: "Delta Aerospace",
    message: "Fornecedor Delta Aerospace apresenta alto risco de atraso.",
    impacts: [
      { label: "Certificação", days: 8 },
      { label: "Produção", days: 12 },
      { label: "Testes", days: 6 },
    ],
    costImpact: 1200000,
    recommendation: "Redirecionar produção para fornecedor alternativo.",
  },
];

interface DataContextType {
  projects: ProjectData[];
  alerts: Alert[];
  simulationActive: boolean;
  addProject: (p: ProjectData) => void;
  updateProject: (id: string, p: Partial<ProjectData>) => void;
  removeProject: (id: string) => void;
  triggerSimulation: () => void;
  resetSimulation: () => void;
}

const DataContext = createContext<DataContextType>({
  projects: defaultProjects,
  alerts: defaultAlerts,
  simulationActive: false,
  addProject: () => {},
  updateProject: () => {},
  removeProject: () => {},
  triggerSimulation: () => {},
  resetSimulation: () => {},
});

export function DataProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ProjectData[]>(defaultProjects);
  const [alerts, setAlerts] = useState<Alert[]>(defaultAlerts);
  const [simulationActive, setSimulationActive] = useState(false);

  const addProject = useCallback((p: ProjectData) => {
    setProjects((prev) => [...prev, p]);
  }, []);

  const updateProject = useCallback((id: string, data: Partial<ProjectData>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  }, []);

  const removeProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const triggerSimulation = useCallback(() => {
    setSimulationActive(true);
    setAlerts(defaultAlerts);
    setProjects((prev) =>
      prev.map((p) =>
        p.supplier === "Delta Aerospace"
          ? { ...p, riskLevel: 88, predictedDelay: 28, status: "delayed" as const }
          : p
      )
    );
  }, []);

  const resetSimulation = useCallback(() => {
    setSimulationActive(false);
    setAlerts([]);
    setProjects(defaultProjects);
  }, []);

  return (
    <DataContext.Provider
      value={{
        projects,
        alerts,
        simulationActive,
        addProject,
        updateProject,
        removeProject,
        triggerSimulation,
        resetSimulation,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
