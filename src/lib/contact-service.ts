export const contactServices = ["business-phones", "business-it", "commercial-security"] as const;

export const contactServiceLabels: Record<(typeof contactServices)[number], string> = {
  "business-phones": "Business phone systems",
  "business-it": "Business IT support",
  "commercial-security": "Commercial cameras and access control",
};

export function isContactService(value: unknown): value is (typeof contactServices)[number] {
  return contactServices.some((service) => service === value);
}
