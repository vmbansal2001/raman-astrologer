export const paymentBadgeAssetId =
  "image-44292e2df5693ef6f497ce0acec45ba2f81330f2-386x73-webp";

export function isPaymentBadge(value: {
  image?: { asset?: { _ref?: string } };
}) {
  return value.image?.asset?._ref === paymentBadgeAssetId;
}
