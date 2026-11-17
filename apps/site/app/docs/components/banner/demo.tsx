"use client";

import {
  Banner,
  BannerTitle,
  BannerDescription,
  BannerActions,
  BannerAction,
} from "@/components/ui/banner";

export function BannerDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Banner status="info" variant="inline">
        <BannerTitle>Service advisory</BannerTitle>
        <BannerDescription>
          Barangay caravan rolls through NCR weekends 12–26. Bring any government-issued ID.
        </BannerDescription>
        <BannerActions>
          <BannerAction variant="primary">Full schedule</BannerAction>
        </BannerActions>
      </Banner>
      <Banner status="warning" variant="inline" contrast="high" dismissible>
        <BannerTitle>Payment window closes Friday</BannerTitle>
        <BannerDescription>
          Processing takes three business days after payment. Settle before the 21st to guarantee
          release before the holiday.
        </BannerDescription>
      </Banner>
    </div>
  );
}
