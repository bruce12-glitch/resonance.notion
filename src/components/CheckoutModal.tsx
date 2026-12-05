import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  CreditCard,
  Download,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import {
  calculateDiscountedPrice,
  DigitalDeliveryPackage,
  formatCardNumberInput,
  formatPrice,
  generateDeliveryPackage,
  isSafeHttpsUrl,
  PaymentProvider,
  sanitizeSlugForFilename,
  validateCheckoutInput,
} from '../utils/storeLogic';

export interface CheckoutTarget {
  name: string;
  slug: string;
  price: number;
  compareAt?: number;
  pro: boolean;
  whatsInside?: string[];
}

export const CheckoutModal: React.FC<{
  target: CheckoutTarget | null;
  activeDelivery: DigitalDeliveryPackage | null;
  onClose: () => void;
  onCompletePurchase: (pkg: DigitalDeliveryPackage) => void;
}> = ({ target, activeDelivery, onClose, onCompletePurchase }) => {
  const [provider, setProvider] = useState<PaymentProvider>('stripe');
  const [email, setEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deliveryPkg, setDeliveryPkg] = useState<DigitalDeliveryPackage | null>(
    activeDelivery
  );
  const [copiedKey, setCopiedKey] = useState(false);
  const [duplicatedPreview, setDuplicatedPreview] = useState(false);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const submitTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const clearPaymentFields = () => {
    setCardNumber('');
    setExpiry('');
    setCvc('');
  };

  useEffect(() => {
    setDeliveryPkg(activeDelivery);
    setErrors({});
    setSubmitting(false);
    setCopiedKey(false);
    setDuplicatedPreview(false);
    setPromoCode('');
    clearPaymentFields();

    if (target && !activeDelivery) {
      const timer = window.setTimeout(() => {
        emailInputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
  }, [target, activeDelivery]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) window.clearTimeout(submitTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!target && !deliveryPkg) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        clearPaymentFields();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [target, deliveryPkg, onClose]);

  if (!target && !deliveryPkg) return null;

  const handleClose = () => {
    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
    clearPaymentFields();
    onClose();
  };

  const basePrice = target ? target.price : deliveryPkg?.amountPaid || 0;
  const { finalPrice, discountAmount, appliedCode } = calculateDiscountedPrice(
    basePrice,
    promoCode
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target || submitting) return;

    const validation = validateCheckoutInput({
      email,
      provider,
      cardNumber,
      expiry,
      cvc,
      promoCode,
      price: target.price,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    submitTimerRef.current = window.setTimeout(() => {
      const pkg = generateDeliveryPackage({
        itemName: target.name,
        itemSlug: target.slug,
        price: finalPrice,
        provider,
        customerEmail: email,
        whatsInside: target.whatsInside,
      });
      clearPaymentFields();
      setSubmitting(false);
      setDeliveryPkg(pkg);
      onCompletePurchase(pkg);
      submitTimerRef.current = null;
    }, 650);
  };

  const handleDownloadBlueprint = (pkg: DigitalDeliveryPackage) => {
    const safeFilenameSlug = sanitizeSlugForFilename(pkg.itemSlug);
    const blob = new Blob([pkg.blueprintMarkdown], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeFilenameSlug}-notion-blueprint.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyLicense = (key: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(key).catch(() => {});
    }
    setCopiedKey(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        deliveryPkg
          ? `Automated Digital Delivery — ${deliveryPkg.itemName}`
          : `Checkout — ${target?.name}`
      }
      className="fixed inset-0 z-[95] bg-[#37352F]/40 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[540px] rounded-[16px] bg-white border border-[#E9E9E7] shadow-[0_8px_24px_rgba(55,53,47,0.08)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-[#E9E9E7] flex items-center justify-between bg-[#F7F6F3]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#37352F]" />
            <span className="text-[14px] font-semibold text-[#37352F]">
              {deliveryPkg
                ? 'Your Workspace Is Ready'
                : finalPrice === 0
                ? 'Duplicate Free Workspace'
                : 'One-Time Access · Instant Duplicate'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close checkout"
            className="w-8 h-8 rounded-[8px] inline-flex items-center justify-center text-[#52504A] hover:bg-[#E9E9E7] cursor-pointer"
          >
            ✕
          </button>
        </div>

        {deliveryPkg ? (
          /* Automated Digital Delivery View */
          <div className="p-6 space-y-6">
            <div className="p-4 rounded-[12px] bg-[#F7F6F3] border border-[#E9E9E7] flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#0F7B6C] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-[18px] font-semibold text-[#37352F]">
                  Your {deliveryPkg.itemName} workspace is ready
                </h3>
                <p className="text-[13px] text-[#52504A]">
                  Receipt & duplication link sent to{' '}
                  <span className="font-medium text-[#37352F]">
                    {deliveryPkg.customerEmail}
                  </span>{' '}
                  via {deliveryPkg.provider === 'stripe' ? 'Stripe' : 'Lemon Squeezy'}.
                </p>
              </div>
            </div>

            {/* Automated Delivery Pipeline Status */}
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { step: '1. Payment', status: 'Verified' },
                { step: '2. License Key', status: 'Provisioned' },
                { step: '3. Notion Link', status: 'Ready' },
              ].map((s) => (
                <div
                  key={s.step}
                  className="p-2.5 rounded-[8px] border border-[#E9E9E7] bg-white"
                >
                  <p className="text-[11px] text-[#6E6D68] font-medium">{s.step}</p>
                  <p className="text-[12px] font-semibold text-[#0F7B6C]">{s.status}</p>
                </div>
              ))}
            </div>

            {/* License Key Box */}
            <div className="space-y-1.5">
              <label className="block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6D68]">
                License Key & Order ID ({deliveryPkg.orderId})
              </label>
              <div className="flex items-center justify-between gap-2 p-3 rounded-[8px] bg-[#F7F6F3] border border-[#D3D1CB] font-mono text-[13px] text-[#37352F]">
                <span className="truncate">{deliveryPkg.licenseKey}</span>
                <button
                  type="button"
                  onClick={() => handleCopyLicense(deliveryPkg.licenseKey)}
                  className="px-2.5 py-1 rounded-[6px] bg-white border border-[#D3D1CB] hover:bg-[#F7F6F3] text-[12px] font-sans font-medium text-[#37352F] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  {copiedKey ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0F7B6C]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Primary Digital Delivery Actions */}
            <div className="space-y-2.5">
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.012 }}
                whileTap={{ scale: 0.978 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={() => setDuplicatedPreview(true)}
                className="btn-motion-primary w-full h-11 px-4 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Duplicate to Notion Workspace</span>
                <ArrowUpRight className="w-4 h-4 btn-arrow-diagonal" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.01 }}
                whileTap={{ scale: 0.978 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                onClick={() => handleDownloadBlueprint(deliveryPkg)}
                className="btn-motion-secondary w-full h-10 px-4 rounded-[10px] border border-[#D3D1CB] bg-white hover:bg-[#F7F6F3] text-[#37352F] text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Setup Blueprint & Receipt (.md)</span>
              </motion.button>
            </div>

            {duplicatedPreview && isSafeHttpsUrl(deliveryPkg.notionDuplicateUrl) && (
              <div className="p-4 rounded-[10px] bg-[#F7F6F3] border border-[#E9E9E7] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#37352F]">
                    Notion Duplication Link Active
                  </span>
                  <span className="text-[12px] text-[#0F7B6C] font-medium">
                    Ready to import
                  </span>
                </div>
                <p className="text-[12px] font-mono text-[#52504A] break-all">
                  {deliveryPkg.notionDuplicateUrl}
                </p>
                {isSafeHttpsUrl(deliveryPkg.circleCommunityInviteUrl) && (
                  <p className="text-[12px] text-[#52504A] pt-1 border-t border-[#E9E9E7]">
                    Private Circle Community Invite:{' '}
                    <span className="font-mono text-[#37352F]">
                      {deliveryPkg.circleCommunityInviteUrl}
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Checkout Form View */
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
            {/* Order Summary Row */}
            <div className="p-4 rounded-[12px] bg-[#F7F6F3] border border-[#E9E9E7] flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-[18px] font-semibold text-[#37352F]">
                    {target?.name}
                  </h3>
                  {target?.pro && (
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2383E2]">
                      · PRO
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[#6E6D68] mt-0.5">
                  Instant Notion duplicate link + lifetime updates · Pay once, never monthly
                </p>
              </div>
              <div className="text-right tabular-nums">
                {discountAmount > 0 ? (
                  <div>
                    <span className="text-[13px] text-[#9B9A97] line-through mr-1.5">
                      {formatPrice(basePrice)}
                    </span>
                    <span className="text-[18px] font-bold text-[#37352F]">
                      ${finalPrice}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    {target?.compareAt !== undefined && (
                      <span className="text-[14px] text-[#9B9A97] line-through">
                        {formatPrice(target.compareAt)}
                      </span>
                    )}
                    <span className="text-[18px] font-bold text-[#37352F]">
                      {formatPrice(basePrice)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Gateway Selector (Stripe vs Lemon Squeezy) */}
            <div className="space-y-1.5">
              <label className="block text-[13px] font-medium text-[#37352F]">
                Payment & Automated Delivery Provider
              </label>
              <div className="grid grid-cols-2 gap-2.5" role="radiogroup">
                <button
                  type="button"
                  role="radio"
                  aria-checked={provider === 'stripe'}
                  onClick={() => setProvider('stripe')}
                  className={`h-11 px-3.5 rounded-[10px] border text-[13px] font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    provider === 'stripe'
                      ? 'border-[#37352F] bg-[#37352F] text-white'
                      : 'border-[#D3D1CB] bg-white text-[#52504A] hover:bg-[#F7F6F3]'
                  }`}
                >
                  <span>Stripe Checkout</span>
                  <CreditCard className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={provider === 'lemonsqueezy'}
                  onClick={() => setProvider('lemonsqueezy')}
                  className={`h-11 px-3.5 rounded-[10px] border text-[13px] font-semibold flex items-center justify-between transition-all cursor-pointer ${
                    provider === 'lemonsqueezy'
                      ? 'border-[#37352F] bg-[#37352F] text-white'
                      : 'border-[#D3D1CB] bg-white text-[#52504A] hover:bg-[#F7F6F3]'
                  }`}
                >
                  <span>Lemon Squeezy</span>
                  <ShieldCheck className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="checkout-email"
                className="block text-[13px] font-medium text-[#37352F]"
              >
                Delivery Email Address
              </label>
              <input
                ref={emailInputRef}
                id="checkout-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] text-[#37352F] placeholder:text-[#9B9A97] focus:outline-none focus:bg-white ${
                  errors.email
                    ? 'border-[#C43B3B] focus:border-[#C43B3B]'
                    : 'border-[#D3D1CB] focus:border-[#37352F]'
                }`}
              />
              {errors.email && (
                <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.email}</p>
              )}
            </div>

            {/* Discount Code & Card Details (only if paid template) */}
            {basePrice > 0 && (
              <>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="checkout-promo"
                      className="block text-[13px] font-medium text-[#37352F]"
                    >
                      Discount Code
                    </label>
                    <button
                      type="button"
                      onClick={() => setPromoCode('ORGANIZE2026')}
                      className="text-[12px] text-[#52504A] underline hover:text-[#37352F] cursor-pointer"
                    >
                      Apply 2026 Promo (ORGANIZE2026)
                    </button>
                  </div>
                  <input
                    id="checkout-promo"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="ORGANIZE2026"
                    className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] text-[#37352F] placeholder:text-[#9B9A97] ${
                      errors.promoCode ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                    }`}
                  />
                  {appliedCode && (
                    <p className="text-[12px] text-[#0F7B6C] font-medium">
                      Code {appliedCode} applied — saving ${discountAmount}
                    </p>
                  )}
                  {errors.promoCode && (
                    <p className="text-[13px] text-[#C43B3B]">{errors.promoCode}</p>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] text-[#6E6D68]">
                      Sandbox checkout · Do not enter a real card
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCardNumber('4242 4242 4242 4242');
                        setExpiry('12/28');
                        setCvc('424');
                        setErrors((prev) => ({
                          ...prev,
                          cardNumber: undefined,
                          expiry: undefined,
                          cvc: undefined,
                        }));
                      }}
                      className="text-[12px] font-medium text-[#2383E2] hover:underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      Use test card
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-card"
                      className="block text-[13px] font-medium text-[#37352F]"
                    >
                      Test Card Number ({provider === 'stripe' ? 'Stripe' : 'Lemon Squeezy'})
                    </label>
                    <input
                      id="checkout-card"
                      type="text"
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={19}
                      aria-invalid={Boolean(errors.cardNumber)}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumberInput(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] tabular-nums text-[#37352F] focus:outline-none focus:bg-white focus:border-[#37352F] ${
                        errors.cardNumber ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                      }`}
                    />
                    {errors.cardNumber && (
                      <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.cardNumber}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-expiry"
                        className="block text-[13px] font-medium text-[#37352F]"
                      >
                        Expiry (MM/YY)
                      </label>
                      <input
                        id="checkout-expiry"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={5}
                        aria-invalid={Boolean(errors.expiry)}
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="12/28"
                        className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] tabular-nums text-[#37352F] focus:outline-none focus:bg-white focus:border-[#37352F] ${
                          errors.expiry ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                        }`}
                      />
                      {errors.expiry && (
                        <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.expiry}</p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-cvc"
                        className="block text-[13px] font-medium text-[#37352F]"
                      >
                        CVC
                      </label>
                      <input
                        id="checkout-cvc"
                        type="password"
                        inputMode="numeric"
                        autoComplete="off"
                        maxLength={4}
                        aria-invalid={Boolean(errors.cvc)}
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="424"
                        className={`w-full h-10 px-3 rounded-[8px] bg-[#F7F6F3] border text-[14px] tabular-nums text-[#37352F] focus:outline-none focus:bg-white focus:border-[#37352F] ${
                          errors.cvc ? 'border-[#C43B3B]' : 'border-[#D3D1CB]'
                        }`}
                      />
                      {errors.cvc && (
                        <p role="alert" className="text-[13px] text-[#C43B3B]">{errors.cvc}</p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ y: -1.5, scale: 1.012 }}
              whileTap={{ scale: 0.978 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="btn-motion-primary w-full h-12 rounded-[10px] bg-[#37352F] hover:bg-[#2F2D28] disabled:opacity-40 text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? (
                <span>Preparing your Notion workspace...</span>
              ) : finalPrice === 0 ? (
                <span>Send My Free Duplicate Link ($0)</span>
              ) : (
                <span>
                  Complete &amp; Duplicate {target?.name} (${finalPrice})
                </span>
              )}
            </motion.button>

            <p className="text-center text-[12px] text-[#6E6D68] leading-[1.45]">
              Works on Notion’s free plan · Delivered instantly by email · 14-day make-it-right guarantee
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
