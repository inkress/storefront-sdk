import type { FeePricing } from '../types';
import type { HttpClient } from '../client';
import type {
  ApiResponse,
  Product,
  Merchant,
} from '../types';

export interface PublicMerchantFees {
  sub_total: number;
  discount_total: number;
  discount_code?: string | null;
  discount?: number;
  shipping_total: number;
  shipping_fee?: number;
  tax_total: number;
  tax?: number;
  before_tax_fee_total?: number;
  after_tax_fee_total?: number;

  /** Party totals. platform/provider/merchant totals are not returned to anonymous callers on live pricing (merchant/staff only). */
  customer_total: number;
  platform_total?: number;
  provider_total?: number;
  merchant_total?: number;

  /** Same values under their older names */
  total: number;
  transaction_total?: number;
  /** Not returned to anonymous callers on live pricing. */
  provider_fee?: number;
  platform_fee?: number;

  /** Legacy fee ids and mappings; empty on live pricing. */
  fee_ids?: number[];
  fee_mappings?: Array<Record<string, unknown>>;

  /** Currency code */
  currency: string;

  /** @deprecated Not returned by the API: read `sub_total`. */
  subtotal?: number;
  /** @deprecated Not returned by the API: read `platform_fee` and `provider_fee`. */
  fees?: { platform_fee: number; payment_processing_fee: number; total_fees: number };

  /** Inkress pricing breakdown, when the merchant is priced by it. */
  pricing?: FeePricing;

  /** @deprecated Not returned by the API. */
  pre_tax_fee_total?: number;
  /** @deprecated Not returned by the API. */
  post_tax_fee_total?: number;
  /** @deprecated Not returned by the API. */
  merchant?: {
    username: string;
    name: string;
    email: string;
    phone?: string;
    logo?: string;
    theme_colour?: string;
  };
}

export interface PublicMerchantTokens {
  publishable_key?: string;
  client_id?: string;
}

export interface MerchantProductsParams {
  page?: number;
  limit?: number;
}

export interface PaymentMethod {
  id: number;
  name: string;
  type: string;
  enabled: boolean;
  config?: Record<string, any>;
}

/**
 * Merchants resource for accessing public merchant information
 */
/** What to quote fees on. Without `total` and `currency_code` there is nothing to price. */
export interface MerchantFeesParams {
  total: number;
  currency_code: string;
  fulfillment_total?: number;
  method_id?: number;
  discount_code?: string;
  billing_plan_id?: string;
  /** What is being sold, so pricing rules for that source apply */
  payment_link_id?: string | number;
  booking_id?: string | number;
  cart_id?: string | number;
  kind?: string;
}

export class MerchantsResource {
  constructor(private client: HttpClient) {}

  /**
   * Get merchant public profile information
   */
  async getByUsername(merchantUsername: string): Promise<ApiResponse<Merchant>> {
    return this.client.get<Merchant>('/public/m', { username: merchantUsername });
  }

  /**
   * Get merchant by domain
   */
  async getByDomain(domain: string): Promise<ApiResponse<Merchant>> {
    return this.client.get<Merchant>('/public/m', { 'domain.cname': domain });
  }

  /**
   * Get merchant fee calculation
   */
  async getFees(
    merchantUsername: string,
    params?: MerchantFeesParams
  ): Promise<ApiResponse<PublicMerchantFees>> {
    return this.client.get<PublicMerchantFees>(`/public/m/${merchantUsername}/fees`, params);
  }

  /**
   * Get merchant's public products
   */
  async getProducts(
    merchantUsername: string,
    params?: MerchantProductsParams
  ): Promise<ApiResponse<Product[]>> {
    return this.client.get<Product[]>(
      `/public/m/${merchantUsername}/products`,
      params
    );
  }

  /**
   * Get merchant public tokens/keys
   */
  async getTokens(merchantUsername: string): Promise<ApiResponse<PublicMerchantTokens>> {
    return this.client.get<PublicMerchantTokens>(`/public/m/${merchantUsername}/tokens`);
  }

  /**
   * Get merchant payment methods
   */
  async getPaymentMethods(merchantUsername: string): Promise<ApiResponse<PaymentMethod[]>> {
    return this.client.get<PaymentMethod[]>(`/public/m/${merchantUsername}/payment_methods`);
  }
}
