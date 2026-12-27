import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuoteMailtoHref,
  buildQuoteSummaryText,
  formatFileSize,
  INITIAL_QUOTE_VALUES,
  validateAttachmentFiles,
  validateQuoteForm,
  type QuoteFormValues,
} from './quoteValidation.ts';

const validSellValues: QuoteFormValues = {
  ...INITIAL_QUOTE_VALUES,
  fullName: 'Anna Weber',
  email: 'anna.weber@example.com',
  companyName: 'Alpine Metals GmbH',
  phone: '+43 316 123456',
  country: 'Austria',
  businessType: 'Metal Recycler',
  transactionType: 'sell',
  metalType: 'Copper',
  materialDescription: 'Clean stripped copper wire bales, dry stored.',
  estimatedQuantity: '25',
  quantityUnit: 'Metric Tons',
  materialQuality: 'Millberry / 99.9%',
  pickupLocation: 'Graz, Austria',
};

describe('validateQuoteForm', () => {
  it('accepts a valid sell quote request', () => {
    const errors = validateQuoteForm(validSellValues);
    assert.deepEqual(errors, {});
  });

  it('requires mandatory personal, business, material, and pickup fields for sell', () => {
    const errors = validateQuoteForm(INITIAL_QUOTE_VALUES);
    assert.ok(errors.fullName);
    assert.ok(errors.email);
    assert.ok(errors.companyName);
    assert.ok(errors.phone);
    assert.ok(errors.country);
    assert.ok(errors.businessType);
    assert.ok(errors.metalType);
    assert.ok(errors.materialDescription);
    assert.ok(errors.estimatedQuantity);
    assert.ok(errors.pickupLocation);
    assert.equal(errors.deliveryLocation, undefined);
  });

  it('switches required logistics field to deliveryLocation when buying', () => {
    const errors = validateQuoteForm({
      ...validSellValues,
      transactionType: 'buy',
      pickupLocation: '',
      deliveryLocation: '',
    });
    assert.equal(errors.pickupLocation, undefined);
    assert.ok(errors.deliveryLocation);
  });

  it('validates conditional Other fields for businessType and metalType', () => {
    const errors = validateQuoteForm({
      ...validSellValues,
      businessType: 'Other',
      otherBusinessType: ' ',
      metalType: 'Other',
      otherMetalType: '',
    });
    assert.ok(errors.otherBusinessType);
    assert.ok(errors.otherMetalType);
  });

  it('rejects invalid email, phone, and non-positive quantity', () => {
    const errors = validateQuoteForm({
      ...validSellValues,
      email: 'not-an-email',
      phone: '123',
      estimatedQuantity: '-5',
    });
    assert.ok(errors.email);
    assert.ok(errors.phone);
    assert.ok(errors.estimatedQuantity);
  });
});

describe('validateAttachmentFiles', () => {
  it('accepts supported files within size and count limits', () => {
    const res = validateAttachmentFiles([], [
      { name: 'copper-lot.jpg', size: 250_000 },
      { name: 'spec-sheet.pdf', size: 1_200_000 },
    ]);
    assert.equal(res.accepted.length, 2);
    assert.equal(res.errors.length, 0);
  });

  it('rejects unsupported extensions, empty files, oversized files, and excess count', () => {
    const res = validateAttachmentFiles([], [
      { name: 'malware.exe', size: 1000 },
      { name: 'empty.pdf', size: 0 },
      { name: 'huge.png', size: 11 * 1024 * 1024 },
    ]);
    assert.equal(res.accepted.length, 0);
    assert.equal(res.errors.length, 3);

    const fullExisting = [1, 2, 3, 4, 5].map((n) => ({ name: `f${n}.pdf`, size: 500 }));
    const overLimit = validateAttachmentFiles(fullExisting, [{ name: 'f6.pdf', size: 500 }]);
    assert.equal(overLimit.accepted.length, 0);
    assert.equal(overLimit.errors.length, 1);
  });
});

describe('formatFileSize and summaries', () => {
  it('formats byte sizes readably', () => {
    assert.equal(formatFileSize(512), '512 B');
    assert.equal(formatFileSize(2048), '2.0 KB');
    assert.equal(formatFileSize(2 * 1024 * 1024), '2.00 MB');
  });

  it('builds structured summary text and mailto href', () => {
    const text = buildQuoteSummaryText(validSellValues, [
      { name: 'copper-lot.jpg', size: 250_000 },
    ]);
    assert.match(text, /Sell Metal Scrap/);
    assert.match(text, /25 Metric Tons/);
    assert.match(text, /copper-lot\.jpg/);

    const href = buildQuoteMailtoHref('office@metaloop.com', validSellValues);
    assert.ok(href.startsWith('mailto:office@metaloop.com?subject='));
    assert.ok(href.includes('&body='));
  });
});
