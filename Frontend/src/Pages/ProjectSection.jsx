import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ConfirmModal } from "../Component/ConfirmModal";
import { Status } from "../Component/HomePage/Feed";
import { Alert, Avatar, primaryButton, quietButton } from "../Component/ui";
import { OpenModal } from "../Redux/Slices/ModalSlice";
import { NotificationData } from "../Redux/Slices/NotificationSlice";
import { GetData } from "../Redux/Slices/ProjectsSlice";
import { DeleteQuotationRequest } from "../Redux/Slices/QuotationDeleteSlice";
import { formatBudget, formatDate, timeAgo } from "../utils/format";
import { formatAmount, getTotals } from "../utils/quotation";

function Quotation({ quotation, onAccept, onRefuse }) {
  return (
    <li className="py-5 flex flex-wrap gap-x-8 gap-y-4 items-center">
      <div className="flex items-center gap-3 flex-1 min-w-52">
        <Avatar src={quotation.companyLogo} name={quotation.companyName} />
        <div>
          <p className="font-semibold">{quotation.companyName}</p>
          <p className="text-sm text-soft">Sent {timeAgo(quotation.date)}</p>
        </div>
      </div>
      <dl className="flex flex-wrap gap-x-8 gap-y-3 flex-2 max-sm:basis-full">
        {quotation.financialItems?.length > 0 && (
          <div>
            <dt className="text-sm text-soft">Total</dt>
            <dd className="font-semibold tabular-nums">
              {formatAmount(getTotals(quotation).grandTotal)} {quotation.currency}
            </dd>
          </div>
        )}
        <div>
          <dt className="text-sm text-soft">Delivery</dt>
          <dd>{quotation.deliveryTimeline}</dd>
        </div>
        <div>
          <dt className="text-sm text-soft">Payment</dt>
          <dd>{quotation.paymentTerms}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-2">
        {quotation.pdFurl && (
          <a
            href={quotation.pdFurl}
            target="_blank"
            rel="noreferrer"
            className={quietButton}
          >
            Open PDF
          </a>
        )}
        <button type="button" className={quietButton} onClick={onRefuse}>
          Refuse
        </button>
        <button type="button" className={primaryButton} onClick={onAccept}>
          Accept
        </button>
      </div>
    </li>
  );
}

export function ProjectSection() {
  const dispatch = useDispatch();
  const { ProjectsData, isloading, error } = useSelector(
    (state) => state.UserProjects,
  );
  // The quotation that the open confirm box is about.
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    dispatch(GetData());
  }, [dispatch]);

  const ask = (modalName, quotation) => {
    setSelected(quotation);
    setMessage(null);
    dispatch(OpenModal(modalName));
  };

  const accept = async () => {
    const result = await dispatch(
      NotificationData({
        message: "accepted your quotation",
        type: "HandShake",
        receiverId: selected.aboutCompany?.userId ?? selected.userId,
      }),
    );
    setMessage(
      NotificationData.fulfilled.match(result)
        ? { text: `We told ${selected.companyName} that you accepted.` }
        : { failed: true, text: "We couldn't send your answer. Try again." },
    );
  };

  const refuse = async () => {
    const result = await dispatch(DeleteQuotationRequest(selected.id));
    if (DeleteQuotationRequest.fulfilled.match(result)) dispatch(GetData());
    else setMessage({ failed: true, text: "We couldn't refuse this quotation. Try again." });
  };

  return (
    <>
      <h1 className="text-3xl">My projects</h1>
      {message && (
        <div className="mt-5">
          {message.failed ? (
            <Alert>{message.text}</Alert>
          ) : (
            <p role="status" className="p-4 rounded-lg bg-[#DDF3E3] text-[#075C2D]">
              {message.text}
            </p>
          )}
        </div>
      )}
      <div className="grid gap-5 mt-6">
        {error ? (
          <Alert>
            We couldn't load your projects. This page works only for client
            accounts, not company accounts.
          </Alert>
        ) : ProjectsData.length === 0 ? (
          <p className="p-8 bg-white rounded-xl text-soft">
            {isloading ? "Loading your projects…" : "You haven't posted a project yet."}
          </p>
        ) : (
          ProjectsData.map((item) => (
            <article key={item.id} className="bg-white rounded-xl p-5 sm:p-7">
              <div className="flex flex-wrap justify-between gap-3">
                <h2 className="text-2xl">{item.projectTitle}</h2>
                <Status value={item.projectStatus} />
              </div>
              <p className="text-soft">
                {item.projectCategory}, {item.projectLocation}
              </p>
              <p className="mt-3 max-w-prose">{item.projectDescription}</p>
              <dl className="flex flex-wrap gap-x-10 gap-y-3 mt-4">
                <div>
                  <dt className="text-sm text-soft">Budget</dt>
                  <dd className="font-semibold">{formatBudget(item)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-soft">Deadline</dt>
                  <dd>{formatDate(item.endDate)}</dd>
                </div>
              </dl>
              <h3 className="mt-7 pb-3 border-b border-ink text-lg">
                Quotations ({item.quotationRequests.length})
              </h3>
              {item.quotationRequests.length === 0 ? (
                <p className="pt-4 text-soft">
                  No quotations yet. We'll notify you when a company sends one.
                </p>
              ) : (
                <ul className="divide-y divide-line">
                  {item.quotationRequests.map((quotation) => (
                    <Quotation
                      key={quotation.id}
                      quotation={quotation}
                      onAccept={() => ask("AcceptQuotation", quotation)}
                      onRefuse={() => ask("RefuseQuotation", quotation)}
                    />
                  ))}
                </ul>
              )}
            </article>
          ))
        )}
      </div>
      <ConfirmModal
        modalName="AcceptQuotation"
        Title="Accept quotation"
        Message={`We'll tell ${selected?.companyName} that you accepted.`}
        OnConfirm={accept}
      />
      <ConfirmModal
        modalName="RefuseQuotation"
        Title="Refuse quotation"
        Message={`This deletes the quotation from ${selected?.companyName}. You can't undo it.`}
        OnConfirm={refuse}
      />
    </>
  );
}
export default ProjectSection;
