import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaSearch, FaTimes } from "react-icons/fa";
import { FetchData } from "../../Redux/Slices/GetCompanies";
import { FetchSearchQuery } from "../../Redux/Slices/SearchQuery";
import { Avatar } from "../ui";

export function CompanySearch() {
  const dispatch = useDispatch();
  const dialog = useRef(null);
  const [text, setText] = useState("");
  const [searched, setSearched] = useState("");
  const names = useSelector((state) => state.AllCompanies.GetData);
  const { SearchData, isloading, error } = useSelector(
    (state) => state.SearchQuery,
  );

  useEffect(() => {
    dispatch(FetchData());
  }, [dispatch]);

  const search = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    setSearched(text.trim());
    dispatch(FetchSearchQuery({ CompanyName: text.trim() }));
    dialog.current.showModal();
  };

  return (
    <>
      <form
        onSubmit={search}
        role="search"
        className="flex-1 min-w-0 flex items-center h-11 rounded-lg bg-mist focus-within:outline-3 outline-brand"
      >
        <input
          type="search"
          list="company-names"
          aria-label="Company name"
          placeholder="Find a company"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="flex-1 min-w-0 h-full px-4 outline-none bg-transparent"
        />
        <datalist id="company-names">
          {[...new Set(names.map((company) => company.companyName))].map(
            (name) => (
              <option key={name} value={name} />
            ),
          )}
        </datalist>
        <button type="submit" aria-label="Search" className="w-11 h-11 shrink-0 flex items-center justify-center text-soft hover:text-ink">
          <FaSearch aria-hidden="true" />
        </button>
      </form>

      <dialog
        ref={dialog}
        aria-labelledby="results-title"
        className="m-auto w-[min(40rem,calc(100%-2rem))] max-h-[85vh] p-6 rounded-xl bg-white text-ink"
      >
        <div className="flex justify-between items-center">
          <h2 id="results-title" className="text-xl">
            Companies for “{searched}”
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current.close()}
            className="w-11 h-11 rounded-lg flex items-center justify-center hover:bg-mist"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        {isloading ? (
          <p className="py-8 text-soft">Searching…</p>
        ) : error ? (
          <p className="py-8 text-soft">The search didn't work. Try again.</p>
        ) : SearchData.length === 0 ? (
          <p className="py-8 text-soft">
            No company has this name. Check the spelling, or try a shorter name.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {SearchData.map((company, index) => (
              <li key={company.id ?? index} className="py-5">
                <div className="flex gap-4 items-center">
                  <Avatar src={company.companyLogo} name={company.companyName} />
                  <div>
                    <h3 className="text-lg">{company.companyName}</h3>
                    <p className="text-soft">{company.solutionType}</p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 mt-4">
                  {[
                    ["Employees", company.companySize],
                    ["Founded", company.startedAt && new Date(company.startedAt).getFullYear()],
                    ["Address", company.address],
                    ["Phone", company.contactNumber],
                    ["Email", company.email],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-sm text-soft">{label}</dt>
                        <dd className="wrap-anywhere">{value}</dd>
                      </div>
                    ))}
                </dl>
              </li>
            ))}
          </ul>
        )}
      </dialog>
    </>
  );
}
