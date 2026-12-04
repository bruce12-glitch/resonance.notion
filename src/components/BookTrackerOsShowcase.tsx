import React, { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import { BOOK_TRACKER_OS_SPEC } from '../data/bookTrackerOsSpec';
import { BookTrackerOsWorkspaceTabs } from './BookTrackerOsWorkspaceTabs';
import { RealScreenshotStrip } from './RealScreenshotStrip';

export type BookTrackerStudioFilterId =
  | 'all'
  | 'telemetry'
  | 'queue'
  | 'library'
  | 'timeline';

interface BookTrackerOsShowcaseProps {
  activeViewFilter?: BookTrackerStudioFilterId;
  onViewFilterChange?: (next: BookTrackerStudioFilterId) => void;
  onOpenBuy?: () => void;
  isOwned?: boolean;
  price?: number;
  compareAt?: number;
}

export const BookTrackerOsShowcase: React.FC<BookTrackerOsShowcaseProps> = ({
  onOpenBuy,
  isOwned = false,
  price = 29,
}) => {
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <div data-testid="book-tracker-os-details-showcase" className="space-y-10">
      {/* Header Row */}
      <div className="space-y-2">
        <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F7B6C]">
          Live Interactive Preview
        </p>
        <h2 className="font-display text-[clamp(24px,3.2vw,34px)] font-bold tracking-[-0.03em] leading-[1.12] text-[#37352F] text-balance">
          Try the live library. Six Notion charts and an auto-ranked reading queue.
        </h2>
        <p className="text-[15px] text-[#52504A] leading-[1.55] max-w-[660px]">
          Toggle Owned checkboxes to watch Σ Queue Score re-rank, rescue a stale book, and move titles across reading stages below.
        </p>
      </div>

      {/* Interactive Notion Workspace Explorer */}
      <BookTrackerOsWorkspaceTabs
        onOpenBuy={onOpenBuy}
        priceLabel={isOwned ? 'Open Delivery' : `Duplicate for $${price}`}
      />

      {/* Real Notion Screenshots */}
      <RealScreenshotStrip
        title="Inside the actual Notion pages"
        subtitle="See the live Notion charts, ranked reading queue, five-stage board, and finished book ledger."
        accentColor="#0F7B6C"
        testIdPrefix="book-tracker-os"
        items={[
          {
            id: 'charts',
            src: '/assets/aistudio/image_fd465e35.png',
            title: 'Finished/Month & Genre Mix',
            caption: 'Native Notion monthly bar chart beside a 12-genre reading donut.',
          },
          {
            id: 'queue',
            src: '/assets/aistudio/image_6abf0d88.png',
            title: 'Up Next (Ranked) & Stale Alerts',
            caption: 'Automatic Σ Queue Score alongside 14-day stale book reminders.',
          },
          {
            id: 'board',
            src: '/assets/aistudio/image_c6762db2.png',
            title: '5-Stage Board & Author Gallery',
            caption: 'Move books from Want to Read through Finished with cover cards.',
          },
          {
            id: 'ledger',
            src: '/assets/aistudio/image_dd2f2154.png',
            title: 'Wishlist & Finished Ledgers',
            caption: 'Star ratings, finish dates, and Review Written checkboxes.',
          },
        ]}
      />

      {/* Collapsible 8 Ready-to-Use Page Templates Included */}
      <div
        data-testid="book-tracker-os-templates-included"
        className="rounded-[16px] bg-[#FAF9F6] border border-[#E9E9E7] overflow-hidden"
      >
        <button
          type="button"
          data-testid="book-tracker-os-templates-toggle"
          aria-expanded={showTemplates}
          onClick={() => setShowTemplates((v) => !v)}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F4F3F0] transition-colors cursor-pointer"
        >
          <div className="space-y-0.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#0F7B6C]">
              Built-In Page Templates
            </p>
            <h4 className="font-display text-[17px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#37352F]">
              Includes {BOOK_TRACKER_OS_SPEC.readyTemplates.length} ready-to-use reading templates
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
            {BOOK_TRACKER_OS_SPEC.readyTemplates.map((tpl) => (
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
