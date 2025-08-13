import {
  Alert,
  Button,
  Modal,
  Textarea
} from "@mantine/core";
import { useSession } from "next-auth/react";
import { IconAlertCircle, IconCircleCheck, IconCircleX } from "@tabler/icons-react";
import { useState } from "react";
import { showNotification } from "@mantine/notifications";
import { getFailedPayments } from "@/store/reports/reports-slice";
import store from "@/store/store";
import { useSelector } from "react-redux";
import { formatNumber } from "@/lib/shared/data-formatters";

  
export default function ReconcileFailedPaymentModal({ item }) {
  const { data: session } = useSession();
  const [opened, setOpened] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState("");

  // Extract required fields
  const salesInvoiceId = item?.sales_invoice_id;
  const schedulePaidAmount = item?.schedule_paid_amount;
  const loanPaymentId = item?.loan_payment_id;
  const loanId = item?.loan_id;

  const handleReconcile = async () => {
    if (!comments) {
      showNotification({
        title: "Error",
        message: "Comments are required for reconciliation.",
        color: "red",
      });
      return;
    }
    if (!loanId) {
      showNotification({
        title: "Error",
        message: "Missing required payment details.",
        color: "red",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const accessToken = session?.user?.session_id;
      const formData = new FormData();
      formData.append('url', 'partner_lending.services.payment.loan_payment.create_payment');
      formData.append('sid', accessToken);
      formData.append('sales_invoice_id', salesInvoiceId);
    formData.append('amount', schedulePaidAmount);
    formData.append('failed_payment', loanPaymentId);
    formData.append('loan_id', loanId);
    formData.append('reference_number', `REF-${Date.now()}`);
    formData.append('reference_date', item?.loan_payment_date);
    formData.append('payment_method', "Failed Payment");
    formData.append('narration', comments || "Reconcile failed payment");


      const response = await fetch("/api/proxy", {
        method: "POST",
        body: formData
      });
      if (!response.ok) throw new Error();
      showNotification({
        title: "Success",
        message: "Payment reconciliation sent successfully.",
        color: "green",
      });

      const params = {
        accessToken: accessToken,
        page: 1
      };
      store.dispatch(getFailedPayments(params));

      setOpened(false);
    } catch {
      showNotification({
        title: "Error",
        message: "Failed to reconcile payment.",
        color: "red",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Modal
        opened={opened}
        title={`Reconcile Payment: #${loanPaymentId}`}
        onClose={() => setOpened(false)}
        padding="md"
        size="md"
        centered
        overlayProps={{ backgroundOpacity: 0.1, blur: 2 }}
      >
        <Alert
          title="Are you sure?"
          icon={<IconAlertCircle size={24} />}
          color="green"
          radius="md"
          withIcon
          mb="md"
        >
          Are you sure you want to reconcile <span style={{ fontWeight: 600}}> KES. { formatNumber(schedulePaidAmount)} </span> for this failed payment?
        </Alert>

        {/* Add comments and a readonly field for amount */}
        <Textarea
            label="Comments"
            placeholder="Add any comments or narrations about this reconciliation"
            radius="md"
            mb="md"
            variant="filled"
            onChange={(e) => setComments(e.target.value)}
            value={comments}
        />

        <section className="flex justify-between items-center mt-5 p-3 rounded-lg">
          <Button
            leftSection={<IconCircleX size={18} />}
            color="#e4522e"
            size="sm"
            radius="md"
            variant="outline"
            onClick={() => setOpened(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            leftSection={<IconCircleCheck size={18} />}
            color="#a33da1"
            size="sm"
            radius="md"
            onClick={handleReconcile}
            loading={isSubmitting}
          >
            Reconcile
          </Button>
        </section>
      </Modal>
      <Button onClick={() => setOpened(true)} leftSection={<IconCircleCheck size={18} />} size="xs" radius="md" variant="filled" color="#a33da1">Reconcile</Button>
    </>
  );
}
  