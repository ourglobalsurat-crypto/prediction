import type {
  OneTimeSetupData, MonthlyRecurringData, DirectPassThroughData, AdSpendData,
  OneTimeCalc, MonthlyCalc, GoKwikSubCalc, AdSpendCalc, SummaryCalc,
} from '../types/dashboard';
import { ensureDailySpend, getDaysInMonth } from './dateUtils';

export function calcOneTime(d: OneTimeSetupData): OneTimeCalc {
  const cro = Math.max(0, d.websiteCRO.workHours) * Math.max(0, d.websiteCRO.hourlyRate);
  const goKwikAmt = Math.max(0, d.goKwikSetup.amount);
  const isGSBilling = d.goKwikSetup.billingOwner === 'GlobalSurat';

  const gsSubtotal = cro + (isGSBilling ? goKwikAmt : 0);
  const gsGST = gsSubtotal * (d.gstRate / 100);
  const gsTotal = gsSubtotal + gsGST;

  return {
    cro,
    goKwikSetupAmount: goKwikAmt,
    gsSubtotal,
    gsGST,
    gsTotal,
    goKwikDirectAmount: isGSBilling ? 0 : goKwikAmt,
  };
}

export function calcMonthly(d: MonthlyRecurringData): MonthlyCalc {
  const seo = d.seoDeliverables
    .filter((x) => x.included)
    .reduce((sum, x) => sum + Math.max(0, x.monthlyPrice), 0);

  const { platform, metaFee, googleFee, bundleFee } = d.performanceMarketing;
  const perfMeta   = platform === 'Meta'        ? Math.max(0, metaFee)   : 0;
  const perfGoogle = platform === 'Google'      ? Math.max(0, googleFee) : 0;
  const perfBundle = platform === 'MetaGoogle'  ? Math.max(0, bundleFee) : 0;
  const perfTotal  = perfMeta + perfGoogle + perfBundle;

  const smReels = Math.max(0, d.socialMedia.reels.count) * Math.max(0, d.socialMedia.reels.pricePerUnit);
  const smCarousel = Math.max(0, d.socialMedia.carouselPosts.count) * Math.max(0, d.socialMedia.carouselPosts.pricePerUnit);
  const smStories = Math.max(0, d.socialMedia.stories.count) * Math.max(0, d.socialMedia.stories.pricePerUnit);
  const smTotal = smReels + smCarousel + smStories;

  const valueAdd = d.valueAddServices
    .filter((x) => x.included)
    .reduce((sum, x) => sum + Math.max(0, x.price), 0);

  const subtotal = seo + perfTotal + smTotal + valueAdd;
  const gst = subtotal * (d.gstRate / 100);
  const total = subtotal + gst;

  return { seo, perfMeta, perfGoogle, perfBundle, perfTotal, smReels, smCarousel, smStories, smTotal, valueAdd, subtotal, gst, total };
}

export function calcGoKwikSub(d: DirectPassThroughData): GoKwikSubCalc {
  const amount = Math.max(0, d.goKwikSubscription.amount);
  const gst = amount * (d.goKwikSubscription.gstRate / 100);
  return { amount, gst, total: amount + gst };
}

export function calcAdSpend(d: AdSpendData): AdSpendCalc {
  const daysInMonth = getDaysInMonth(d.month, d.year);
  const spend = ensureDailySpend(d.dailySpend, d.month, d.year);
  const roas = Math.max(0, d.targetROAS);
  const aov = Math.max(0, d.averageOrderValue);

  const dailyMetrics = spend.map((s, i) => {
    const safe = Math.max(0, s);
    const orderValue = safe * roas;
    const orders = aov > 0 ? orderValue / aov : 0;
    return { day: i + 1, spend: safe, orderValue, orders };
  });

  const monthlySpend = dailyMetrics.reduce((s, d) => s + d.spend, 0);
  const totalOrderValue = dailyMetrics.reduce((s, d) => s + d.orderValue, 0);
  const totalOrders = aov > 0 ? totalOrderValue / aov : 0;
  const avgROAS = monthlySpend > 0 ? totalOrderValue / monthlySpend : 0;
  const platformGST = monthlySpend * (d.gstRate / 100);
  const platformPayable = monthlySpend + platformGST;

  return { dailyMetrics, monthlySpend, platformGST, platformPayable, totalOrderValue, totalOrders, avgROAS, daysInMonth };
}

export function calcSummary(
  ot: OneTimeCalc,
  mo: MonthlyCalc,
  gk: GoKwikSubCalc,
  meta: AdSpendCalc,
  google: AdSpendCalc,
): SummaryCalc {
  const firstMonthGS = ot.gsTotal + mo.total;
  const recurringGS = mo.total;

  const firstMonthTotal = firstMonthGS + ot.goKwikDirectAmount + gk.total + meta.platformPayable + google.platformPayable;
  const recurringTotal = recurringGS + gk.total + meta.platformPayable + google.platformPayable;

  const combinedOrderValue = meta.totalOrderValue + google.totalOrderValue;
  const combinedOrders = meta.totalOrders + google.totalOrders;
  const totalAdSpend = meta.monthlySpend + google.monthlySpend;
  const totalPlatformPayable = meta.platformPayable + google.platformPayable;
  const avgROAS = totalAdSpend > 0 ? combinedOrderValue / totalAdSpend : 0;
  const returnMultiple = totalPlatformPayable > 0 ? combinedOrderValue / totalPlatformPayable : 0;

  return {
    firstMonthGS, recurringGS,
    goKwikSetupDirect: ot.goKwikDirectAmount,
    goKwikMonthly: gk.total,
    metaPayable: meta.platformPayable,
    googlePayable: google.platformPayable,
    firstMonthTotal, recurringTotal,
    combinedOrderValue, combinedOrders,
    totalAdSpend, totalPlatformPayable,
    avgROAS, returnMultiple,
  };
}
