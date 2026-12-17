"use client";

import { Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { Dialog } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { callTypeLabel, firstName, formatRupees, formatWhen } from "../lib/format";
import {
  DECLINE_MESSAGE_MAX,
  DECLINE_REASONS,
  type DeclineInput,
} from "../schemas/bookings.schema";
import type { BookingRequest } from "../types";

interface DeclineDialogProps {
  request: BookingRequest | null;
  submitting: boolean;
  onClose: () => void;
  onSubmit: (input: DeclineInput) => void;
}

const REASON_OPTIONS = DECLINE_REASONS.map((value) => ({ value, label: value }));

export function DeclineDialog({ request, submitting, onClose, onSubmit }: DeclineDialogProps) {
  return (
    <Dialog
      open={!!request}
      onOpenChange={(open) => !open && !submitting && onClose()}
      title={request ? `Decline ${firstName(request.name)}’s request?` : "Decline request"}
      description={
        request &&
        `${formatWhen(request.startsAt, request.endsAt)} · ${callTypeLabel(request.type, request.minutes)} · ${formatRupees(request.price)}`
      }
      align="start"
      size="md"
      closable
    >
      {request && (
        <DeclineForm
          key={request.id}
          request={request}
          submitting={submitting}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Dialog>
  );
}

function DeclineForm({
  request,
  submitting,
  onClose,
  onSubmit,
}: Omit<DeclineDialogProps, "request"> & { request: BookingRequest }) {
  const [reason, setReason] = useState<DeclineInput["reason"]>(DECLINE_REASONS[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const name = firstName(request.name);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ reason, message: message.trim() || undefined, sendBookingLink: sendLink });
      }}
      className="flex flex-col gap-4.5"
    >
      <ChoiceGroup
        label="Reason"
        name="decline-reason"
        value={reason}
        options={REASON_OPTIONS}
        onChange={setReason}
        className="flex flex-wrap gap-2"
        legendClassName="mb-2 text-compact font-semibold text-content"
        optionClassName="rounded-full"
        renderOption={(option, checked) => (
          <span
            className={cn(
              "text-compact inline-flex items-center rounded-full border px-3 py-1.75 font-medium transition-colors",
              checked
                ? "border-action bg-action text-content-inverse"
                : "bg-surface text-content hover:bg-surface-subtle",
            )}
          >
            {option.label}
          </span>
        )}
      />
      <Textarea
        label={
          <>
            Message for {name} <span className="text-content-muted font-normal">(optional)</span>
          </>
        }
        hint={`${name} will see this. A short note on why helps.`}
        placeholder={`e.g. “So sorry ${name}, I’m travelling that day — would love to chat another time!”`}
        value={message}
        maxLength={DECLINE_MESSAGE_MAX}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Checkbox
        size="sm"
        checked={sendLink}
        onChange={(e) => setSendLink(e.target.checked)}
        className="items-start gap-2.5"
        label={
          <span className="flex flex-col gap-0.5">
            <span className="text-small text-action font-medium">
              Send my booking link so {name} can pick another time
            </span>
            <span className="text-caption text-content-secondary">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        }
      />
      <p className="rounded-button bg-surface-muted text-note text-content flex items-center gap-2 px-3 py-2.5">
        <Wallet className="size-3.5 shrink-0" aria-hidden />
        {name} gets {formatRupees(request.price)} back automatically. The slot opens up for others.
      </p>
      <div className="flex justify-end gap-2.5">
        <Button type="button" variant="secondary" onClick={onClose} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" variant="danger" loading={submitting}>
          Decline request
        </Button>
      </div>
    </form>
  );
}
