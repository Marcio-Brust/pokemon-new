import { useGlobalStateContext } from '../../context/global-state-context';

const Pagination = () => {
  const { page, setPage } = useGlobalStateContext();

  return (
    <div>
      <button
        onClick={() =>
          setPage && setPage((prev) => (prev === 1 ? 1 : prev - 1))
        }
        disabled={page === 1}
      >
        Previous
      </button>
      <button onClick={() => setPage && setPage((prev) => prev + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
