import { useState } from "react";
import { useOffices } from "../hooks/useOffices";
import { PAGE_SIZE, MAX_RESULTS } from "../api/offices";
import OfficeCard from "./OfficeCard";

const OfficeList = () => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { data, isLoading, isError } = useOffices();

  const offices = (data ?? []).slice(0, MAX_RESULTS);
  const visibleOffices = offices.slice(0, visibleCount);
  const hasMore = visibleCount < offices.length;

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div className='office-grid-wrapper'>
      <div className="office-grid">
        {visibleOffices.map((office) => (
          <OfficeCard key={office.postcode} office={office} />
        ))}
      </div>

      {hasMore && (
        <button className='office-button' onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}>
          Load more offices
        </button>
      )}

      {!hasMore && offices.length > 0 && (
        <p>All offices loaded</p>
      )}
    </div>
  );
};

export default OfficeList;