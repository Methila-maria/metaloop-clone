import { EMAIL_PATTERN, PHONE_PATTERN } from './validation.ts';

export type BusinessType =
  | 'Metal Recycler'
  | 'Manufacturer'
  | 'Automotive Supplier'
  | 'Trader'
  | 'Other';

export type TransactionType = 'buy' | 'sell';

export type MetalType =
  | 'Copper'
  | 'Aluminum'
  | 'Stainless Steel'
  | 'Ferrous Metals'
  | 'Other';

export type QuantityUnit = 'Kilograms' | 'Metric Tons';

export const QUOTE_FILE_CONSTRAINTS = {
  maxFiles: 5,
  maxFileSizeBytes: 10 * 1024 * 1024, // 10 MB per file
  allowedExtensions: [
    '.pdf',
    '.jpg',
    '.jpeg',
    '.png',
    '.webp',
    '.csv',
    '.xlsx',
    '.xls',
    '.doc',
    '.docx',
  ],
  acceptAttr: '.pdf,.jpg,.jpeg,.png,.webp,.csv,.xlsx,.xls,.doc,.docx',
} as const;

export interface QuoteFormValues {
  fullName: string;
  email: string;
  companyName: string;
  phone: string;
  country: string;
  businessType: BusinessType | '';
  otherBusinessType: string;
  transactionType: TransactionType;
  metalType: MetalType | '';
  otherMetalType: string;
  materialDescription: string;
  estimatedQuantity: string;
  quantityUnit: QuantityUnit;
  materialQuality: string;
  pickupLocation: string;
  deliveryLocation: string;
  preferredSchedule: string;
  message: string;
}

export interface FileLike {
  name: string;
  size: number;
  type?: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues | 'attachments', string>>;

export const INITIAL_QUOTE_VALUES: QuoteFormValues = {
  fullName: '',
  email: '',
  companyName: '',
  phone: '',
  country: '',
  businessType: '',
  otherBusinessType: '',
  transactionType: 'sell',
  metalType: '',
  otherMetalType: '',
  materialDescription: '',
  estimatedQuantity: '',
  quantityUnit: 'Metric Tons',
  materialQuality: '',
  pickupLocation: '',
  deliveryLocation: '',
  preferredSchedule: '',
  message: '',
};

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateAttachmentFiles(
  existingFiles: FileLike[],
  incomingFiles: FileLike[],
): { accepted: FileLike[]; errors: string[] } {
  const errors: string[] = [];
  const accepted: FileLike[] = [];
  const existingKeys = new Set(existingFiles.map((f) => `${f.name}:${f.size}`));
  let remainingSlots = QUOTE_FILE_CONSTRAINTS.maxFiles - existingFiles.length;

  if (remainingSlots <= 0) {
    errors.push(
      `Maximum of ${QUOTE_FILE_CONSTRAINTS.maxFiles} files allowed. Remove a file to add another.`,
    );
    return { accepted, errors };
  }

  for (const file of incomingFiles) {
    const lowerName = file.name.toLowerCase();
    const dotIndex = lowerName.lastIndexOf('.');
    const ext = dotIndex >= 0 ? lowerName.slice(dotIndex) : '';

    if (
      !QUOTE_FILE_CONSTRAINTS.allowedExtensions.includes(
        ext as (typeof QUOTE_FILE_CONSTRAINTS.allowedExtensions)[number],
      )
    ) {
      errors.push(
        `"${file.name}" is not a supported format. Allowed: PDF, JPG, PNG, WEBP, CSV, XLS/XLSX, DOC/DOCX.`,
      );
      continue;
    }

    if (file.size === 0) {
      errors.push(`"${file.name}" is empty and cannot be attached.`);
      continue;
    }

    if (file.size > QUOTE_FILE_CONSTRAINTS.maxFileSizeBytes) {
      errors.push(
        `"${file.name}" exceeds the ${formatFileSize(QUOTE_FILE_CONSTRAINTS.maxFileSizeBytes)} limit.`,
      );
      continue;
    }

    const dedupeKey = `${file.name}:${file.size}`;
    if (existingKeys.has(dedupeKey) || accepted.some((f) => `${f.name}:${f.size}` === dedupeKey)) {
      errors.push(`"${file.name}" is already attached.`);
      continue;
    }

    if (remainingSlots <= 0) {
      errors.push(
        `Only ${QUOTE_FILE_CONSTRAINTS.maxFiles} files can be attached per quote request.`,
      );
      break;
    }

    accepted.push(file);
    remainingSlots -= 1;
  }

  return { accepted, errors };
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  // Personal Information
  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your business email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid business email address.';
  }

  if (!values.companyName.trim()) {
    errors.companyName = 'Please enter your company name.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else {
    const digitsCount = values.phone.replace(/\D/g, '').length;
    if (!PHONE_PATTERN.test(values.phone.trim()) || digitsCount < 6) {
      errors.phone = 'Please enter a valid phone number (at least 6 digits).';
    }
  }

  if (!values.country.trim()) {
    errors.country = 'Please select your country.';
  }

  // Business Information
  if (!values.businessType) {
    errors.businessType = 'Please select your business type.';
  } else if (values.businessType === 'Other' && !values.otherBusinessType.trim()) {
    errors.otherBusinessType = 'Please specify your business type.';
  }

  // Material Information
  if (!values.metalType) {
    errors.metalType = 'Please select a metal type.';
  } else if (values.metalType === 'Other' && !values.otherMetalType.trim()) {
    errors.otherMetalType = 'Please specify the metal type.';
  }

  if (!values.materialDescription.trim()) {
    errors.materialDescription = 'Please describe the material.';
  } else if (values.materialDescription.trim().length < 10) {
    errors.materialDescription = 'Please provide at least 10 characters describing the material.';
  }

  if (!values.estimatedQuantity.trim()) {
    errors.estimatedQuantity = 'Please enter an estimated quantity.';
  } else {
    const qty = Number(values.estimatedQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      errors.estimatedQuantity = 'Estimated quantity must be a positive number.';
    }
  }

  // Conditional Logistics validation based on Buy vs Sell
  if (values.transactionType === 'sell' && !values.pickupLocation.trim()) {
    errors.pickupLocation = 'Please enter the pickup location for the material you are selling.';
  }

  if (values.transactionType === 'buy' && !values.deliveryLocation.trim()) {
    errors.deliveryLocation = 'Please enter the delivery location for the material you are buying.';
  }

  return errors;
}

export function buildQuoteSummaryText(
  values: QuoteFormValues,
  attachments: FileLike[] = [],
): string {
  const businessLabel =
    values.businessType === 'Other' && values.otherBusinessType.trim()
      ? `Other (${values.otherBusinessType.trim()})`
      : values.businessType;

  const metalLabel =
    values.metalType === 'Other' && values.otherMetalType.trim()
      ? `Other (${values.otherMetalType.trim()})`
      : values.metalType;

  const transactionLabel =
    values.transactionType === 'buy' ? 'Buy Metal Scrap' : 'Sell Metal Scrap';

  const lines = [
    'Metaloop Request a Quote Summary',
    '--------------------------------',
    `Transaction Type: ${transactionLabel}`,
    `Full Name: ${values.fullName.trim()}`,
    `Business Email: ${values.email.trim()}`,
    `Company: ${values.companyName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Country: ${values.country}`,
    `Business Type: ${businessLabel}`,
    '',
    'Material Information',
    `Metal Type: ${metalLabel}`,
    `Estimated Quantity: ${values.estimatedQuantity.trim()} ${values.quantityUnit}`,
    values.materialQuality.trim() ? `Material Quality: ${values.materialQuality.trim()}` : '',
    `Description: ${values.materialDescription.trim()}`,
    '',
    'Logistics Information',
    values.pickupLocation.trim() ? `Pickup Location: ${values.pickupLocation.trim()}` : '',
    values.deliveryLocation.trim() ? `Delivery Location: ${values.deliveryLocation.trim()}` : '',
    values.preferredSchedule.trim() ? `Preferred Schedule: ${values.preferredSchedule.trim()}` : '',
    values.message.trim() ? `\nAdditional Requirements:\n${values.message.trim()}` : '',
    attachments.length > 0
      ? `\nSelected Files (attach manually when emailing):\n${attachments
          .map((f) => `- ${f.name} (${formatFileSize(f.size)})`)
          .join('\n')}`
      : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildQuoteMailtoHref(
  recipientEmail: string,
  values: QuoteFormValues,
  attachments: FileLike[] = [],
): string {
  const metalLabel =
    values.metalType === 'Other' && values.otherMetalType.trim()
      ? values.otherMetalType.trim()
      : values.metalType;
  const action = values.transactionType === 'buy' ? 'Buy' : 'Sell';
  const subject = encodeURIComponent(
    `[Quote Request — ${action}] ${metalLabel} (${values.estimatedQuantity.trim()} ${values.quantityUnit}) — ${values.companyName.trim()}`,
  );
  const body = encodeURIComponent(buildQuoteSummaryText(values, attachments));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
