/* Filters for the Transacion page */

import DateFilter from "./filters/DateFilter";
import AmountFilter from "./filters/AmountFilter";
import NatureFilter from "./filters/NatureFilter";
import ClearFilters from "./filters/ClearFilters";

const TransactionFilters = async () => {
  return (
    <section className="flex gap-x-2 text-sm font-light flex-wrap">
      <DateFilter/>
      <AmountFilter/>
      <NatureFilter/>
      <ClearFilters/>
    </section>
  );
};

export default TransactionFilters;
