/**
 * Tianguis Bitcoin Mérida - Lightning Webhook Handler
 * 
 * Maneja webhooks de LNbits para procesar pagos.
 */

import { FeeCalculator } from '../fee-engine/fee-calculator';
import { defaultFeeConfig } from '../fee-engine/config';

export interface WebhookPayload {
  // Payment hash
  payment_hash: string;
  
  // Payment amount in satoshis
  amount: number;
  
  // Payment status
  status: 'paid' | 'pending' | 'failed';
  
  // Payment description
  description?: string;
  
  // Payment timestamp
  timestamp: number;
  
  // Merchant npub
  merchant_npub?: string;
  
  // Buyer npub
  buyer_npub?: string;
  
  // Listing ID
  listing_id?: string;
  
  // Extra metadata
  extra?: Record<string, any>;
}

export interface WebhookResponse {
  success: boolean;
  message: string;
  data?: any;
}

export class LightningWebhookHandler {
  private feeCalculator: FeeCalculator;

  constructor() {
    this.feeCalculator = new FeeCalculator(defaultFeeConfig);
  }

  /**
   * Handle incoming webhook from LNbits
   */
  async handleWebhook(payload: WebhookPayload): Promise<WebhookResponse> {
    try {
      console.log('📥 Received webhook:', payload);

      // Validate payload
      if (!this.validatePayload(payload)) {
        return {
          success: false,
          message: 'Invalid webhook payload'
        };
      }

      // Process based on status
      switch (payload.status) {
        case 'paid':
          return await this.handlePaymentSuccess(payload);
        
        case 'pending':
          return await this.handlePaymentPending(payload);
        
        case 'failed':
          return await this.handlePaymentFailed(payload);
        
        default:
          return {
            success: false,
            message: `Unknown payment status: ${payload.status}`
          };
      }
    } catch (error) {
      console.error('❌ Error handling webhook:', error);
      return {
        success: false,
        message: 'Internal server error'
      };
    }
  }

  /**
   * Validate webhook payload
   */
  private validatePayload(payload: WebhookPayload): boolean {
    if (!payload.payment_hash) {
      console.error('❌ Missing payment_hash');
      return false;
    }

    if (!payload.amount || payload.amount <= 0) {
      console.error('❌ Invalid amount');
      return false;
    }

    if (!payload.status) {
      console.error('❌ Missing status');
      return false;
    }

    return true;
  }

  /**
   * Handle successful payment
   */
  private async handlePaymentSuccess(payload: WebhookPayload): Promise<WebhookResponse> {
    console.log('✅ Payment successful:', payload.payment_hash);

    // Calculate fee
    const feeCalculation = this.feeCalculator.calculate(payload.amount);

    // Log fee calculation
    console.log('💰 Fee calculation:', {
      originalAmount: feeCalculation.originalAmount,
      feeAmount: feeCalculation.feeAmount,
      netAmount: feeCalculation.netAmount,
      feePercentage: feeCalculation.feePercentage
    });

    // If fees are enabled, process fee payment
    if (feeCalculation.feeAmount > 0) {
      await this.processFeePayment(payload, feeCalculation);
    }

    // Update merchant balance
    await this.updateMerchantBalance(payload, feeCalculation.netAmount);

    // Send notifications
    await this.sendNotifications(payload);

    // Log transaction
    await this.logTransaction(payload, feeCalculation);

    return {
      success: true,
      message: 'Payment processed successfully',
      data: {
        payment_hash: payload.payment_hash,
        amount: payload.amount,
        fee: feeCalculation.feeAmount,
        net: feeCalculation.netAmount
      }
    };
  }

  /**
   * Handle pending payment
   */
  private async handlePaymentPending(payload: WebhookPayload): Promise<WebhookResponse> {
    console.log('⏳ Payment pending:', payload.payment_hash);

    // Log pending payment
    await this.logTransaction(payload, {
      originalAmount: payload.amount,
      feeAmount: 0,
      netAmount: payload.amount,
      feePercentage: 0,
      details: {
        method: 'pending',
        minFee: 0,
        maxFee: 0,
        appliedFee: 0
      }
    });

    return {
      success: true,
      message: 'Payment pending'
    };
  }

  /**
   * Handle failed payment
   */
  private async handlePaymentFailed(payload: WebhookPayload): Promise<WebhookResponse> {
    console.log('❌ Payment failed:', payload.payment_hash);

    // Log failed payment
    await this.logTransaction(payload, {
      originalAmount: payload.amount,
      feeAmount: 0,
      netAmount: 0,
      feePercentage: 0,
      details: {
        method: 'failed',
        minFee: 0,
        maxFee: 0,
        appliedFee: 0
      }
    });

    return {
      success: true,
      message: 'Payment failed'
    };
  }

  /**
   * Process fee payment
   */
  private async processFeePayment(payload: WebhookPayload, feeCalculation: any): Promise<void> {
    console.log('💸 Processing fee payment:', feeCalculation.feeAmount);

    // Get fee split
    const feeSplits = this.feeCalculator.calculateFeeSplit(feeCalculation.feeAmount);

    // Process each fee split
    for (const split of feeSplits) {
      console.log(`💸 Sending ${split.amount} sats to ${split.npub}`);
      // TODO: Implement actual fee payment via LNbits API
    }
  }

  /**
   * Update merchant balance
   */
  private async updateMerchantBalance(payload: WebhookPayload, netAmount: number): Promise<void> {
    console.log('💰 Updating merchant balance:', netAmount);
    // TODO: Implement balance update in database
  }

  /**
   * Send notifications
   */
  private async sendNotifications(payload: WebhookPayload): Promise<void> {
    console.log('📧 Sending notifications');
    // TODO: Implement notifications (email, Telegram, etc.)
  }

  /**
   * Log transaction
   */
  private async logTransaction(payload: WebhookPayload, feeCalculation: any): Promise<void> {
    console.log('📝 Logging transaction');
    // TODO: Implement transaction logging in database
  }
}

export default LightningWebhookHandler;
