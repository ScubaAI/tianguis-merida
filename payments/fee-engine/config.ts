/**
 * Tianguis Bitcoin Mérida - Fee Engine Configuration
 * 
 * Configuración del motor de fees para el marketplace.
 * 
 * Fases de implementación:
 * - Fase 1 (Inicial): 0% fee - Sin comisión
 * - Fase 2 (Crecimiento): 0.5% fee
 * - Fase 3 (Madurez): 1.0% fee
 * - Fase 4 (Sostenibilidad): 1.5% fee máximo
 */

export interface FeeConfig {
  // Fee percentage (0-100)
  percentage: number;
  
  // Enable/disable fees
  enabled: boolean;
  
  // Minimum fee in satoshis
  minFee: number;
  
  // Maximum fee in satoshis
  maxFee: number;
  
  // Fee wallet npub (where fees are sent)
  feeWalletNpub: string;
  
  // Fee phases
  phases: {
    phase1: { percentage: 0; description: 'Sin comisión - Fase inicial' };
    phase2: { percentage: 0.5; description: 'Comisión mínima - Fase de crecimiento' };
    phase3: { percentage: 1.0; description: 'Comisión estándar - Fase de madurez' };
    phase4: { percentage: 1.5; description: 'Comisión máxima - Fase de sostenibilidad' };
  };
  
  // Current phase
  currentPhase: 'phase1' | 'phase2' | 'phase3' | 'phase4';
  
  // Fee calculation method
  calculationMethod: 'percentage' | 'flat' | 'hybrid';
  
  // Flat fee in satoshis (if calculationMethod is 'flat' or 'hybrid')
  flatFee: number;
  
  // Fee split (if multiple recipients)
  feeSplit: {
    enabled: boolean;
    recipients: Array<{
      npub: string;
      percentage: number;
    }>;
  };
}

export const defaultFeeConfig: FeeConfig = {
  // Initial configuration: 0% fee
  percentage: 0,
  enabled: false,
  minFee: 0,
  maxFee: 100000, // 100,000 sats máximo
  feeWalletNpub: '',
  
  // Fee phases
  phases: {
    phase1: { percentage: 0, description: 'Sin comisión - Fase inicial' },
    phase2: { percentage: 0.5, description: 'Comisión mínima - Fase de crecimiento' },
    phase3: { percentage: 1.0, description: 'Comisión estándar - Fase de madurez' },
    phase4: { percentage: 1.5, description: 'Comisión máxima - Fase de sostenibilidad' }
  },
  
  // Start with phase 1 (no fees)
  currentPhase: 'phase1',
  
  // Calculation method
  calculationMethod: 'percentage',
  
  // Flat fee (0 initially)
  flatFee: 0,
  
  // Fee split (disabled initially)
  feeSplit: {
    enabled: false,
    recipients: []
  }
};

export const feePhases = {
  phase1: {
    percentage: 0,
    enabled: false,
    description: 'Sin comisión - Fase inicial',
    startDate: '2024-01-01',
    endDate: '2024-06-30'
  },
  phase2: {
    percentage: 0.5,
    enabled: true,
    description: 'Comisión mínima - Fase de crecimiento',
    startDate: '2024-07-01',
    endDate: '2024-12-31'
  },
  phase3: {
    percentage: 1.0,
    enabled: true,
    description: 'Comisión estándar - Fase de madurez',
    startDate: '2025-01-01',
    endDate: '2025-12-31'
  },
  phase4: {
    percentage: 1.5,
    enabled: true,
    description: 'Comisión máxima - Fase de sostenibilidad',
    startDate: '2026-01-01',
    endDate: null
  }
};

export default defaultFeeConfig;
