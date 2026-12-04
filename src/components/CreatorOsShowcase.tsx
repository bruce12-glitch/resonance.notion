import React, { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import {
  CreatorOsWorkspaceTabs,
  CreatorTabId,
} from './CreatorOsWorkspaceTabs';
import { CREATOR_OS_SPEC } from '../data/creatorOsSpec';

export type CreatorStudioFilterId =
  | 'hub'
  | 'pipeline'
  | 'repurpose'
  | 'sponsors'
  | 'products'
  | 'analytics';

interface CreatorOsShowcaseProps {
  activeViewFilter?: CreatorStudioFilterId;
  onViewFilterChange?: (next: CreatorStudioFilterId) => void;
  onOpenBuy?: () => void;
  isOwned?: boolean;
  price?: number;
  compareAt?: number;
}

export const CreatorOsShowcase: React.FC<CreatorOsShowcaseProps> = ({
  activeViewFilter = 'pipeline',
  onOpenBuy,
  isOwned = false,
  price = 49,
}) => {
  const [showTemplates, setShowTemplates] = useState(false);

  const mappedTab: CreatorTabId =
    activeViewFilter === 'hub'
      ? 'hub'
      : activeViewFilter === 'repurpose'
      ? 'repurpose'
      : activeViewFilter === 'sponsors'
      ? 'sponsors'
      : activeViewFilter === 'products'
      ? 'products'
      : activeViewFilter === 'analytics'
      ? 'analytics'
      : 'pipeline';

  return (
    <div data-testid="creator-os-details-showcase" className="space-y-10">
      {/* Header Row */}
      <div className="space-y-2">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6940A5]">
          Live Interactive Preview
        </p>
        <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold tracking-[-0.03em] leading-[1.12] text-[#37352F] text-balance">
          Click through Creator OS. 10 modules, 12 linked databases.
        </h2>
        <p className="text-[15px] text-[#52504A] leading-[1.55] max-w-[660px]">
          Advance content stages, check off repurposed clips, and mark overdue sponsor invoices paid right here before you duplicate.
        </p>
      </div>

      {/* Interactive Notion Workspace Explorer */}
      <CreatorOsWorkspaceTabs
        initialTab={mappedTab}
        onOpenBuy={onOpenBuy}
        priceLabel={isOwned ? 'Open Delivery' : `Duplicate for $${price}`}
      />

      {/* Collapsible 8 Ready-to-Use Creator Page Templates Included */}
      <div
        data-testid="creator-os-templates-included"
        className="rounded-[16px] bg-[#FAF9F6] border border-[#E9E9E7] overflow-hidden"
      >
        <button
          type="button"
          data-testid="creator-os-templates-toggle"
          aria-expanded={showTemplates}
          onClick={() => setShowTemplates((v) => !v)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F4F3F0] transition-colors cursor-pointer"
        >
          <div className="space-y-0.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#6940A5]">
              Built-In Page Templates
            </p>
            <h4 className="font-display text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#37352F]">
              Includes {CREATOR_OS_SPEC.readyTemplates.length} ready-to-use creator templates
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#37352F] shrink-0 whitespace-nowrap">
            <span>{showTemplates ? 'Hide list' : 'Show all 8'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showTemplates ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {showTemplates && (
          <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E9E9E7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CREATOR_OS_SPEC.readyTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="rounded-[12px] bg-white border border-[#E9E9E7] p-3.5 space-y-1"
              >
                <div className="flex items-center gap-2 text-[#37352F]">
                  <FileText className="w-3.5 h-3.5 text-[#6940A5] shrink-0" />
                  <h5 className="text-[13.5px] font-semibold leading-snug">
                    {tpl.title}
                  </h5>
                </div>
                <p className="text-[11px] font-mono text-[#6E6D68]">
                  In {tpl.triggerContext}
                </p>
                <p className="text-[12.5px] text-[#52504A] leading-[1.45]">
                  {tpl.contains}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
