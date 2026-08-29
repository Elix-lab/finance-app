/* 
Filter transactions based on Date or Range of Dates selected 
Uses Popover & Calendar ShadCN components
*/

"use client";

import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/shadCn/popover";
import { Calendar } from "@/components/ui/shadCn/calendar";
import { Button } from "@/components/ui/shadCn/button";
import { FaCaretDown } from "react-icons/fa";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { addDays } from "date-fns";
import { type DateRange } from "react-day-picker";
import { format } from "date-fns";

const DateFilter = () => {
  // Getting URL params
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const router = useRouter();

  // Initial dates selected in the Calendar
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 10),
  });

  // Manage selected date
  const handleClick = () => {
    // Formatting date
    const from = dateRange?.from ? format(dateRange?.from, "yyyy-MM-dd") : "";
    const to = dateRange?.to ? format(dateRange?.to, "yyyy-MM-dd") : "";

    // Changing URL settings
    if (!from) {
        params.delete("from");
        params.delete("to");
    } else {
      params.set("from", from);
    }

    if (!to || to === from) {
        params.delete("to");
    } else {
      params.set("to", to);
    }

    // Pushing new URL
    router.push(`?${params.toString()}`);
  };

  return (
    <article>
      <Popover>
        <PopoverTrigger asChild>
          <Button className="flex border-border bg-card" variant="outline">
            <span className="text-xs font-light">Date</span>
            <FaCaretDown />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-5 gap-2">
          <Calendar mode="range" selected={dateRange} onSelect={setDateRange} />
          <button onClick={handleClick} className="w-fit mx-auto px-5 py-1 rounded-lg bg-primary text-primary-foreground font-medium cursor-pointer hover:bg-primary/90 transition-colors">Apply</button>
        </PopoverContent>
      </Popover>
    </article>
  );
};

export default DateFilter;
