"use client";

import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";

const frame = "rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900";
const caption = "mb-3 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400";

export function PaginationDemo() {
  const [page, setPage] = useState(4);
  const [infoPage, setInfoPage] = useState(1);
  const [goPage, setGoPage] = useState(2);
  const [rangePage, setRangePage] = useState(1);
  const [pageSize, setPageSize] = useState(25);

  return (
    <div className="not-typeset grid w-full gap-3 md:grid-cols-2">
      <div className={frame}>
        <p className={caption}>Numbered</p>
        <Pagination page={page} totalPages={12} onPageChange={setPage} />
        <p className="mt-3 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">Page {page} of 12</p>
      </div>
      <div className={frame}>
        <p className={caption}>With page info</p>
        <Pagination
          variant="info"
          page={infoPage}
          totalPages={10}
          onPageChange={setInfoPage}
          pageSize={10}
          pageSizes={[10, 20, 50]}
          onPageSizeChange={() => setInfoPage(1)}
        />
      </div>
      <div className={frame}>
        <p className={caption}>Go to page</p>
        <Pagination variant="go-to" page={goPage} totalPages={9} onPageChange={setGoPage} />
      </div>
      <div className={frame}>
        <p className={caption}>Range</p>
        <Pagination
          variant="range"
          page={rangePage}
          totalPages={Math.ceil(100 / pageSize)}
          onPageChange={setRangePage}
          totalItems={100}
          pageSize={pageSize}
          pageSizes={[10, 25, 50]}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setRangePage(1);
          }}
        />
      </div>
    </div>
  );
}
