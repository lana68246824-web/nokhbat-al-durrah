import { DeliveryConfig, NeighborhoodRule } from '../types';

export interface NeighborhoodRuleResult {
  minOrder: number;
  deliveryFee: number;
  isDeliveryAvailable: boolean;
  matchedRuleName?: string;
  isCustomRule: boolean;
}

export function getNeighborhoodRule(
  neighborhoodInput: string | undefined,
  config: DeliveryConfig
): NeighborhoodRuleResult {
  if (!neighborhoodInput || !neighborhoodInput.trim()) {
    return {
      minOrder: config.defaultMinOrder,
      deliveryFee: config.defaultDeliveryFee,
      isDeliveryAvailable: true,
      isCustomRule: false
    };
  }

  // Clean the input string (trim, convert Arabic alef variants, remove prefix "حي")
  const cleanInput = neighborhoodInput
    .trim()
    .toLowerCase()
    .replace(/^حي\s+/, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه');

  if (!cleanInput) {
    return {
      minOrder: config.defaultMinOrder,
      deliveryFee: config.defaultDeliveryFee,
      isDeliveryAvailable: true,
      isCustomRule: false
    };
  }

  // Find matching neighborhood rule
  const matched = config.neighborhoodRules.find(rule => {
    const cleanRule = rule.neighborhoodName
      .trim()
      .toLowerCase()
      .replace(/^حي\s+/, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه');

    return cleanRule === cleanInput || cleanInput.includes(cleanRule) || cleanRule.includes(cleanInput);
  });

  if (matched) {
    return {
      minOrder: matched.minOrder,
      deliveryFee: matched.deliveryFee,
      isDeliveryAvailable: matched.isDeliveryAvailable,
      matchedRuleName: matched.neighborhoodName,
      isCustomRule: true
    };
  }

  return {
    minOrder: config.defaultMinOrder,
    deliveryFee: config.defaultDeliveryFee,
    isDeliveryAvailable: true,
    isCustomRule: false
  };
}

export function calculateEffectiveDeliveryFee(
  subtotal: number,
  fulfillmentType: 'delivery' | 'pickup' | undefined,
  ruleFee: number,
  config: DeliveryConfig
): { fee: number; isFreeDelivery: boolean } {
  if (fulfillmentType !== 'delivery') {
    return { fee: 0, isFreeDelivery: false };
  }

  const freeThreshold = config.freeDeliveryThreshold ?? 0;
  if (freeThreshold > 0 && subtotal >= freeThreshold) {
    return { fee: 0, isFreeDelivery: true };
  }

  return { fee: ruleFee, isFreeDelivery: false };
}
