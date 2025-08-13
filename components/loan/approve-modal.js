import {
    ActionIcon,
    Alert,
    Button,
    Modal,
    Textarea,
  } from "@mantine/core";
  import { useSession } from "next-auth/react";
  import {
    IconAlertCircle,
    IconCircleCheck,
    IconCircleX,
    IconTrash,
  } from "@tabler/icons-react";
  import { useState } from "react";
  import { showNotification } from "@mantine/notifications";
  import store from "@/store/store";
  import { getLoanDetails } from "@/store/loan/loanSlice";
  import { getLoanList } from "@/store/loan/loanSlice";
  import { useRouter } from "next/navigation";


  
  export default function ApproveModal({ item }) {
    const { data: session } = useSession();
    const [opened, setOpened] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [comment, setComment] = useState("");

    const router = useRouter();

    const loanId = item?.loan_id || item?.name;
  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      // Basic validations
      if (!loanId) {
        showNotification({
          title: "Error",
          message: "Loan ID is required!",
          color: "red",
        });
        return;
      }
  
      setIsSubmitting(true);
      const accessToken = session?.user?.session_id;

      // get approval actions which is not Request Amendment and Rejected
      const approvalActions = item?.workflow_actions.filter(action => action.next_state !== 'Pending Amendment' && action.next_state !== 'Rejected');

      console.log("Approval Actions:", approvalActions);

      try {
        // Prepare the FormData for the proxy
        const formData = new FormData();
        formData.append('url', 'partner_lending.services.reports.loan.loan_approval');
        formData.append('sid', accessToken);
        formData.append('loan_id', loanId);
        formData.append('action', approvalActions[0]?.action);
        formData.append('next_state', approvalActions[0]?.next_state);
        formData.append('comment', comment || 'Success');
  
        // Use the proxy POST method
        const response = await fetch("/api/proxy", {
          method: "POST",
          body: formData,
        });
  
        if (!response.ok) {
          throw new Error(`Failed to approve loan: ${response.statusText}`);
        }
  
        const result = await response.json();
  
        showNotification({
          title: "Success",
          message: "Loan approved successfully",
          color: "green",
        });
  
        // Refresh the loan list
        const params = { 
          accessToken: session.user.session_id, 
          page: 1,
          loanId: loanId
        };
        store.dispatch(getLoanList(params));
        store.dispatch(getLoanDetails(params));

        // redirect to loans page using router
        router.push("/loans");
  
        setOpened(false);
        setComment(""); // Reset comment
      } catch (error) {
        showNotification({
          title: "Error",
          message: error?.message || "Failed to approve loan",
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
          title={`Loan: #${loanId} Approval Confirmation`}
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
            Are you really sure you want to approve this loan?
          </Alert>

          {/* <Textarea
            label="Comment (Optional)"
            placeholder="Add any approval comments..."
            value={comment}
            onChange={(event) => setComment(event.currentTarget.value)}
            minRows={3}
            maxRows={5}
            mb="md"
          /> */}
  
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
              Back
            </Button>
  
            <Button
              leftSection={<IconCircleCheck size={18} />}
              color="#a33da1"
              size="sm"
              radius="md"
              onClick={handleSubmit}
              loading={isSubmitting}
            >
              Approve
            </Button>
          </section>
        </Modal>


        <Button onClick={() => setOpened(true)} leftSection={<IconCircleCheck size={18} />} size="sm" radius="md" variant="filled" color="green">Approve</Button>

      </>
    );
  }
  