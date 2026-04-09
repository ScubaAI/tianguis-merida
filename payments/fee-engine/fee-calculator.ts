/**
 * Tianguis Bitcoin Mérida - Fee Calculator
 * 
 * Calcula fees para transacciones en el marketplace.
 */

import { FeeConfig, defaultFeeConfig } from './config';

export interface FeeCalculation {
  // Original amount in satoshis
  originalAmount: number;
  
  // Fee amount in satoshis
  feeAmount: number;
  
  // Amount after fee in satoshis
  netAmount: number;
  
  // Fee percentage applied
  feePercentage: number;
  
  // Fee calculation details
  details: {
    method: string;
    minFee: number;
    maxFee: number;
    appliedFee: number;
  };
}

export class FeeCalculator {
  private config: FeeConfig;

  constructor(config: FeeConfig = defaultFeeConfig) {
    this.config = config;
  }

  /**
   * Calculate fee for a transaction
   */
  calculate(amount: number): FeeCalculation {
    // If fees are disabled, return full amount
    if (!this.config.enabled) {
      return {
        originalAmount: amount,
        feeAmount: 0,
        netAmount: amount,
        feePercentage: 0,
        details: {
          method: 'disabled',
          minFee: 0,
          maxFee: 0,
          appliedFee: 0
        }
      };
    }

    let feeAmount = 0;
    let method = '';

    // Calculate fee based on method
    switch (this.config.calculationMethod) {
      case 'percentage':
        feeAmount = this.calculatePercentageFee(amount);
        method = 'percentage';
        break;
      
      case 'flat':
        feeAmount = this.config.flatFee;
        method = 'flat';
        break;
      
      case 'hybrid':
        const percentageFee = this.calculatePercentageFee(amount);
        feeAmount = Math.max(percentageFee, this.config.flatFee);
        method = 'hybrid';
        break;
      
      default:
        feeAmount = this.calculatePercentageFee(amount);
        method = 'percentage';
    }

    // Apply min/max limits
    feeAmount = Math.max(feeAmount, this.config.minFee);
    feeAmount = Math.min(feeAmount, this.config.maxFee);

    // Ensure fee doesn't exceed amount
    feeAmount = Math.min(feeAmount, amount);

    // Calculate net amount
    const netAmount = amount - feeAmount;

    return {
      originalAmount: amount,
      feeAmount,
      netAmount,
      feePercentage: this.config.percentage,
      details: {
        method,
        minFee: this.config.minFee,
        maxFee: this.config.maxFee,
        appliedFee: feeAmount
      }
    };
  }

  /**
   * Calculate percentage-based fee
   */
  private calculatePercentageFee(amount: number): number {
    return Math.floor(amount * (this.config.percentage / 100));
  }

  /**
   * Update configuration
   */
  updateConfig(config: Partial<FeeConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get current configuration
   */
  getConfig(): FeeConfig {
    return { ...this.config };
  }

  /**
   * Check if fees are enabled
   */
  isFeeEnabled(): boolean {
    return this.config.enabled;
  }

  /**
   * Get fee percentage
   */
  getFeePercentage(): number {
    return this.config.percentage;
  }

  /**
   * Get fee wallet npub
   */
  getFeeWalletNpub(): string {
    return this.config.feeWalletNpub;
  }

  /**
   * Calculate fee split (if enabled)
   */
  calculateFeeSplit(feeAmount: number): Array<{ npub: string; amount: number }> {
    if (!this.config.feeSplit.enabled || this.config.feeSplit.recipients.length === 0) {
      return [{ npub: this.config.feeWalletNpub, amount: feeAmount }];
    }

    const splits: Array<{ npub: string; amount: number }> = [];
    let remaining = feeAmount;

    for (const recipient of this.config.feeSplit.recipients) {
      const amount = Math.floor(feeAmount * (recipient.percentage / 100));
      splits.push({ npub: recipient.npub, amount });
      remaining -= amount;
    }

    // Add any remaining amount to first recipient
    if (remaining > 0 && splits.length > 0) {
      splits[0].amount += remaining;
    }

    return splits;
  }
}

export default FeeCalculator;
