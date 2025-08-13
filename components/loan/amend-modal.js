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
    IconAlertTriangle,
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

  
  export default function AmendModal({ item }) {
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

      if (!comment.trim()) {
        showNotification({
          title: "Error",
          message: "Comment is required for amendment request!",
          color: "red",
        });
        return;
      }
  
      setIsSubmitting(true);
      const accessToken = session?.user?.session_id;
  
      try {
        // Prepare the FormData for the proxy
        const formData = new FormData();
        formData.append('url', 'partner_lending.services.reports.loan.loan_approval');
        formData.append('sid', accessToken);
        formData.append('loan_id', loanId);
        formData.append('action', 'Request Amendment');
        formData.append('next_state', 'Pending Amendment');
        formData.append('comment', comment);
  
        // Use the proxy POST method
        const response = await fetch("/api/proxy", {
          method: "POST",
          body: formData,
        });
  
        if (!response.ok) {
          throw new Error(`Failed to request amendment: ${response.statusText}`);
        }
  
        const result = await response.json();
  
        showNotification({
          title: "Success",
          message: "Amendment request submitted successfully",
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

        // Optionally, redirect to loans page
        router.push("/loans");
  
        setOpened(false);
        setComment(""); // Reset comment
      } catch (error) {
        showNotification({
          title: "Error",
          message: error.message || "Failed to request amendment",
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
          title={`Loan: #${loanId} Amendment Request`}
          onClose={() => setOpened(false)}
          padding="md"
          size="md"
          centered
          overlayProps={{ backgroundOpacity: 0.1, blur: 2 }}
        >
          <Alert
            title="Are you sure?"
            icon={<IconAlertCircle size={24} />}
            color="yellow"
            radius="md"
            
            mb="md"
          >
            Are you really sure you want to request an amendment for this loan?
          </Alert>

          <Textarea
            variant="filled"
            radius="md"
            label="Comments"
            minRows={3}
            placeholder="Enter your amendment comments (required)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="mt-3"
            required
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
              leftSection={<IconAlertTriangle size={18} />}
              color="#a33da1"
              size="sm"
              radius="md"
              onClick={handleSubmit}
              loading={isSubmitting}
            >
              Request Amendment
            </Button>
          </section>
        </Modal>


        <Button onClick={() => setOpened(true)} leftSection={<IconAlertTriangle size={18} />} size="sm" radius="md" variant="filled" color="yellow">Amend</Button>

      </>
    );
  }
  