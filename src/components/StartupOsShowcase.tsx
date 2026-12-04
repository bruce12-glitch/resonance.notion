import React, { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import {
  StartupOsWorkspaceTabs,
  StartupTabId,
} from './StartupOsWorkspaceTabs';
import { STARTUP_OS_SPEC } from '../data/startupOsSpec';

export type StartupStudioFilterId =
  | 'hub'
  | 'okrs'
  | 'roadmap'
  | 'fundraising'
  | 'runway'
  | 'customers';

interface StartupOsShowcaseProps {
  activeViewFilter?: StartupStudioFilterId;
  onViewFilterChange?: (next: StartupStudioFilterId) => void;
  onOpenBuy?: () => void;
  isOwned?: boolean;
  price?: number;
  compareAt?: number;
}

export const StartupOsShowcase: React.FC<StartupOsShowcaseProps> = ({
  activeViewFilter = 'runway',
  onOpenBuy,
  isOwned = false,
  price = 69,
}) => {
  const [showTemplates, setShowTemplates] = useState(false);

  const mappedTab: StartupTabId =
    activeViewFilter === 'hub'
      ? 'hub'
      : activeViewFilter === 'okrs'
      ? 'okrs'
      : activeViewFilter === 'roadmap'
      ? 'roadmap'
      : activeViewFilter === 'fundraising'
      ? 'fundraising'
      : activeViewFilter === 'customers'
      ? 'customers'
      : 'runway';

  return (
    <div data-testid="startup-os-details-showcase" className="space-y-10">
      {/* Header Row */}
      <div className="space-y-2">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F7B6C]">
          Live Interactive Preview
        </p>
        <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold tracking-[-0.03em] leading-[1.12] text-[#37352F] text-balance">
          Click through Startup OS. 10 modules, 13 linked databases.
        </h2>
        <p className="text-[15px] text-[#52504A] leading-[1.55] max-w-[660px]">
          Stress-test live runway hires, move investor stages, adjust quarterly OKRs, and cycle sprint tickets right here before you duplicate.
        </p>
      </div>

      {/* Interactive Notion Workspace Explorer */}
      <StartupOsWorkspaceTabs
        initialTab={mappedTab}
        onOpenBuy={onOpenBuy}
        priceLabel={isOwned ? 'Open Delivery' : `Duplicate for $${price}`}
      />

      {/* Collapsible 8 Ready-to-Use Startup Page Templates Included */}
      <div
        data-testid="startup-os-templates-included"
        className="rounded-[16px] bg-[#FAF9F6] border border-[#E9E9E7] overflow-hidden"
      >
        <button
          type="button"
          data-testid="startup-os-templates-toggle"
          aria-expanded={showTemplates}
          onClick={() => setShowTemplates((v) => !v)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F4F3F0] transition-colors cursor-pointer"
        >
          <div className="space-y-0.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#0F7B6C]">
              Built-In Page Templates
            </p>
            <h4 className="font-display text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#37352F]">
              Includes {STARTUP_OS_SPEC.readyTemplates.length} ready-to-use founder templates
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
            {STARTUP_OS_SPEC.readyTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="rounded-[12px] bg-white border border-[#E9E9E7] p-3.5 space-y-1"
              >
                <div className="flex items-center gap-2 text-[#37352F]">
                  <FileText className="w-3.5 h-3.5 text-[#0F7B6C] shrink-0" />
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
