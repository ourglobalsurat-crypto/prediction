export type BillingOwner = 'GlobalSurat' | 'GoKwik' | 'Meta' | 'Google';
export type PerformancePlatform = 'Meta' | 'Google' | 'MetaGoogle';

export interface SEODeliverable {
  id: string;
  name: string;
  monthlyPrice: number;
  included: boolean;
}

export interface ValueAddService {
  id: string;
  name: string;
  included: boolean;
  note: string;
  price: number;
}

export interface OneTimeSetupData {
  websiteCRO: { workHours: number; hourlyRate: number };
  goKwikSetup: { amount: number; billingOwner: 'GlobalSurat' | 'GoKwik' };
  gstRate: number;
}

export interface MonthlyRecurringData {
  seoDeliverables: SEODeliverable[];
  performanceMarketing: { platform: PerformancePlatform; metaFee: number; googleFee: number; bundleFee: number };
  socialMedia: {
    reels: { count: number; pricePerUnit: number };
    carouselPosts: { count: number; pricePerUnit: number };
    stories: { count: number; pricePerUnit: number };
  };
  valueAddServices: ValueAddService[];
  gstRate: number;
}

export interface DirectPassThroughData {
  goKwikSubscription: { amount: number; gstRate: number };
}

export interface AdSpendData {
  month: number;
  year: number;
  targetROAS: number;
  averageOrderValue: number;
  gstRate: number;
  dailySpend: number[];
}

export interface DashboardData {
  oneTimeSetup: OneTimeSetupData;
  monthlyRecurring: MonthlyRecurringData;
  directPassThrough: DirectPassThroughData;
  metaAds: AdSpendData;
  googleAds: AdSpendData;
}

export interface Client {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  data: DashboardData;
}

// ── Calculation result types ──────────────────────────────────────────────

export interface OneTimeCalc {
  cro: number;
  goKwikSetupAmount: number;
  gsSubtotal: number;
  gsGST: number;
  gsTotal: number;
  goKwikDirectAmount: number;
}

export interface MonthlyCalc {
  seo: number;
  perfMeta: number;
  perfGoogle: number;
  perfBundle: number;
  perfTotal: number;
  smReels: number;
  smCarousel: number;
  smStories: number;
  smTotal: number;
  valueAdd: number;
  subtotal: number;
  gst: number;
  total: number;
}

export interface GoKwikSubCalc {
  amount: number;
  gst: number;
  total: number;
}

export interface DailyMetric {
  day: number;
  spend: number;
  orderValue: number;
  orders: number;
}

export interface AdSpendCalc {
  dailyMetrics: DailyMetric[];
  monthlySpend: number;
  platformGST: number;
  platformPayable: number;
  totalOrderValue: number;
  totalOrders: number;
  avgROAS: number;
  daysInMonth: number;
}

export interface SummaryCalc {
  firstMonthGS: number;
  recurringGS: number;
  goKwikSetupDirect: number;
  goKwikMonthly: number;
  metaPayable: number;
  googlePayable: number;
  firstMonthTotal: number;
  recurringTotal: number;
  combinedOrderValue: number;
  combinedOrders: number;
  totalAdSpend: number;
  totalPlatformPayable: number;
  avgROAS: number;
  returnMultiple: number;
}

export const DEFAULT_DASHBOARD_DATA: DashboardData = {
  oneTimeSetup: {
    websiteCRO: { workHours: 20, hourlyRate: 1500 },
    goKwikSetup: { amount: 25000, billingOwner: 'GlobalSurat' },
    gstRate: 18,
  },
  monthlyRecurring: {
    seoDeliverables: [
      { id: 'seo-1', name: 'Technical SEO Audit', monthlyPrice: 5000, included: true },
      { id: 'seo-2', name: 'On-Page Optimization', monthlyPrice: 5000, included: true },
      { id: 'seo-3', name: 'Content Writing (4 blog posts)', monthlyPrice: 8000, included: true },
      { id: 'seo-4', name: 'Backlink Building', monthlyPrice: 5000, included: true },
      { id: 'seo-5', name: 'Monthly SEO Report', monthlyPrice: 2000, included: true },
    ],
    performanceMarketing: { platform: 'MetaGoogle', metaFee: 25000, googleFee: 25000, bundleFee: 35000 },
    socialMedia: {
      reels: { count: 8, pricePerUnit: 2500 },
      carouselPosts: { count: 12, pricePerUnit: 800 },
      stories: { count: 20, pricePerUnit: 200 },
    },
    valueAddServices: [
      { id: 'va-1', name: 'Monthly Strategy Call (30 min)', included: true, note: 'via Google Meet', price: 0 },
      { id: 'va-2', name: 'WhatsApp Support', included: true, note: 'Business hours Mon–Sat', price: 0 },
      { id: 'va-3', name: 'Monthly Performance Report', included: true, note: 'PDF format', price: 0 },
      { id: 'va-4', name: 'Competitor Analysis (quarterly)', included: false, note: '', price: 0 },
      { id: 'va-5', name: 'Email Marketing Setup', included: false, note: '', price: 2000 },
    ],
    gstRate: 18,
  },
  directPassThrough: {
    goKwikSubscription: { amount: 25000, gstRate: 18 },
  },
  metaAds: {
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    targetROAS: 3.5,
    averageOrderValue: 1200,
    gstRate: 18,
    dailySpend: [],
  },
  googleAds: {
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    targetROAS: 4.0,
    averageOrderValue: 1200,
    gstRate: 18,
    dailySpend: [],
  },
};
